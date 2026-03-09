// import React, { Suspense, useState } from "react";
// import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
// import { toast } from "react-toastify";
// import * as MdIcons from "react-icons/md";
// import * as FaIcons from "react-icons/fa";
// import { useAuth } from "../../context/AuthContext";

// const DashboardLayout = () => {
//   const [isSidebarOpen, setSidebarOpen] = useState(true);
//   const { handleLogout, user } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const renderIcon = (iconName) => {
//     const IconComponent =
//       MdIcons[iconName] || FaIcons[iconName] || MdIcons.MdHelpOutline;
//     return <IconComponent />;
//   };

//   const onLogout = async () => {
//     if (window.confirm("Are you sure you want to logout?")) {
//       try {
//         await handleLogout();
//         toast.success("Logout Successful!");
//         navigate("/login", { replace: true });
//       } catch (error) {
//         console.error("Logout failed:", error);
//       }
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex overflow-hidden">
//       {/* Mobile Backdrop Overlay */}
//       {!isSidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 z-40 md:hidden"
//           onClick={() => setSidebarOpen(true)}
//         />
//       )}

//       {/* Sidebar */}
//       <aside
//         className={`
//           fixed md:relative z-50 h-screen transition-all duration-300 ease-in-out
//           bg-green-900 text-white flex flex-col shadow-2xl
//           ${isSidebarOpen ? "w-64 translate-x-0" : "w-20 -translate-x-full md:translate-x-0"}
//         `}
//       >
//         {/* Sidebar Header - Fixed Height */}
//         <div className="h-20 flex items-center justify-between px-6 border-b border-green-800 shrink-0">
//           {(isSidebarOpen || window.innerWidth < 768) && (
//             <div className="flex flex-col">
//               <span className="font-black tracking-tighter text-2xl leading-none">
//                 BA <span className="text-yellow-500">ADMIN</span>
//               </span>
//               <span className="text-[10px] bg-yellow-600 text-white px-2 py-0.5 rounded mt-1 self-start">
//                 {user?.role?.replace("_", " ")}
//               </span>
//             </div>
//           )}
//           <button
//             onClick={() => setSidebarOpen(!isSidebarOpen)}
//             className="text-2xl hover:text-yellow-400 p-1 rounded-md transition-colors"
//           >
//             {isSidebarOpen ? (
//               <MdIcons.MdMenuOpen />
//             ) : (
//               <MdIcons.MdChevronRight />
//             )}
//           </button>
//         </div>

//         {/* Navigation - Scrollable area */}
//         <nav className="flex-grow mt-6 px-3 space-y-2 overflow-y-auto custom-scrollbar">
//           <Link
//             to="/admin/dashboard"
//             className={`flex items-center p-3 rounded-lg transition-colors h-12 ${
//               location.pathname === "/admin/dashboard"
//                 ? "bg-white text-green-900 shadow-md font-bold"
//                 : "hover:bg-green-800 text-green-100"
//             }`}
//           >
//             <span className="text-2xl shrink-0">
//               <MdIcons.MdDashboard />
//             </span>
//             {isSidebarOpen && (
//               <span className="ml-4 whitespace-nowrap overflow-hidden text-ellipsis">
//                 Overview
//               </span>
//             )}
//           </Link>

//           {user?.permissions?.map((perm, index) => (
//             <Link
//               key={index}
//               to={perm.path || "#"}
//               className={`flex items-center p-3 rounded-lg transition-colors h-12 ${
//                 location.pathname === perm.path
//                   ? "bg-white text-green-900 font-bold shadow-md"
//                   : "hover:bg-green-800 text-green-100"
//               }`}
//             >
//               <span className="text-2xl shrink-0">
//                 {renderIcon(perm.icon_name)}
//               </span>
//               {isSidebarOpen && (
//                 <span className="ml-4 whitespace-nowrap overflow-hidden text-ellipsis">
//                   {perm.module}
//                 </span>
//               )}
//             </Link>
//           ))}
//         </nav>

//         {/* Sidebar Footer */}
//         <div className="p-4 border-t border-green-800 shrink-0">
//           <button
//             onClick={onLogout}
//             className="w-full flex items-center p-3 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-all font-bold h-12"
//           >
//             <span className="text-2xl shrink-0">
//               <MdIcons.MdLogout />
//             </span>
//             {isSidebarOpen && (
//               <span className="ml-4 whitespace-nowrap">Logout</span>
//             )}
//           </button>
//         </div>
//       </aside>

//       {/* Main Content Area */}
//       <div className="flex-grow flex flex-col min-w-0 h-screen overflow-hidden">
//         {/* Header */}
//         <header className="bg-white h-16 shadow-sm flex items-center justify-between px-4 md:px-8 border-b shrink-0">
//           <div className="flex items-center gap-4">
//             {/* Mobile Toggle Button */}
//             <button
//               className="md:hidden text-2xl text-green-900"
//               onClick={() => setSidebarOpen(true)}
//             >
//               <MdIcons.MdMenu />
//             </button>
//             <span className="text-lg md:text-2xl font-black uppercase tracking-tighter text-green-700 truncate">
//               Bihar Anjuman Portal
//             </span>
//           </div>

