import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { MdSearch, MdCalendarToday, MdLayers } from "react-icons/md";
import NewsService from "../../services/NewsService";

const NewsPage = () => {
  const [newsList, setNewsList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const observer = useRef();

  const API_BASE_URL =
    import.meta.env.VITE_BACKEND_URL?.replace("/api", "") ||
    "http://localhost:5000";

  const getImages = (imageField) => {
    try {
      if (!imageField) return [];
      if (imageField.startsWith("[")) {
        const parsed = JSON.parse(imageField);
        return Array.isArray(parsed) ? parsed : [imageField];
      }
      return [imageField];
    } catch (e) {
      return [imageField];
    }
  };

  const fetchNews = useCallback(
    async (isNewSearch = false) => {
      try {
        setLoading(true);
        const currentPage = isNewSearch ? 1 : page;
        const response = await NewsService.getAllNews({
          page: currentPage,
          limit: 9, // Changed to 9 for better 3-column grid alignment
          search: searchTerm,
          status: "Published",
        });

        if (response?.data) {
          setNewsList((prev) =>
            isNewSearch ? response.data : [...prev, ...response.data],
          );
          setHasMore(response.data.length === 9);
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    },
    [searchTerm, page],
  );

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setPage(1);
      fetchNews(true);
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  useEffect(() => {
    if (page > 1) fetchNews();
  }, [page]);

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
    <div className="min-h-screen bg-gray-50/50 pb-20 selection:bg-green-100">
      {/* HEADER - Clean White */}
      <header className="bg-white pt-24 pb-12 md:pb-20 px-5 border-b border-gray-200">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter mb-4">
            News <span className="text-green-700">Archive</span>
          </h1>

          <div className="relative max-w-xl mx-auto mt-10">
            <MdSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl" />
            <input
              type="text"
              placeholder="SEARCH THE ARCHIVE..."
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 outline-none focus:bg-white focus:border-green-700 font-bold uppercase text-xs tracking-widest transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* GRID SECTION - Matched to Top Featured News */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsList.map((news, index) => {
            const images = getImages(news.image);
            const imageUrl =
              images.length > 0
                ? `${API_BASE_URL}/uploads/${images[0]}`
                : "https://via.placeholder.com/600x400";

            return (
              <article
                key={news.id}
                ref={newsList.length === index + 1 ? lastElementRef : null}
                className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_10px_10px_-5px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1"
              >
                {/* IMAGE SECTION */}
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img
                    src={imageUrl}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    alt={news.headline}
                  />

                  {/* Indicators */}
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />

                  {images.length > 1 && (
                    <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 flex items-center gap-1 text-[9px] font-black uppercase tracking-tighter rounded-sm">
                      <MdLayers size={12} className="text-green-500" />
                      {images.length} Photos
                    </div>
                  )}
                </div>

                {/* CONTENT SECTION */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-3">
                    <MdCalendarToday className="text-green-700" size={12} />
                    <time className="text-[10px] font-bold text-green-700 tracking-[0.2em] uppercase">
                      {new Date(news.created_at).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>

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

        {/* LOADING STATE */}
        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-green-700 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {/* END OF NEWS */}
        {!hasMore && !loading && newsList.length > 0 && (
          <div className="text-center py-20">
            <p className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">
              You've reached the end of the archive
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default NewsPage;
