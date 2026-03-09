import React, { Suspense, lazy } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/admin/DashboardLayout";

import Navbar from "./components/pages/Navbar";
import Footer from "./components/pages/Footer";
import Home from "./components/pages/Home";
import Login from "./components/pages/Login";
import Dashboard from "./components/admin/Dashboard";
import { MdLockOutline } from "react-icons/md";
import NewsPage from "./components/pages/NewsPage";
import NewsDetails from "./components/pages/NewsDetail";

import EventDetails from "./components/pages/EventDetail";
import EventPage from "./components/pages/EventsPage";
import GalleryPage from "./components/pages/GalleryPage.jsx";

const GreenLoading = () => (
  <div className="flex flex-col items-center justify-center p-10">
    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-[#006837]"></div>
    <span className="mt-4 text-[#006837] font-medium">Loading...</span>
  </div>
);

const componentCache = {};

const loadAdminComponent = (file) => {
  if (!componentCache[file]) {
    componentCache[file] = lazy(() =>
      import(`./components/admin/${file}.jsx`).catch(
        () => import(`./components/admin/${file}.js`),
      ),
    );
  }
  return componentCache[file];
};

function App() {
  const { user, loading } = useAuth();
  const location = useLocation();

  const isHideArea =
    location.pathname === "/login" || location.pathname.startsWith("/admin");

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <GreenLoading />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {!isHideArea && <Navbar />}

      <main className="flex-grow">
        <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/all-news" element={<NewsPage />} />
            <Route path="/news/:slug" element={<NewsDetails />} />
            <Route path="/events" element={<EventPage />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/gallery" element={<GalleryPage />} />

            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />

              {user?.permissions?.map((perm, index) => {
                if (!perm.component_path || !perm.path) return null;

                const DynamicComponent = loadAdminComponent(
                  perm.component_path,
                );

                const cleanPath = perm.path
                  .replace("/admin/", "")
                  .replace(/^\//, "");

                return (
                  <Route
                    key={`${perm.module}-${index}`}
                    path={cleanPath}
                    element={<DynamicComponent />}
                  />
                );
              })}

              <Route
                path="*"
                element={
                  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-10">
                    <div className="bg-red-50 p-6 rounded-full mb-4">
                      <MdLockOutline className="text-red-500 text-6xl" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">
                      Access Denied
                    </h1>
                    <p className="text-gray-500 max-w-sm">
                      You don't have the necessary permissions to view this
                      page. Please contact your supervisor if you believe this
                      is an error.
                    </p>
                    <button
                      onClick={() => window.history.back()}
                      className="mt-6 px-6 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition-colors"
                    >
                      Go Back
                    </button>
                  </div>
                }
              />
            </Route>

            <Route
              path="*"
              element={<div className="p-10">404 - Not Found</div>}
            />
          </Routes>
        </Suspense>
      </main>

      {!isHideArea && <Footer />}
    </div>
  );
}

export default App;
