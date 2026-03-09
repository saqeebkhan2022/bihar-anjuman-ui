// import React, { useState, useEffect, useRef, useCallback } from "react";
// import { MdSearch, MdPlayCircleOutline, MdImage } from "react-icons/md";
// import GalleryService from "../../services/GalleryService";

// const GalleryPage = () => {
//   const [items, setItems] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const observer = useRef();

//   const API_BASE_URL =
//     import.meta.env.VITE_BACKEND_URL?.replace("/api", "") ||
//     "http://localhost:5000";

//   const fetchGallery = useCallback(
//     async (isNewSearch = false) => {
//       try {
//         setLoading(true);
//         const currentPage = isNewSearch ? 1 : page;
//         const response = await GalleryService.getAllGallery({
//           page: currentPage,
//           limit: 12, // Gallery items are usually smaller, so we show more
//           search: searchTerm,
//           status: "Active",
//         });

//         if (response?.data) {
//           setItems((prev) =>
//             isNewSearch ? response.data : [...prev, ...response.data],
//           );
//           setHasMore(response.data.length === 12);
//         }
//       } catch (error) {
//         console.error("Gallery Error:", error);
//       } finally {
//         setLoading(false);
//       }
//     },
//     [searchTerm, page],
//   );

//   useEffect(() => {
//     const delayDebounce = setTimeout(() => {
//       setPage(1);
//       fetchGallery(true);
//     }, 500);
//     return () => clearTimeout(delayDebounce);
//   }, [searchTerm, fetchGallery]);

//   useEffect(() => {
//     if (page > 1) fetchGallery();
//   }, [page, fetchGallery]);

//   const lastElementRef = useCallback(
//     (node) => {
//       if (loading) return;
//       if (observer.current) observer.current.disconnect();
//       observer.current = new IntersectionObserver((entries) => {
//         if (entries[0].isIntersecting && hasMore) {
//           setPage((prev) => prev + 1);
//         }
//       });
//       if (node) observer.current.observe(node);
//     },
//     [loading, hasMore],
//   );

//   // Helper to get YouTube Embed URL or Image URL
//   const getMediaSource = (item) => {
//     if (item.type === "VIDEO") {
//       // Basic YT URL to Embed conversion
//       const regExp =
//         /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
//       const match = item.content.match(regExp);
//       const videoId = match && match[2].length === 11 ? match[2] : null;
//       return `https://www.youtube.com/embed/${videoId}`;
//     }
//     return `${API_BASE_URL}/uploads/${item.content}`;
//   };

//   return (
//     <div className="min-h-screen bg-[#fcfcfc] pb-20">
//       {/* HEADER */}
//       <header className="bg-white pt-24 pb-12 px-5 border-b border-gray-100">
//         <div className="max-w-5xl mx-auto text-center">
//           <h1 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter mb-4">
//             Media <span className="text-green-600">Gallery</span>
//           </h1>
//           <p className="text-gray-500 font-medium uppercase tracking-widest text-[10px]">
//             Photos & Videos from Bihar Anjuman Events
//           </p>

//           <div className="relative max-w-xl mx-auto mt-10">
//             <MdSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl" />
//             <input
//               type="text"
//               placeholder="SEARCH MEDIA..."
//               className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 outline-none focus:bg-white focus:border-green-600 font-bold uppercase text-xs tracking-widest transition-all"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>
//       </header>

//       {/* GALLERY GRID */}
//       <main className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {items.map((item, index) => (
//           <div
//             key={item.id}
//             ref={items.length === index + 1 ? lastElementRef : null}
//             className="group bg-white border border-gray-200 overflow-hidden transition-all duration-300 hover:border-green-600"
//           >
//             <div className="aspect-video relative bg-black overflow-hidden">
//               {item.type === "VIDEO" ? (
//                 <iframe
//                   className="w-full h-full"
//                   src={getMediaSource(item)}
//                   title={item.title}
//                   frameBorder="0"
//                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   allowFullScreen
//                 ></iframe>
//               ) : (
//                 <img
//                   src={getMediaSource(item)}
//                   alt={item.title}
//                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
//                 />
//               )}

//               {/* Type Badge */}
//               <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 flex items-center gap-1 shadow-sm">
//                 {item.type === "VIDEO" ? (
//                   <MdPlayCircleOutline className="text-red-600" />
//                 ) : (
//                   <MdImage className="text-green-600" />
//                 )}
//                 <span className="text-[9px] font-black uppercase tracking-tighter">
//                   {item.type}
//                 </span>
//               </div>
//             </div>

//             <div className="p-4">
//               <h3 className="text-sm font-bold text-gray-800 uppercase line-clamp-1 group-hover:text-green-600 transition-colors">
//                 {item.title}
//               </h3>
//             </div>
//           </div>
//         ))}
//       </main>

//       {loading && (
//         <div className="flex justify-center py-20">
//           <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
//         </div>
//       )}

