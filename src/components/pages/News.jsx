import React from "react";
import { Link } from "react-router-dom";

const News = () => {
  // Mock data for 8 news items
  const newsData = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=500",
      title: "RAHBAR Coaching Results Out",
      text: "Our students have performed exceptionally well in the recent board exams across Bihar...",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=500",
      title: "New ITI Center in Araria",
      text: "Bihar Anjuman is proud to announce the inauguration of our latest skill development center...",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=500",
      title: "SABA Matrimonial Meetup",
      text: "The annual matrimonial meet was successfully conducted with over 200 participants joining...",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=500",
      title: "Flood Relief Distribution",
      text: "Volunteers have reached remote areas of North Bihar to distribute essential food supplies...",
    },
    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=500",
      title: "Scholarship Disbursement",
      text: "BANEE scholarship checks were distributed to 50 deserving engineering and medical students...",
    },
    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=500",
      title: "Anti-Dowry Awareness Walk",
      text: "A mass awareness campaign was organized in Patna to educate the youth about the ills of dowry...",
    },
    {
      id: 7,
      image:
        "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=500",
      title: "Global Chapters Meeting",
      text: "Representatives from Saudi Arabia, UAE, and USA chapters discussed future expansion plans...",
    },
    {
      id: 8,
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=500",
      title: "Digital Literacy Program",
      text: "Launching new computer training courses for girls in underprivileged areas of Muzaffarpur...",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex items-center justify-between mb-10 border-b-2 border-green-700 pb-4">
          <h2 className="text-3xl font-black text-gray-800 tracking-tight uppercase">
            Latest News
          </h2>
          <Link
            to="/all-news"
            className="text-green-700 font-bold hover:text-green-900 flex items-center gap-1 transition"
          >
            View All <span>→</span>
          </Link>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newsData.map((news) => (
            <div
              key={news.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300 flex flex-col group"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-green-700 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
                  Update
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 hover:text-green-700 cursor-pointer transition">
                  {news.title}
                </h3>
                <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed">
                  {news.text}
                </p>
                <div className="mt-auto">
                  <button className="w-full py-2.5 px-4 bg-green-50 border border-green-700 text-green-700 font-bold rounded-lg hover:bg-green-700 hover:text-white transition-all duration-300 text-sm active:scale-95">
                    Read Article
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
