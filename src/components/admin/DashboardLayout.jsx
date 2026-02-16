import React, { useState } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
// Importing specific icons from React Icons
import {
  MdDashboard,
  MdNewspaper,
  MdEvent,
  MdHistory,
  MdPhotoLibrary,
  MdInsights,
  MdLogout,
  MdMenuOpen,
  MdChevronRight,
  MdOpenInNew,
  MdAccountCircle,
} from "react-icons/md";

const DashboardLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Overview", icon: <MdDashboard />, path: "/admin/dashboard" },
    { name: "Manage News", icon: <MdNewspaper />, path: "/admin/manage-news" },
    { name: "Latest Events", icon: <MdEvent />, path: "/admin/manage-events" },
    {
      name: "Archive/Stories",
      icon: <MdHistory />,
      path: "/admin/manage-archives",
    },
    {
      name: "Photo Gallery",
      icon: <MdPhotoLibrary />,
      path: "/admin/manage-gallery",
    },
    {
      name: "Impact Stats",
      icon: <MdInsights />,
      path: "/admin/manage-impact",
    },
  ];

  const handleLogout = () => {
    // Logic for logout
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside
        className={`${isSidebarOpen ? "w-64" : "w-20"} bg-green-900 text-white transition-all duration-300 flex flex-col shadow-2xl`}
      >
        <div className="p-6 flex items-center justify-between border-b border-green-800">
          {isSidebarOpen && (
            <span className="font-black tracking-tighter text-xl">
              BA ADMIN
            </span>
          )}
          <button
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="text-2xl hover:text-yellow-400 transition"
          >
            {isSidebarOpen ? <MdMenuOpen /> : <MdChevronRight />}
          </button>
        </div>

        <nav className="flex-grow mt-6 px-3 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center p-3 rounded-lg transition-all ${
                location.pathname === item.path
                  ? "bg-yellow-500 text-green-900 font-bold shadow-lg"
                  : "hover:bg-green-800 text-green-100"
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              {isSidebarOpen && (
                <span className="ml-4 truncate">{item.name}</span>
              )}
            </Link>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-green-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center p-3 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-all font-bold"
          >
            <span className="text-2xl">
              <MdLogout />
            </span>
            {isSidebarOpen && <span className="ml-4">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white h-16 shadow-sm flex items-center justify-between px-8 border-b">
          <div className="text-sm text-gray-500 font-medium flex items-center gap-2">
            Status:{" "}
            <span className="flex items-center gap-1 text-green-600 font-bold">
              <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></span>{" "}
              Online
            </span>
          </div>

          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="flex items-center gap-1 text-xs font-bold text-gray-600 hover:text-green-700 transition"
            >
              <MdOpenInNew className="text-lg" /> VIEW SITE
            </Link>
            <div className="flex items-center gap-2 border-l pl-6">
              <span className="text-sm font-bold text-gray-700 hidden md:block">
                Admin
              </span>
              <MdAccountCircle className="text-3xl text-green-800" />
            </div>
          </div>
        </header>

        {/* Content Outlet */}
        <main className="p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
