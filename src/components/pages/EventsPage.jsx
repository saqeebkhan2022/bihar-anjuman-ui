import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MdSearch, MdLocationOn, MdAccessTime, MdLaunch } from "react-icons/md";

// Note: Export this data so you can import it in the Detail page too
export const allEvents = [
  {
    id: 1,
    date: "2026-02-22",
    title: "Annual Scholarship Distribution",
    location: "Patna, Bihar",
    time: "10:30 AM",
    description:
      "Honoring 100+ students with the BANEE merit-based scholarships.",
    eventType: "Offline",
    status: "Published",
    isTopNews: true,
  },
  {
    id: 2,
    date: "2026-03-05",
    title: "Global Chapter Online Meet",
    location: "Zoom (Online)",
    time: "08:00 PM IST",
    description:
      "Discussing vision 2027 and expansion of ITI projects across districts.",
    eventType: "Online",
    status: "Published",
    zoomLink: "https://zoom.us/j/example-meeting-id",
    isTopNews: false,
  },
  {
    id: 3,
    date: "2026-03-12",
    title: "Health Camp: Muzaffarpur",
    location: "Rahbar School Campus",
    time: "09:00 AM",
    description:
      "Providing free medical checkups and medicines to community members.",
    eventType: "Offline",
    status: "Published",
    zoomLink: "https://meet.google.com/abc-defg-hij",
    isTopNews: false,
  },
  {
    id: 4,
    date: "2026-03-28",
    title: "Anti-Dowry Youth Seminar",
    location: "Aligarh, UP",
    time: "02:00 PM",
    description:
      "An interactive session with university students on social reform.",
    eventType: "Offline",
    status: "Published",
    isTopNews: false,
  },
  {
    id: 1,
    date: "2026-02-22",
    title: "Annual Scholarship Distribution",
    location: "Patna, Bihar",
    time: "10:30 AM",
    description:
      "Honoring 100+ students with the BANEE merit-based scholarships.",
    eventType: "Offline",
    status: "Published",
    isTopNews: true,
  },
  {
    id: 2,
    date: "2026-03-05",
    title: "Global Chapter Online Meet",
    location: "Zoom (Online)",
    time: "08:00 PM IST",
    description:
      "Discussing vision 2027 and expansion of ITI projects across districts.",
    eventType: "Online",
    status: "Published",
    zoomLink: "https://zoom.us/j/example-meeting-id",
    isTopNews: false,
  },
  {
    id: 3,
    date: "2026-03-12",
    title: "Health Camp: Muzaffarpur",
    location: "Rahbar School Campus",
    time: "09:00 AM",
    description:
      "Providing free medical checkups and medicines to community members.",
    eventType: "Offline",
    status: "Published",
    zoomLink: "https://meet.google.com/abc-defg-hij",
    isTopNews: false,
  },
  {
    id: 4,
    date: "2026-03-28",
    title: "Anti-Dowry Youth Seminar",
    location: "Aligarh, UP",
    time: "02:00 PM",
    description:
      "An interactive session with university students on social reform.",
    eventType: "Offline",
    status: "Published",
    isTopNews: false,
  },
];

const EventsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEvents = allEvents.filter((event) =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()),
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
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 mt-12">
        {/* BIG FONT CARD GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredEvents.map((event) => {
            const dateObj = new Date(event.date);
            const day = dateObj.getDate();
            const month = dateObj
              .toLocaleString("default", { month: "short" })
              .toUpperCase();

            return (
              <Link
                key={event.id}
                to={`/events/${event.id}`}
                className="group bg-white p-8 border border-gray-100 h-full flex flex-col justify-between hover:border-green-600 transition-all duration-300 shadow-sm hover:shadow-xl"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex flex-col">
                      <span className="text-4xl font-black text-gray-900 leading-none tracking-tighter">
                        {day}
                      </span>
                      <span className="text-xs font-black text-green-600 uppercase tracking-[0.2em] mt-1">
                        {month}
                      </span>
                    </div>
                    <MdLaunch className="text-gray-200 text-2xl group-hover:text-green-600 transition-colors" />
                  </div>

                  {/* BIG FONT TITLE */}
                  <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight mb-3 leading-[1.1] group-hover:text-green-700 transition-colors">
                    {event.title}
                  </h3>

                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8 leading-relaxed">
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
                    {event.time}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default EventsPage;
