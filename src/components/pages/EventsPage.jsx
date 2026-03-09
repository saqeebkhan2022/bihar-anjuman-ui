import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { MdSearch, MdLocationOn, MdAccessTime, MdLaunch } from "react-icons/md";
import EventService from "../../services/EventService";

const EventsPage = () => {
  const [eventList, setEventList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const observer = useRef();

  const fetchEvents = useCallback(
    async (isNewSearch = false) => {
      try {
        setLoading(true);
        const currentPage = isNewSearch ? 1 : page;
        const response = await EventService.getAllEvents({
          page: currentPage,
          limit: 8,
          search: searchTerm,
          status: "PUBLISHED",
        });

        if (response?.data) {
          setEventList((prev) =>
            isNewSearch ? response.data : [...prev, ...response.data],
          );
          setHasMore(response.data.length === 8);
        }
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    },
    [searchTerm, page],
  );

  // Search Debounce Logic (matches News)
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setPage(1);
      fetchEvents(true);
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm, fetchEvents]);

  useEffect(() => {
    if (page > 1) fetchEvents();
  }, [page, fetchEvents]);

  // Infinite Scroll Observer
  const lastElementRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prev) => prev + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading, hasMore],
  );

  return (
    <div className="min-h-screen bg-[#f3f4f6] pb-20">
      <header className="bg-white pt-24 pb-16 px-4 border-b">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 uppercase tracking-tight mb-4">
            Event <span className="text-green-600">Calendar</span>
          </h1>
          <div className="relative mt-8 max-w-xl mx-auto">
            <MdSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl" />
            <input
              type="text"
              placeholder="Search events..."
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500 font-bold uppercase text-xs tracking-widest"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {eventList.map((event, index) => {
            const dateObj = new Date(event.event_date);
            const day = dateObj.getDate().toString().padStart(2, "0");
            const month = dateObj
              .toLocaleString("default", { month: "short" })
              .toUpperCase();

            return (
              <Link
                key={event.id}
                ref={eventList.length === index + 1 ? lastElementRef : null}
                to={`/events/${event.id}`}
                className="group bg-white p-8 border border-gray-100 h-full flex flex-col justify-between hover:border-green-600 transition-all duration-300 shadow-sm hover:shadow-xl"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex flex-col">
                      <span className="text-4xl font-black text-gray-900 leading-none tracking-tighter italic">
                        {day}
                      </span>
                      <span className="text-xs font-black text-green-600 uppercase tracking-[0.2em] mt-1">
                        {month}
                      </span>
                    </div>
                    <MdLaunch className="text-gray-200 text-2xl group-hover:text-green-600 transition-colors" />
                  </div>

                  <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight mb-3 leading-[1.1] group-hover:text-green-700 transition-colors">
                    {event.title}
                  </h3>

                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8 leading-relaxed line-clamp-3">
                    {event.description}
                  </p>
                </div>

                <div className="space-y-3 border-t border-gray-50 pt-6">
                  <div className="flex items-center gap-3 text-[11px] font-black text-gray-600 uppercase tracking-widest">
                    <MdLocationOn className="text-green-600 text-lg" />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-3 text-[11px] font-black text-gray-600 uppercase tracking-widest">
                    <MdAccessTime className="text-green-600 text-lg" />
                    {event.event_time}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      {loading && (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};

export default EventsPage;
