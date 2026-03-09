import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import EventService from "../../services/EventService";

const LatestEvents = () => {
  const [eventData, setEventData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedEvents = async () => {
      try {
        setLoading(true);
        // Fetching published events from API
        const response = await EventService.getAllEvents({
          page: 1,
          limit: 20,
          status: "PUBLISHED",
        });

        if (response?.data) {
          // Filter for Featured Events (isFeatured: 1)
          const featuredItems = response.data
            .filter((item) => Number(item.isFeatured) === 1)
            .slice(0, 4); // Limiting to top 4 for the grid
          setEventData(featuredItems);
        }
      } catch (error) {
        console.error("Failed to fetch events:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedEvents();
  }, []);

  // Helper to parse the ISO date string into Day and Month
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.getDate().toString().padStart(2, "0"),
      month: date.toLocaleString("en-US", { month: "short" }).toUpperCase(),
    };
  };

  if (loading)
    return (
      <div className="py-16 text-center font-bold text-gray-400 uppercase tracking-widest">
        Loading Events...
      </div>
    );

  if (eventData.length === 0) return null;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-black text-gray-900 uppercase">
              Upcoming Events
            </h2>
            <div className="h-1.5 w-20 bg-yellow-500 mt-2"></div>
          </div>
          <Link
            to="/events"
            className="mt-4 md:mt-0 text-green-700 font-bold hover:underline"
          >
            View All Events →
          </Link>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {eventData.map((event) => {
            const { day, month } = formatDate(event.event_date);
            return (
              <div
                key={event.id}
                className="group flex flex-col sm:flex-row bg-gray-50 border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                {/* Date Box */}
                <div className="bg-green-700 text-white flex flex-col items-center justify-center p-6 sm:w-32 group-hover:bg-green-800 transition-colors">
                  <span className="text-3xl font-black leading-none">
                    {day}
                  </span>
                  <span className="text-sm font-bold mt-1 uppercase tracking-widest">
                    {month}
                  </span>
                </div>

                {/* Event Details */}
                <div className="p-6 flex-grow">
                  <div className="flex items-center gap-4 text-xs font-bold text-green-600 mb-2 uppercase tracking-wide">
                    <span className="flex items-center gap-1">
                      📍 {event.location}
                    </span>
                    <span className="flex items-center gap-1">
                      ⏰ {event.event_time}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors">
                    {event.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  <Link
                    key={event.id}
                    to={`/events/${event.id}`}
                    className="inline-block text-sm font-black text-gray-900 border-b-2 border-yellow-500 hover:text-green-700 transition-all"
                  >
                    REGISTER FOR EVENT
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LatestEvents;
