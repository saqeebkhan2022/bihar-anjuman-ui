import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MdArrowBack,
  MdCalendarToday,
  MdPersonOutline,
  MdShare,
  MdPhotoLibrary,
  MdClose,
  MdZoomIn,
} from "react-icons/md";
import NewsService from "../../services/NewsService";

const NewsDetail = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  // NEW: State for the Lightbox
  const [selectedImg, setSelectedImg] = useState(null);

  const API_BASE_URL =
    import.meta.env.VITE_BACKEND_URL?.replace("/api", "") ||
    "http://localhost:5000";

  const getImages = (imageField) => {
    try {
      if (!imageField) return [];
      const parsed = JSON.parse(imageField);
      return Array.isArray(parsed) ? parsed : [imageField];
    } catch (e) {
      return imageField ? [imageField] : [];
    }
  };

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        const response = await NewsService.getNewsBySlug(slug);
        if (response && response.data) {
          setArticle(response.data);
        }
      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchArticle();
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  if (!article)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center uppercase tracking-widest font-bold text-gray-400">
        News Not Found
        <Link to="/news" className="mt-4 text-green-700 underline">
          Back
        </Link>
      </div>
    );

  const images = getImages(article.image);

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] font-serif selection:bg-green-100 relative">
      {/* --- LIGHTBOX OVERLAY --- */}
      {selectedImg && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
          onClick={() => setSelectedImg(null)}
        >
          <button className="absolute top-6 right-6 text-white hover:text-green-500 transition-colors">
            <MdClose size={40} />
          </button>
          <img
            src={selectedImg}
            className="max-w-full max-h-full object-contain shadow-2xl animate-in zoom-in-95 duration-300"
            alt="Full view"
          />
        </div>
      )}

      {/* 1. NAVIGATION */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 h-16 md:h-20 flex items-center justify-between">
          <Link
            to="/all-news"
            className="flex items-center gap-2 text-gray-500 hover:text-green-700 font-sans text-[10px] md:text-xs font-bold uppercase tracking-widest transition"
          >
            <MdArrowBack size={20} /> <span>Back to all news</span>
          </Link>
          <button className="p-2 text-gray-400 hover:text-green-700 transition">
            <MdShare size={24} />
          </button>
        </div>
      </nav>

      <article className="pb-32">
        <header className="max-w-5xl mx-auto px-5 sm:px-10 pt-10 md:pt-24 mb-12 text-center">
          <h1 className="text-3xl md:text-6xl lg:text-[5.5rem] font-black text-gray-900 leading-[1.1] tracking-tighter mb-10">
            {article.headline}
          </h1>
          <div className="flex flex-col md:flex-row justify-center items-center gap-3 md:gap-12 font-sans text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-widest">
            <div className="flex items-center gap-2 text-gray-900">
              <MdPersonOutline className="text-green-600 text-lg" />
              <span>By Administrator</span>
            </div>
            <span className="hidden md:block w-[1px] h-4 bg-gray-200"></span>
            <div className="flex items-center gap-2">
              <MdCalendarToday className="text-green-600" />
              <span>
                {new Date(article.created_at).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </header>

        {/* 3. MULTI-IMAGE DISPLAY WITH CLICK TO VIEW */}
        <div className="max-w-5xl mx-auto px-5 sm:px-10 mb-16 md:mb-20">
          {images.length > 0 && (
            <div className="flex flex-col gap-4">
              {/* Featured Image */}
              <div
                className="relative overflow-hidden border border-gray-100 shadow-xl group cursor-zoom-in"
                onClick={() =>
                  setSelectedImg(`${API_BASE_URL}/uploads/${images[0]}`)
                }
              >
                <img
                  src={`${API_BASE_URL}/uploads/${images[0]}`}
                  className="w-full h-auto block object-cover max-h-[450px] md:max-h-[700px] transition-transform duration-700 group-hover:scale-[1.02]"
                  alt={article.headline}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/90 p-3 rounded-full shadow-xl">
                    <MdZoomIn size={30} className="text-green-700" />
                  </div>
                </div>
                {images.length > 1 && (
                  <div className="absolute bottom-4 right-4 bg-black/80 text-white px-3 py-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                    <MdPhotoLibrary className="text-green-500" />{" "}
                    {images.length} Images
                  </div>
                )}
              </div>

              {/* Secondary Grid */}
              {images.length > 1 && (
                <div
                  className={`grid gap-4 ${images.length === 2 ? "grid-cols-1" : "grid-cols-2"}`}
                >
                  {images.slice(1).map((img, idx) => (
                    <div
                      key={idx}
                      className="relative overflow-hidden border border-gray-100 shadow-md group cursor-zoom-in"
                      onClick={() =>
                        setSelectedImg(`${API_BASE_URL}/uploads/${img}`)
                      }
                    >
                      <img
                        src={`${API_BASE_URL}/uploads/${img}`}
                        className="w-full h-[250px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                        alt={`Supporting asset ${idx + 1}`}
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <MdZoomIn
                          size={40}
                          className="text-white drop-shadow-lg"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <main className="max-w-4xl mx-auto px-5 sm:px-10">
          <div
            className="prose prose-sm sm:prose-base md:prose-xl lg:prose-2xl max-w-none prose-p:text-gray-800 prose-headings:font-black prose-blockquote:border-green-600 prose-blockquote:bg-gray-50"
            dangerouslySetInnerHTML={{ __html: article.content || "" }}
          />
        </main>
      </article>
    </div>
  );
};

export default NewsDetail;
