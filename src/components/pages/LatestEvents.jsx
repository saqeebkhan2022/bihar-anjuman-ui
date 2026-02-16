import React from "react";
import { Link } from "react-router-dom";

const LatestEvents = () => {
  const eventData = [
    {
      id: 1,
      date: { day: "22", month: "FEB" },
      title: "Annual Scholarship Distribution",
      location: "Patna, Bihar",
      time: "10:30 AM",
      desc: "Honoring 100+ students with the BANEE merit-based scholarships.",
    },
    {
      id: 2,
      date: { day: "05", month: "MAR" },
      title: "Global Chapter Online Meet",
      location: "Zoom (Online)",
      time: "08:00 PM IST",
      desc: "Discussing vision 2027 and expansion of ITI projects across districts.",
    },
    {
      id: 3,
      date: { day: "12", month: "MAR" },
      title: "Health Camp: Muzaffarpur",
      location: "Rahbar School Campus",
      time: "09:00 AM",
      desc: "Providing free medical checkups and medicines to community members.",
    },
    {
      id: 4,
      date: { day: "28", month: "MAR" },
      title: "Anti-Dowry Youth Seminar",
      location: "Aligarh, UP",
      time: "02:00 PM",
      desc: "An interactive session with university students on social reform.",
    },
  ];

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
            View Calendar →
          </Link>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {eventData.map((event) => (
            <div
              key={event.id}
              className="group flex flex-col sm:flex-row bg-gray-50 border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Date Box */}
              <div className="bg-green-700 text-white flex flex-col items-center justify-center p-6 sm:w-32 group-hover:bg-green-800 transition-colors">
                <span className="text-3xl font-black leading-none">
                  {event.date.day}
                </span>
                <span className="text-sm font-bold mt-1 uppercase tracking-widest">
                  {event.date.month}
                </span>
              </div>

              {/* Event Details */}
              <div className="p-6 flex-grow">
                <div className="flex items-center gap-4 text-xs font-bold text-green-600 mb-2 uppercase tracking-wide">
                  <span className="flex items-center gap-1">
                    📍 {event.location}
                  </span>
                  <span className="flex items-center gap-1">
                    ⏰ {event.time}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors">
                  {event.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {event.desc}
                </p>

                <button className="text-sm font-black text-gray-900 border-b-2 border-yellow-500 hover:text-green-700 transition-all">
                  REGISTER FOR EVENT
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestEvents;
