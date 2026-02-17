import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MdSearch,
  MdArrowForward,
  MdLaunch,
  MdCalendarToday,
} from "react-icons/md";

export const allNews = [
  {
    id: 1,
    slug: "relief-camp-darbhanga",
    title: "Relief Camp Established in Darbhanga",
    date: "Feb 15, 2026",
    image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600",
    summary:
      "Providing 24/7 medical aid and food supplies to displaced families.",
  },
  {
    id: 2,
    slug: "scholarship-results-2026",
    title: "Academic Scholarship 2026 Results",
    date: "Feb 05, 2026",
    image: "https://images.unsplash.com/photo-1523050335102-c89b1811b128?w=600",
    summary:
      "120 students selected for our merit-cum-means scholarship program.",
  },
  {
    id: 3,
    slug: "new-admin-portal",
    title: "New Admin Portal Launched",
    date: "Jan 20, 2026",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
    summary: "Upgraded tracking systems for better donor transparency.",
  },
  {
    id: 1,
    slug: "relief-camp-darbhanga",
    title: "Relief Camp Established in Darbhanga",
    date: "Feb 15, 2026",
    image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600",
    summary:
      "Providing 24/7 medical aid and food supplies to displaced families.",
  },
  {
    id: 2,
    slug: "scholarship-results-2026",
    title: "Academic Scholarship 2026 Results",
    date: "Feb 05, 2026",
    image: "https://images.unsplash.com/photo-1523050335102-c89b1811b128?w=600",
    summary:
      "120 students selected for our merit-cum-means scholarship program.",
  },
  {
    id: 3,
    slug: "new-admin-portal",
    title: "New Admin Portal Launched",
    date: "Jan 20, 2026",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
    summary: "Upgraded tracking systems for better donor transparency.",
  },
  {
    id: 3,
    slug: "new-admin-portal",
    title: "New Admin Portal Launched",
    date: "Jan 20, 2026",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
    summary: "Upgraded tracking systems for better donor transparency.",
  },
  {
    id: 3,
    slug: "new-admin-portal",
    title: "New Admin Portal Launched",
    date: "Jan 20, 2026",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
    summary: "Upgraded tracking systems for better donor transparency.",
  },
  {
    id: 1,
    slug: "relief-camp-darbhanga",
    title: "Relief Camp Established in Darbhanga",
    date: "Feb 15, 2026",
    image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600",
    summary:
      "Providing 24/7 medical aid and food supplies to displaced families.",
  },
  {
    id: 2,
    slug: "scholarship-results-2026",
    title: "Academic Scholarship 2026 Results",
    date: "Feb 05, 2026",
    image: "https://images.unsplash.com/photo-1523050335102-c89b1811b128?w=600",
    summary:
      "120 students selected for our merit-cum-means scholarship program.",
  },
  {
    id: 3,
    slug: "new-admin-portal",
    title: "New Admin Portal Launched",
    date: "Jan 20, 2026",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
    summary: "Upgraded tracking systems for better donor transparency.",
  },
  {
    id: 1,
    slug: "relief-camp-darbhanga",
    title: "Relief Camp Established in Darbhanga",
    date: "Feb 15, 2026",
    image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600",
    summary:
      "Providing 24/7 medical aid and food supplies to displaced families.",
  },
  {
    id: 2,
    slug: "scholarship-results-2026",
    title: "Academic Scholarship 2026 Results",
    date: "Feb 05, 2026",
    image: "https://images.unsplash.com/photo-1523050335102-c89b1811b128?w=600",
    summary:
      "120 students selected for our merit-cum-means scholarship program.",
  },
  {
    id: 3,
    slug: "new-admin-portal",
    title: "New Admin Portal Launched",
    date: "Jan 20, 2026",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
    summary: "Upgraded tracking systems for better donor transparency.",
  },
  {
    id: 3,
    slug: "new-admin-portal",
    title: "New Admin Portal Launched",
    date: "Jan 20, 2026",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
    summary: "Upgraded tracking systems for better donor transparency.",
  },
  {
    id: 3,
    slug: "new-admin-portal",
    title: "New Admin Portal Launched",
    date: "Jan 20, 2026",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
    summary: "Upgraded tracking systems for better donor transparency.",
  },
];

const NewsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredNews = allNews.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f3f4f6] pb-20 font-sans">
      {/* HEADER SECTION - RESTORED EXACTLY */}
      <header className="bg-white pt-24 pb-16 px-4 border-b border-gray-200">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 uppercase tracking-tight mb-4">
            Latest <span className="text-green-600">News</span>
          </h1>
          <p className="text-gray-500 font-medium">
            The latest news and announcements from Bihar Anjuman.
          </p>

          <div className="relative mt-8 max-w-xl mx-auto">
            <MdSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl" />
            <input
              type="text"
              placeholder="Search news updates..."
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none transition-all"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* CARDS GRID - UPDATED CARD DESIGN ONLY */}
      <main className="max-w-7xl mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredNews.map((news) => (
            <Link
              key={news.id}
              to={`/news/${news.slug}`}
              className="group bg-white border border-gray-100 h-full flex flex-col hover:border-green-600 transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              {/* Image Section - No rounding, Big Style */}
              <div className="h-52 w-full overflow-hidden relative border-b border-gray-50">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Text Content - Big Font Style */}
              <div className="p-8 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-2">
                      <MdCalendarToday className="text-green-600" size={14} />
                      <span className="text-xs font-black text-green-600 uppercase tracking-[0.2em]">
                        {news.date}
                      </span>
                    </div>
                    <MdLaunch className="text-gray-200 text-2xl group-hover:text-green-600 transition-colors" />
                  </div>

                  {/* BIG FONT TITLE */}
                  <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight mb-3 leading-[1.1] group-hover:text-green-700 transition-colors">
                    {news.title}
                  </h3>

                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8 leading-relaxed line-clamp-2">
                    {news.summary}
                  </p>
                </div>

                {/* Bottom Action Bar */}
                <div className="pt-6 border-t border-gray-50 flex items-center justify-between text-green-600">
                  <span className="text-[11px] font-black uppercase tracking-widest">
                    Read Full News
                  </span>
                  <MdArrowForward className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredNews.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 font-bold italic">
              No news found for your search.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default NewsPage;
