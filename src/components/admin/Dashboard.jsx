// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   MdNewspaper,
//   MdEvent,
//   MdNotificationsActive,
//   MdAssignment,
//   MdAdd,
//   MdLaunch,
//   MdAdminPanelSettings,
// } from "react-icons/md";
// import OverView from "../../services/AuthService";
// const Dashboard = () => {
//   const stats = [
//     { label: "Total News", count: "12", icon: <MdNewspaper /> },
//     { label: "Total Events", count: "04", icon: <MdEvent /> },
//     {
//       label: "Total Notification",
//       count: "28",
//       icon: <MdNotificationsActive />,
//     },
//     { label: "Total Projects", count: "15", icon: <MdAssignment /> },
//     { label: "Total News", count: "12", icon: <MdNewspaper /> },
//     { label: "Total Events", count: "04", icon: <MdEvent /> },
//     {
//       label: "Total Notification",
//       count: "28",
//       icon: <MdNotificationsActive />,
//     },
//     { label: "Total Projects", count: "15", icon: <MdAssignment /> },
//   ];

//   const managementLinks = [
//     {
//       to: "/admin/manage-news",
//       title: "Add News",
//       desc: "Post latest updates to homepage",
//       color: "hover:border-green-700",
//     },
//     {
//       to: "/admin/manage-events",
//       title: "Create Event",
//       desc: "Schedule registry and meetings",
//       color: "hover:border-green-700",
//     },
//     {
//       to: "/admin/manage-notifications",
//       title: "Push Notify",
//       desc: "Broadcast system alerts",
//       color: "hover:border-green-700",
//     },
//     {
//       to: "/admin/manage-projects",
//       title: "Project Log",
//       desc: "Track ITI and district works",
//       color: "hover:border-green-700",
//     },
//     {
//       to: "/admin/manage-gallery",
//       title: "Upload Photos",
//       desc: "Update the media vault assets",
//       color: "hover:border-green-700",
//     },
//     {
//       to: "/admin/manage-impact",
//       title: "Update Stats",
//       desc: "Modify live project counters",
//       color: "hover:border-green-700",
//     },
//     {
//       to: "/admin/manage-chapters",
//       title: "Global Chapters",
//       desc: "Manage regional online hubs",
//       color: "hover:border-green-700",
//     },
//     {
//       to: "/admin/manage-settings",
//       title: "Core Settings",
//       desc: "Configure system protocols",
//       color: "hover:border-green-700",
//     },
//   ];

//   return (
//     /* REMOVED min-h-screen to prevent empty bottom space stretching */
//     <div className="p-6 lg:p-10 bg-white">
//       {/* 1. HEADER */}
//       <div className="flex flex-col md:flex-row justify-between items-end border-b-2 border-black pb-8 gap-4">
//         <div className="flex items-center gap-2 text-green-700">
//           <MdAdminPanelSettings size={40} />
//           <h4 className="text-2xl font-black text-gray-900 uppercase tracking-tighter leading-none">
//             System Overview
//           </h4>
//         </div>
//         <div className="text-right">
//           <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">
//             System Version
//           </p>
//           <p className="text-sm font-mono font-bold text-black uppercase italic">
//             v1.0.0
//           </p>
//         </div>
//       </div>

//       {/* 2. STATS GRID - Reduced bottom margin to mb-10 */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 mb-10">
//         {stats.map((stat, idx) => (
//           <div
//             key={idx}
//             className="bg-white p-6 border-2 border-black flex items-center gap-5"
//           >
//             <div className="bg-green-700 p-3 text-white text-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
//               {stat.icon}
//             </div>
//             <div>
//               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-2">
//                 {stat.label}
//               </p>
//               <h3 className="text-3xl font-black text-black leading-none">
//                 {stat.count}
//               </h3>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* 3. MANAGEMENT GRID - Removed extra wrapping div to prevent space-y-8 artifacts */}
//       <div className="flex items-center gap-2 border-b-2 border-gray-100 pb-4 mb-6">
//         <MdAdd className="text-green-700" size={24} />
//         <h3 className="text-lg font-black text-black uppercase tracking-widest">
//           Standard Dispatch Controls
//         </h3>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         {managementLinks.map((link, i) => (
//           <Link
//             key={i}
//             to={link.to}
//             className={`p-6 border-2 border-gray-200 h-full flex flex-col justify-between group transition-all bg-gray-50/50 ${link.color} hover:bg-white`}
//           >
//             <div className="flex justify-between items-start">
//               <h4 className="font-black text-black uppercase tracking-tight text-lg leading-none">
//                 {link.title}
//               </h4>
//               <MdLaunch className="text-gray-300 group-hover:text-black" />
//             </div>
//             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-4">
//               {link.desc}
//             </p>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MdNewspaper,
  MdEvent,
  MdNotificationsActive,
  MdAssignment,
  MdAdd,
  MdLaunch,
  MdAdminPanelSettings,
  MdPhotoLibrary,
  MdEmail,
} from "react-icons/md";
import { toast } from "react-toastify";
import AuthService from "../../services/AuthService";

