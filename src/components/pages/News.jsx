import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import NewsService from "../../services/NewsService";

const News = () => {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL =
    import.meta.env.VITE_BACKEND_URL?.replace("/api", "") ||
    "http://localhost:5000";

  useEffect(() => {
    const fetchTopNews = async () => {
      try {
        setLoading(true);
        const response = await NewsService.getAllNews({
          page: 1,
          limit: 20,
          status: "Published",
        });

        if (response?.data) {
          const topItems = response.data
            .filter((item) => Number(item.isTopNews) === 1)
            .slice(0, 8);
          setNewsData(topItems);
        }
      } catch (error) {
        console.error("Failed to fetch news:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTopNews();
  }, []);

  if (loading)
    return (
      <div className="py-20 text-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-2 w-24 bg-gray-200 rounded-full mb-4"></div>
          <div className="text-sm font-medium text-gray-400 tracking-widest uppercase">
            Loading News
          </div>
        </div>
      </div>
    );

  if (newsData.length === 0) return null;

  return (
    // Update the section and article classes like this:

    <section className="py-20 bg-gray-50/50">
      {/* Very light background to make white cards pop */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10 border-b-2 border-green-700 pb-4">
          <h2 className="text-3xl font-black text-gray-800 tracking-tight uppercase">
            Top Featured News
          </h2>
          <Link
            to="/all-news"
            className="text-green-700 font-bold hover:text-green-900 transition"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsData.map((news) => {
            // Logic to parse the image string safely
            let imageUrl = "https://via.placeholder.com/600x400"; // Default placeholder

            try {
              if (news.image) {
                // If it's a JSON array string (e.g., '["img1.jpg", "img2.jpg"]')
                if (news.image.startsWith("[")) {
                  const images = JSON.parse(news.image);
                  if (Array.isArray(images) && images.length > 0) {
                    imageUrl = `${API_BASE_URL}/uploads/${images[0]}`;
                  }
                } else {
                  // Fallback for old single-string records (e.g., 'img1.jpg')
                  imageUrl = `${API_BASE_URL}/uploads/${news.image}`;
                }
              }
            } catch (error) {
              console.error("Error parsing image data:", error);
            }

            return (
              <article
                key={news.id}
                className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_10px_10px_-5px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1"
              >
                {/* IMAGE SECTION */}
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img
                    src={imageUrl}
                    alt={news.headline}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle Overlay to make text pop if needed */}
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                </div>

                {/* CONTENT SECTION */}
                <div className="p-8 flex flex-col flex-grow">
                  <time className="text-[10px] font-bold text-green-700 mb-3 tracking-[0.2em] uppercase">
                    {new Date(news.created_at).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>

                  <h3 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2 group-hover:text-green-700 transition-colors leading-tight">
                    {news.headline}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-8">
                    {news.content?.replace(/<[^>]*>?/gm, "")}
                  </p>

                  <div className="mt-auto pt-6 border-t border-gray-100">
                    <Link
                      to={`/news/${news.slug}`}
                      className="text-xs font-black uppercase tracking-widest text-gray-900 group-hover:text-green-700 inline-flex items-center gap-2 transition-colors"
                    >
                      Read Full News
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default News;
