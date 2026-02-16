import React from "react";

const NotificationBar = () => {
  // This data would typically come from your Admin/Backend
  const latestNews = [
    "📢 New RAHBAR Coaching center opened in Patna - Enroll now!",
    "🎓 BANEE Scholarship 2026: Application deadline extended to March 30th.",
    "🤝 Join the Anti-Dowry Campaign: 50+ new members joined this week.",
    "📖 Ba-Khabar February Edition is now available for download.",
    "💻 ITI training program starting in 5 new districts next month.",
  ];

  return (
    <div className="bg-yellow-400 border-b border-yellow-500 overflow-hidden py-2 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center">
        {/* Fixed "Latest" Label */}
        <div className="relative z-10 bg-red-600 text-white px-3 py-1 rounded-sm text-xs font-black uppercase tracking-tighter flex items-center shadow-md">
          <span className="animate-pulse mr-1">●</span> Latest
        </div>

        {/* Marquee Container */}
        <div className="flex-1 overflow-hidden relative ml-4">
          <div className="whitespace-nowrap flex gap-12 animate-marquee hover:[animation-play-state:paused] cursor-pointer">
            {/* We repeat the news array to ensure a seamless loop */}
            {[...latestNews, ...latestNews].map((news, index) => (
              <span
                key={index}
                className="text-green-900 font-bold text-sm md:text-base tracking-tight"
              >
                {news}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationBar;
