import React from "react";
import { Link } from "react-router-dom";
import {
  MdNewspaper,
  MdEvent,
  MdPeople,
  MdPhotoLibrary,
  MdTrendingUp,
  MdAddCircle,

} from "react-icons/md";

const Dashboard = () => {
  // Mock data for the overview
  const stats = [
    {
      label: "Live News",
      count: "12",
      icon: <MdNewspaper />,
      color: "bg-blue-500",
    },
    {
      label: "Upcoming Events",
      count: "4",
      icon: <MdEvent />,
      color: "bg-green-600",
    },
    {
      label: "Success Stories",
      count: "28",
      icon: <MdTrendingUp />,
      color: "bg-purple-600",
    },
    {
      label: "Gallery Photos",
      count: "85",
      icon: <MdPhotoLibrary />,
      color: "bg-yellow-500",
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-black text-gray-800">System Overview</h1>
        <p className="text-gray-500 mt-1">
          Quick summary of Bihar Anjuman's website content.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5 hover:shadow-md transition"
          >
            <div
              className={`${stat.color} p-4 rounded-xl text-white text-3xl shadow-lg`}
            >
              {stat.icon}
            </div>
            <div>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">
                {stat.label}
              </p>
              <h3 className="text-2xl font-black text-gray-800">
                {stat.count}
              </h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <MdAddCircle className="text-green-600" /> Quick Management
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to="/admin/manage-news"
              className="p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition group"
            >
              <h4 className="font-bold text-gray-700 group-hover:text-green-700">
                Add News Card
              </h4>
              <p className="text-xs text-gray-500">
                Post latest updates to homepage
              </p>
            </Link>
            <Link
              to="/admin/manage-events"
              className="p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition group"
            >
              <h4 className="font-bold text-gray-700 group-hover:text-green-700">
                Create Event
              </h4>
              <p className="text-xs text-gray-500">
                Schedule a new community event
              </p>
            </Link>
            <Link
              to="/admin/manage-gallery"
              className="p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition group"
            >
              <h4 className="font-bold text-gray-700 group-hover:text-green-700">
                Upload Photos
              </h4>
              <p className="text-xs text-gray-500">Update the impact gallery</p>
            </Link>
            <Link
              to="/admin/manage-impact"
              className="p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition group"
            >
              <h4 className="font-bold text-gray-700 group-hover:text-green-700">
                Update Stats
              </h4>
              <p className="text-xs text-gray-500">Edit the counter numbers</p>
            </Link>
          </div>
        </div>

        {/* System Info */}
        <div className="bg-green-900 rounded-2xl p-8 text-white shadow-xl shadow-green-100 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-green-900 font-black">
              BA
            </div>
            <h4 className="font-bold">Bihar Anjuman</h4>
          </div>
          <p className="text-sm text-green-100 leading-relaxed opacity-80 mb-6">
            You are currently using the Administration Portal. Any changes made
            here will reflect immediately on the live website.
          </p>
          <div className="space-y-3">
            <div className="flex justify-between text-xs border-b border-green-800 pb-2">
              <span className="opacity-60">Last Sync</span>
              <span className="font-mono">Today, 09:42 AM</span>
            </div>
            <div className="flex justify-between text-xs border-b border-green-800 pb-2">
              <span className="opacity-60">Server Status</span>
              <span className="text-yellow-400 font-bold uppercase">
                Optimal
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