const Dashboard = () => {
  const [counts, setCounts] = useState({
    news: 0,
    events: 0,
    gallery: 0,
    notifications: 0,
    projects: 0,
    emails: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await AuthService.getOverview();
        // Assuming your API returns { success: true, data: { news: X, events: Y, ... } }
        if (response?.data) {
          setCounts(response.data);
        }
      } catch (err) {
        toast.error("Failed to fetch system statistics");
        console.error("Overview Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const stats = [
    { label: "Total News", count: counts.news, icon: <MdNewspaper /> },
    { label: "Total Events", count: counts.events, icon: <MdEvent /> },
    { label: "Total Projects", count: counts.projects, icon: <MdAssignment /> },
    {
      label: "Total Notification",
      count: counts.notifications,
      icon: <MdNotificationsActive />,
    },
    { label: "Total Photos", count: counts.gallery, icon: <MdPhotoLibrary /> },
    { label: "Total Emails", count: counts.emails, icon: <MdEmail /> },
  ];

  const managementLinks = [
    {
      to: "/admin/manage-news",
      title: "Add News",
      desc: "Post latest updates to homepage",
    },
    {
      to: "/admin/manage-events",
      title: "Create Event",
      desc: "Schedule registry and meetings",
    },
    {
      to: "/admin/manage-notifications",
      title: "Push Notify",
      desc: "Broadcast system alerts",
    },
    {
      to: "/admin/manage-projects",
      title: "Project Log",
      desc: "Track ITI and district works",
    },
    {
      to: "/admin/manage-gallery",
      title: "Upload Photos",
      desc: "Update the media vault assets",
    },
    {
      to: "/admin/manage-impact",
      title: "Update Stats",
      desc: "Modify live project counters",
    },
    {
      to: "/admin/manage-chapters",
      title: "Global Chapters",
      desc: "Manage regional online hubs",
    },
    {
      to: "/admin/manage-settings",
      title: "Core Settings",
      desc: "Configure system protocols",
    },
  ];

  return (
    <div className="p-6 lg:p-10 bg-white">
      {/* 1. HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b-2 border-black pb-8 gap-4">
        <div className="flex items-center gap-2 text-green-700">
          <MdAdminPanelSettings size={40} />
          <h4 className="text-2xl font-black text-gray-900 uppercase tracking-tighter leading-none">
            System Overview
          </h4>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">
            System Version
          </p>
          <p className="text-sm font-mono font-bold text-black uppercase italic">
            v1.0.0
          </p>
        </div>
      </div>

      {/* 2. STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mt-10 mb-10">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white p-6 border-2 border-black flex items-center gap-5"
          >
            <div className="bg-green-700 p-3 text-white text-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              {stat.icon}
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-2 whitespace-nowrap">
                {stat.label}
              </p>
              <h3 className="text-3xl font-black text-black leading-none">
                {loading ? "..." : stat?.count?.toString().padStart(2, "0")}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* 3. MANAGEMENT GRID */}
      <div className="flex items-center gap-2 border-b-2 border-gray-100 pb-4 mb-6">
        <MdAdd className="text-green-700" size={24} />
        <h3 className="text-lg font-black text-black uppercase tracking-widest">
          Standard Dispatch Controls
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {managementLinks.map((link, i) => (
          <Link
            key={i}
            to={link.to}
            className="p-6 border-2 border-gray-200 h-full flex flex-col justify-between group transition-all bg-gray-50/50 hover:border-green-700 hover:bg-white"
          >
            <div className="flex justify-between items-start">
              <h4 className="font-black text-black uppercase tracking-tight text-lg leading-none">
                {link.title}
              </h4>
              <MdLaunch className="text-gray-300 group-hover:text-black" />
            </div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-4">
              {link.desc}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
