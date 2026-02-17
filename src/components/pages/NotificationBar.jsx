//

import React from "react";
import { Link } from "react-router-dom"; // Use 'a' tag if linking to external forms

const NotificationBar = () => {
  // Added a 'link' property to the data objects
  const latestNews = [
    {
      text: "📢 New RAHBAR Coaching center opened in Patna - Enroll now!",
      link: "/enroll",
    },
    {
      text: "🎓 BANEE Scholarship 2026: Application deadline extended to March 30th.",
      link: "/scholarship",
    },
    {
      text: "🤝 Join the Anti-Dowry Campaign: 50+ new members joined this week.",
      link: "/join",
    },
    {
      text: "📖 Ba-Khabar February Edition is now available for download.",
      link: "/download",
    },
    {
      text: "💻 ITI training program starting in 5 new districts next month.",
      link: "/iti-program",
    },
  ];

  return (
    <div className="bg-yellow-400 border-b border-yellow-500 overflow-hidden py-2 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center">
        {/* Fixed "Latest" Label */}
        <div className="relative z-20 bg-red-600 text-white px-3 py-1 rounded-sm text-[10px] font-black uppercase tracking-tighter flex items-center shadow-md border border-red-700">
          <span className="animate-pulse mr-1.5 text-[8px]">●</span> Latest
        </div>

        {/* Marquee Container */}
        <div className="flex-1 overflow-hidden relative ml-4">
          <div className="whitespace-nowrap flex gap-16 animate-marquee hover:[animation-play-state:paused] cursor-pointer">
            {/* Repeat array for seamless loop */}
            {[...latestNews, ...latestNews].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 text-green-900 font-bold text-sm tracking-tight"
              >
                <span>{item.text}</span>

                {/* Apply Now Link - Styled as a small professional button */}
                <Link
                  to={item.link}
                  className="bg-black text-white text-[9px] font-black uppercase px-3 py-1 tracking-widest hover:bg-green-800 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)]"
                >
                  Apply Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationBar;
