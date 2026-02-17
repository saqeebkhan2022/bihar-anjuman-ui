import React, { useState, useCallback } from "react";
import { MdEventAvailable, MdAdd, MdLocationOn } from "react-icons/md";
import DataTable from "./DataTable";
import EventsModal from "./modals/EventsModal";
import ViewEventModal from "./modals/ViewEventModal";

const ManageEvents = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Global Chapter Online Meet",
      date: "2026-03-05",
      time: "08:00 PM IST",
      location: "Zoom (Online)",
      zoomLink: "https://zoom.us/j/123456789",
      status: "Published",
      isTopNews: true,
      description: "Discussing vision 2027 and expansion of ITI projects...",
    },
  ]);

  const columns = [
    {
      header: "Ref ID",
      render: (_, index) => (
        <span className="font-mono text-gray-400 font-bold">
          {String(index + 1).padStart(3, "0")}
        </span>
      ),
    },
    {
      header: "Event Title",
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-bold text-gray-900 uppercase tracking-tight">
            {row.title}
          </span>
          <span className="text-[9px] text-gray-400 font-bold flex items-center gap-1 uppercase">
            <MdLocationOn size={10} /> {row.location}
          </span>
        </div>
      ),
    },
    {
      header: "Event Date",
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
      let filtered = events.filter(
        (item) =>
          item.title.toLowerCase().includes(search.toLowerCase()) &&
          (filter === "all" || item.status === filter),
      );
      const startIndex = (page - 1) * limit;
      return {
        items: filtered.slice(startIndex, startIndex + limit),
        total: filtered.length,
      };
    },
    [events],
  );

  return (
    <div className="p-6 lg:p-10 space-y-8 bg-white min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end border-b-2 border-black pb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 text-green-700 mb-1">
            <MdEventAvailable size={40} />
            <h4 className="text-2xl font-black text-gray-900 uppercase tracking-tighter leading-none">
              Events Management
            </h4>
          </div>
        </div>
        <button
          onClick={() => {
            setSelectedEvent(null);
            setIsModalOpen(true);
          }}
          className="bg-green-700 text-white px-8 py-4 font-bold uppercase text-[10px] tracking-[0.2em] flex items-center gap-3 shadow-lg"
        >
          <MdAdd size={20} /> Create Event
        </button>
      </div>

      <DataTable
        columns={columns}
        fetchData={handleFetch}
        onView={(row) => {
          setSelectedEvent(row);
          setIsViewOpen(true);
        }}
        onEdit={(row) => {
          setSelectedEvent(row);
          setIsModalOpen(true);
        }}
        onDelete={(row) =>
          setEvents((prev) => prev.filter((e) => e.id !== row.id))
        }
      />

      <EventsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={selectedEvent}
        onSave={(data) => {
          if (selectedEvent)
            setEvents((prev) =>
              prev.map((e) =>
                e.id === selectedEvent.id ? { ...data, id: e.id } : e,
              ),
            );
          else setEvents((prev) => [{ ...data, id: Date.now() }, ...prev]);
          setIsModalOpen(false);
        }}
      />

      <ViewEventModal
        isOpen={isViewOpen}
        onClose={() => setIsViewOpen(false)}
        data={selectedEvent}
      />
    </div>
  );
};

export default ManageEvents;