//           <div className="flex items-center gap-3 shrink-0">
//             <span className="hidden sm:inline text-sm font-bold text-gray-700 truncate max-w-[150px]">
//               {user?.name}
//             </span>
//             <MdIcons.MdAccountCircle className="text-3xl text-green-800" />
//           </div>
//         </header>

//         {/* Content Body */}
//         <main className="flex-grow overflow-y-auto bg-gray-100 p-4 md:p-8">
//           <div className="max-w-full mx-auto">
//             <Suspense
//               fallback={
//                 <div className="flex items-center justify-center h-64">
//                   <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
//                 </div>
//               }
//             >
//               <Outlet />
//             </Suspense>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default DashboardLayout;

import React, { Suspense, useState } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import * as MdIcons from "react-icons/md";
import * as FaIcons from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

const DashboardLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const { handleLogout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const renderIcon = (iconName) => {
    const IconComponent =
      MdIcons[iconName] || FaIcons[iconName] || MdIcons.MdHelpOutline;
    return <IconComponent />;
  };

  const onLogout = async () => {
    if (window.confirm("Are you sure you want to logout?")) {
      try {
        await handleLogout();
        toast.success("Logout Successful!");
        navigate("/login", { replace: true });
      } catch (error) {
        console.error("Logout failed:", error);
      }
    }
  };

  // Helper to standardise link styles and prevent width shifts
  const getLinkClass = (path) => {
    const isActive = location.pathname === path;
    return `
      flex items-center h-12 px-3 rounded-lg transition-all duration-200 group
      ${
        isActive
          ? "bg-white text-green-900 shadow-md font-bold"
          : "hover:bg-green-800 text-green-100"
      }
    `;
  };

  return (
    <div className="h-screen w-full bg-gray-100 flex overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`
          ${isSidebarOpen ? "w-64" : "w-20"} 
          bg-green-900 text-white transition-all duration-300 ease-in-out
          flex flex-col shadow-2xl relative z-50 shrink-0
        `}
      >
        {/* Header - Fixed Height to prevent vertical jump */}
        <div className="h-20 flex items-center px-4 border-b border-green-800 shrink-0 overflow-hidden">
          <div
            className={`flex items-center justify-between w-full ${!isSidebarOpen && "justify-center"}`}
          >
            {isSidebarOpen && (
              <div className="flex flex-col animate-in fade-in duration-500">
                <span className="font-black tracking-tighter text-2xl leading-none">
                  BA <span className="text-yellow-500">ADMIN</span>
                </span>
                <span className="text-[9px] bg-yellow-600 text-white px-2 py-0.5 rounded mt-1 self-start uppercase font-bold">
                  {user?.role?.replace("_", " ")}
                </span>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="text-2xl hover:text-yellow-400 transition-colors p-1"
            >
              {isSidebarOpen ? (
                <MdIcons.MdMenuOpen />
              ) : (
                <MdIcons.MdChevronRight />
              )}
            </button>
          </div>
        </div>

        {/* Navigation - Uses px-3 to keep active states "inside" the sidebar */}
        <nav className="flex-grow mt-6 px-3 space-y-2 overflow-y-auto overflow-x-hidden custom-scrollbar">
          <Link
            to="/admin/dashboard"
            className={getLinkClass("/admin/dashboard")}
          >
            <span className="text-2xl shrink-0">
              <MdIcons.MdDashboard />
            </span>
            {isSidebarOpen && (
              <span className="ml-4 truncate animate-in slide-in-from-left-2 duration-300">
                Overview
              </span>
            )}
          </Link>

          {user?.permissions?.map((perm, index) => (
            <Link
              key={index}
              to={perm.path || "#"}
              className={getLinkClass(perm.path)}
            >
              <span className="text-2xl shrink-0">
                {renderIcon(perm.icon_name)}
              </span>
              {isSidebarOpen && (
                <span className="ml-4 truncate animate-in slide-in-from-left-2 duration-300">
                  {perm.module}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-green-800 shrink-0">
          <button
            onClick={onLogout}
            className="w-full flex items-center h-12 px-3 text-red-400 hover:bg-red-600 hover:text-white rounded-lg transition-all font-bold group"
          >
            <span className="text-2xl shrink-0">
              <MdIcons.MdLogout />
            </span>
            {isSidebarOpen && <span className="ml-4">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Content Area - Uses min-w-0 to prevent flex containers from expanding beyond the screen */}
      <div className="flex-grow flex flex-col min-w-0">
        <header className="bg-white h-16 shadow-sm flex items-center justify-between px-8 border-b shrink-0">
          <span className="text-2xl font-black uppercase tracking-tighter text-green-700 truncate">
            Bihar Anjuman Portal
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-gray-800 leading-none uppercase">
                {user?.name}
              </p>
            </div>
            <MdIcons.MdAccountCircle className="text-4xl text-green-800" />
          </div>
        </header>

        <main className="p-8 overflow-y-auto bg-gray-100 flex-grow shadow">
          <Suspense
            fallback={
              <div className="flex items-center justify-center h-full">
                <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
