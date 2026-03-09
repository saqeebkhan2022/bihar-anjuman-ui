import React, { useState, useCallback } from "react";
import { MdNotificationsActive, MdAdd, MdAlarmOn } from "react-icons/md";
import DataTable from "./DataTable";
import NotificationModal from "./modals/NotificationModal";
import ViewNotificationModal from "./modals/ViewNotificationModal";

const ManageNotification = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);

  // Default notification data
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "System Maintenance Alert",
      status: "Published",
      date: "2026-02-18",
      message: "Our primary servers will undergo maintenance at 12:00 AM UTC.",
      image: "",
    },
    {
      id: 2,
      title: "New Policy Update",
      status: "Draft",
      date: "2026-02-17",
      message: "Please review the updated privacy terms in the settings panel.",
      image: "",
    },
  ]);

  const columns = [
    {
      header: "Ref ID",
      render: (row, index) => (
        <span className="font-mono text-gray-400 font-bold">
          {String(index + 1).padStart(3, "0")}
        </span>
      ),
    },
    {
      header: "Notification Subject",
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-bold text-gray-900 uppercase tracking-tight">
            {row.title}
          </span>
          {row.priority === "High" && (
            <span className="text-[9px] text-red-600 font-bold flex items-center gap-1 uppercase tracking-tighter">
              <MdAlarmOn size={12} /> High Priority Alert
            </span>
          )}
        </div>
      ),
    },
    {
      header: "Dispatch Date",
      render: (row) => (
        <span className="text-gray-600 font-medium">{row.date}</span>
      ),
    },
    {
      header: "Status",
      render: (row) => (
        <span
          className={`px-3 py-1 text-[9px] font-bold uppercase border ${
            row.status === "Published"
              ? "border-green-600 text-green-700 bg-green-50/50"
              : row.status === "Deleted"
                ? "border-red-600 text-red-700 bg-red-50"
                : "border-gray-300 text-gray-400 bg-gray-50"
          }`}
        >
          {row.status}
        </span>
      ),
    },
  ];

  const handleFetch = useCallback(
    async ({ page, limit, search, filter }) => {
      let filtered = notifications.filter(
        (item) =>
          item.title.toLowerCase().includes(search.toLowerCase()) &&
          (filter === "all" || item.status === filter),
      );

      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedItems = filtered.slice(startIndex, endIndex);

      return {
        items: paginatedItems,
        total: filtered.length,
      };
    },
    [notifications],
  );

  const handleSave = (formData) => {
    if (selectedNotification) {
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === selectedNotification.id ? { ...formData, id: n.id } : n,
        ),
      );
    } else {
      setNotifications((prev) => [
        {
          ...formData,
          id: Date.now(),
          date: new Date().toISOString().split("T")[0],
        },
        ...prev,
      ]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 lg:p-10 space-y-8 bg-white min-h-screen">
      {/* CORPORATE HEADER - MATCHES NEWS UI */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b-2 border-black pb-8 gap-4">
        <div>
          {/* <div className="flex items-center gap-2 text-green-700 mb-1">
            <MdNotificationsActive size={40} />
            <h4 className="text-2xl font-black text-gray-900 uppercase tracking-tighter leading-none">
              Notification Management
            </h4>
          </div> */}
          <div className="flex items-center gap-2 text-green-700">
            <MdNotificationsActive size={40} />
            <h4 className="text-2xl font-black uppercase tracking-tight">
              Notification Management
            </h4>
          </div>
        </div>

        <button
          onClick={() => {
            setSelectedNotification(null);
            setIsModalOpen(true);
          }}
          className="bg-green-700 text-white px-8 py-4 rounded-none font-bold uppercase text-[10px] tracking-[0.2em] transition-all flex items-center gap-3 shadow-lg"
        >
          <MdAdd size={20} /> Create Notification
        </button>
      </div>

      {/* TABLE CONTAINER */}
      <div className="border border-gray-200 shadow-sm">
        <DataTable
          columns={columns}
          fetchData={handleFetch}
          onView={(row) => {
            setSelectedNotification(row);
            setIsViewOpen(true);
            // Implement view logic if needed
            console.log("Viewing Notification:", row);
          }}
          onEdit={(row) => {
            setSelectedNotification(row);
            setIsModalOpen(true);
          }}
          onDelete={(row) =>
            setNotifications((prev) => prev.filter((n) => n.id !== row.id))
          }
        />
      </div>

      <NotificationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={selectedNotification}
        onSave={handleSave}
      />

      <ViewNotificationModal
        isOpen={isViewOpen}
        onClose={() => setIsViewOpen(false)}
        data={selectedNotification}
      />
    </div>
  );
};

export default ManageNotification;
