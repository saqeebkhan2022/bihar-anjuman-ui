import "./App.css";
import Home from "./components/pages/Home";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/pages/Navbar";
import Footer from "./components/pages/Footer";
import Login from "./components/pages/Login";
import DashboardLayout from "./components/admin/DashboardLayout"; // Import your layout
import ManageNews from "./components/admin/ManageNews";
import Dashboard from "./components/admin/Dashboard";

function App() {
  const location = useLocation();

  // Hide header/footer if on login page OR any page starting with /admin
  const isHideArea =
    location.pathname === "/login" || location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen flex flex-col">
      {/* Conditionally render public Navbar */}
      {!isHideArea && <Navbar />}

      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          {/* Admin Protected Routes */}
          <Route path="/admin" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />

            {/* This route renders for '/admin/dashboard' */}
            <Route path="dashboard" element={<Dashboard />} />

            <Route path="manage-news" element={<ManageNews />} />
          </Route>
        </Routes>
      </main>

      {/* Conditionally render public Footer */}
      {!isHideArea && <Footer />}
    </div>
  );
}

export default App;
