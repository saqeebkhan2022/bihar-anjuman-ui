import React from "react";
import { MdClose, MdStars, MdCalendarToday } from "react-icons/md";

const ViewNewsModal = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 z-[600] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-3xl border border-gray-300 shadow-none overflow-hidden flex flex-col max-h-[90vh]">
        {/* HEADER: Matching your Create Modal */}
        <div className="px-6 py-4 bg-green-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em]">
              News Preview
            </h2>
            {data.isTopNews && (
              <span className="bg-white text-green-700 px-2 py-0.5 text-[9px] font-black uppercase flex items-center gap-1">
                <MdStars size={12} /> Top News
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-black transition-colors"
          >
            <MdClose size={20} />
          </button>
        </div>

        {/* CONTENT AREA */}
        <div className="overflow-y-auto p-8 space-y-8">
          {/* Headline */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-400">
              <MdCalendarToday size={14} />
              <span className="text-[10px] font-bold uppercase tracking-widest">
                {data.date}
              </span>
            </div>
            <h1 className="text-3xl font-black text-gray-900 leading-tight">
              {data.title}
            </h1>
          </div>

          {/* Banner */}
          {data.image && (
            <div className="border border-gray-200 p-1 bg-gray-50">
              <img
                src={data.image}
                className="w-full h-auto max-h-[350px] object-cover"
                alt="Banner"
              />
            </div>
          )}

          {/* Body Content */}
          <div className="space-y-4">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block border-b border-gray-100 pb-2">
              Content Description
            </label>
            {/* Using dangerouslySetInnerHTML if you use HTML, or simple text with whitespace-pre-wrap */}
            <div
              className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap font-medium"
              dangerouslySetInnerHTML={{ __html: data.content }}
            />
          </div>
        </div>

        {/* FOOTER */}
        <div className="p-6 border-t border-gray-100 flex justify-end bg-gray-50">
          <button
            onClick={onClose}
            className="bg-black text-white px-8 py-3 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-green-700 transition-all"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewNewsModal;