//       {!loading && items.length === 0 && (
//         <div className="text-center py-20">
//           <p className="text-gray-400 uppercase font-black tracking-widest text-sm">
//             No media found in the archive
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default GalleryPage;

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  MdSearch,
  MdPlayCircleOutline,
  MdImage,
  MdClose,
  MdFullscreen,
  MdRemoveRedEye,
} from "react-icons/md";
import GalleryService from "../../services/GalleryService";

const GalleryPage = () => {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const observer = useRef();

  const API_BASE_URL =
    import.meta.env.VITE_BACKEND_URL?.replace("/api", "") ||
    "http://localhost:5000";

  const fetchGallery = useCallback(
    async (isNewSearch = false) => {
      try {
        setLoading(true);
        const currentPage = isNewSearch ? 1 : page;
        const response = await GalleryService.getAllGallery({
          page: currentPage,
          limit: 9,
          search: searchTerm,
          status: "Active",
        });

        if (response?.data) {
          setItems((prev) =>
            isNewSearch ? response.data : [...prev, ...response.data],
          );
          setHasMore(response.data.length === 9);
        }
      } catch (error) {
        console.error("Gallery Error:", error);
      } finally {
        setLoading(false);
      }
    },
    [searchTerm, page],
  );

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setPage(1);
      fetchGallery(true);
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm, fetchGallery]);

  useEffect(() => {
    if (page > 1) fetchGallery();
  }, [page, fetchGallery]);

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

  const getMediaSource = (item) => {
    if (item.type === "VIDEO") {
      const regExp =
        /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
      const match = item.content.match(regExp);
      const videoId = match && match[2].length === 11 ? match[2] : null;
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return `${API_BASE_URL}/uploads/${item.content}`;
  };

  return (
    <div className="min-h-screen bg-[#fafafa] pb-24 font-sans antialiased text-slate-900">
      {/* FULLSCREEN LIGHTBOX */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[2000] bg-black/95 flex items-center justify-center p-6 md:p-12 transition-all animate-in fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
            <MdClose size={40} />
          </button>
          <img
            src={getMediaSource(selectedImage)}
            alt={selectedImage.title}
            className="max-w-full max-h-full object-contain rounded-sm shadow-2xl animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* HEADER - MINIMALIST & BOLD */}
      <header className="pt-32 pb-16 px-6 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-[2px] bg-green-600"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-green-600">
              Bihar Anjuman
            </span>
            <div className="w-12 h-[2px] bg-green-600"></div>
          </div>
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-12">
            Gallery<span className="text-slate-200">.</span>
          </h1>

          <div className="relative w-full max-w-3xl">
            <MdSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 text-3xl" />
            <input
              type="text"
              placeholder="SEARCH THE MEDIA ARCHIVE..."
              className="w-full pl-16 pr-8 py-7 bg-slate-50 border-none outline-none focus:bg-white focus:ring-1 focus:ring-slate-200 font-bold uppercase text-xs tracking-[0.2em] transition-all shadow-sm rounded-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* CINEMATIC 3-COLUMN GRID */}
      <main className="max-w-7xl mx-auto px-6 mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {items.map((item, index) => (
          <div
            key={item.id}
            ref={items.length === index + 1 ? lastElementRef : null}
            className="group cursor-pointer"
            onClick={() => item.type === "IMAGE" && setSelectedImage(item)}
          >
            {/* Image Wrap with 16:9 Aspect Ratio */}
            <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-200 shadow-sm border border-slate-100">
              {item.type === "VIDEO" ? (
                <iframe
                  className="w-full h-full pointer-events-none brightness-[0.9] group-hover:brightness-100 transition-all duration-500"
                  src={getMediaSource(item)}
                  title={item.title}
                  frameBorder="0"
                ></iframe>
              ) : (
                <img
                  src={getMediaSource(item)}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
                />
              )}

              {/* Overlay Label */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span
                  className={`px-3 py-1 text-[8px] font-black uppercase tracking-widest rounded-full ${item.type === "VIDEO" ? "bg-red-600" : "bg-slate-900"} text-white`}
                >
                  {item.type}
                </span>
              </div>

              {/* Hover Interaction Overlay */}
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xl scale-75 group-hover:scale-100 transition-transform duration-500">
                  {item.type === "VIDEO" ? (
                    <MdPlayCircleOutline size={28} className="text-slate-900" />
                  ) : (
                    <MdRemoveRedEye size={28} className="text-slate-900" />
                  )}
                </div>
              </div>
            </div>

            {/* Title / Meta */}
            <div className="mt-6 px-1">
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-800 line-clamp-1 group-hover:text-green-600 transition-colors">
                {item.title}
              </h3>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                  Event Archive
                </span>
                <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                  2026
                </span>
              </div>
            </div>
          </div>
        ))}
      </main>

      {/* LOADING STATE */}
      {loading && (
        <div className="mt-20 flex flex-col items-center animate-pulse">
          <div className="w-8 h-8 border-2 border-green-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
