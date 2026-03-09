import React, { useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdEventAvailable, MdAdd, MdLocationOn, MdStars } from "react-icons/md";
import { toast } from "react-toastify";

// Redux Actions
import {
  fetchAllEvents,
  deleteEvent,
  createEvent,
  updateEvent,
} from "../../redux/slices/eventSlice";

import DataTable from "./DataTable";
import EventsModal from "./modals/EventsModal";
import ViewEventModal from "./modals/ViewEventModal";

const ManageEvents = () => {
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.events);

  // State logic exactly like News
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const newsFilters = [
    { label: "Published", value: "Published" },
    { label: "Draft", value: "Draft" },
  ];

  const columns = [
    {
      header: "Ref ID",
      key: "id",
      width: "100px",
    },
    {
      header: "Event Title",
      render: (row) => (
        <div className="flex flex-col max-w-[400px]">
          <span className="font-black text-black uppercase truncate tracking-tight">
            {row.title}
          </span>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-[9px] text-gray-400 font-bold flex items-center gap-1 uppercase">
              <MdLocationOn size={10} /> {row.location || "N/A"}
            </span>
            {Number(row.isFeatured) === 1 && (
              <span className="text-[9px] text-amber-600 font-bold flex items-center gap-1 uppercase">
                <MdStars size={12} /> Featured
              </span>
            )}
          </div>
        </div>
      ),
      width: "45%",
    },
    {
      header: "Event Date",
      render: (row) => (
        <span className="text-gray-500 font-bold">
          {row.event_date
            ? new Date(row.event_date).toLocaleDateString("en-GB")
            : "---"}
        </span>
      ),
    },
    {
      header: "Status",
      render: (row) => (
        <span
          className={`px-3 py-1 text-[9px] font-black uppercase border-2 ${
            row.status === "PUBLISHED"
              ? "border-green-600 text-green-700 bg-green-50"
              : "border-gray-300 text-gray-400 bg-gray-50"
          }`}
        >
          {row.status}
        </span>
      ),
    },
  ];

  // handleFetch depends on refreshTrigger to force re-renders
  const handleFetch = useCallback(
    async ({ page, limit, search, filter }) => {
      const params = {
        page,
        limit,
        search,
        status: filter === "all" ? null : filter,
        sortBy: "created_at", // Added to match recent first behavior
        order: "DESC",
      };

      const resultAction = await dispatch(fetchAllEvents(params));

      if (fetchAllEvents.fulfilled.match(resultAction)) {
        return {
          items: resultAction.payload.data,
          total: resultAction.payload.meta.total,
        };
      }
      return { items: [], total: 0 };
    },
    [dispatch, refreshTrigger], // refreshTrigger ensures table re-fetches
  );

  const handleDelete = async (row) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await dispatch(deleteEvent(row.id)).unwrap();
        toast.success("Event purged successfully");
        setRefreshTrigger((prev) => prev + 1); // Trigger instant refresh
      } catch (err) {
        toast.error(err || "Failed to delete");
      }
    }
  };

  const handleSave = async (formData) => {
    try {
      if (selectedEvent) {
        await dispatch(
          updateEvent({ id: selectedEvent.id, data: formData }),
        ).unwrap();
        toast.success("Event updated");
      } else {
        await dispatch(createEvent(formData)).unwrap();
        toast.success("Event created");
      }
      setIsModalOpen(false);
      setRefreshTrigger((prev) => prev + 1); // Trigger instant refresh
    } catch (err) {
      toast.error(err || "An error occurred");
    }
  };

  return (
    <div className="p-6 lg:p-10 space-y-8 bg-white min-h-screen">
      <div className="flex justify-between items-end border-b-2 border-black pb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 text-green-700">
            <MdEventAvailable size={40} />
            <h4 className="text-2xl font-black uppercase tracking-tight">
              Events Management
            </h4>
          </div>
        </div>
        <button
          onClick={() => {
            setSelectedEvent(null);
            setIsModalOpen(true);
          }}
          className="bg-green-700 text-white px-8 py-4 font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-3 shadow-lg hover:bg-green-800 transition-colors border-2 border-green-700"
        >
          <MdAdd size={20} /> Create Event
        </button>
      </div>

      <DataTable
        columns={columns}
        fetchData={handleFetch}
        filterOptions={newsFilters}
        onView={(row) => {
          setSelectedEvent(row);
          setIsViewOpen(true);
        }}
        onEdit={(row) => {
          setSelectedEvent(row);
          setIsModalOpen(true);
        }}
        onDelete={handleDelete}
        isLoading={loading}
      />

      {isModalOpen && (
        <EventsModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialData={selectedEvent}
          onSave={handleSave}
        />
      )}

      {isViewOpen && (
        <ViewEventModal
          isOpen={isViewOpen}
          onClose={() => setIsViewOpen(false)}
          data={selectedEvent}
        />
      )}
    </div>
  );
};

export default ManageEvents;
