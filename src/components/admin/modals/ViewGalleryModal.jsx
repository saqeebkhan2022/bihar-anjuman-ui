import React from "react";
import { MdClose, MdCalendarToday, MdTag } from "react-icons/md";

const ViewGalleryModal = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  const API_BASE_URL =
    import.meta.env.VITE_BACKEND_URL?.replace("/api", "") ||
    "http://localhost:5000";

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/90 p-4">
      <div className="bg-white w-full max-w-5xl border-t-8 border-green-700">
        <div className="p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-3xl font-black uppercase tracking-tighter text-black">
                {data.title}
              </h2>
              <div className="flex gap-4 mt-3">
                <span className="flex items-center gap-1 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <MdTag className="text-green-600" /> {data.type}
                </span>
                <span className="flex items-center gap-1 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <MdCalendarToday className="text-green-600" />{" "}
                  {new Date(data.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="bg-gray-100 p-2 hover:bg-red-100 text-gray-400 hover:text-red-600"
            >
              <MdClose size={24} />
            </button>
          </div>

          <div className="aspect-video bg-black flex items-center justify-center border-4 border-gray-100">
            {data.type === "VIDEO" ? (
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${data.content.split("v=")[1]}`}
                title={data.title}
                frameBorder="0"
                allowFullScreen
              ></iframe>
            ) : (
              <img
                src={`${API_BASE_URL}/uploads/${data.content}`}
                className="max-w-full max-h-full object-contain"
                alt={data.title}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewGalleryModal;
