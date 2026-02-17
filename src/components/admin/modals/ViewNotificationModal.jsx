import React from "react";
import {
  MdClose,
  MdLink,
  MdNotificationsActive,
  MdStars,
} from "react-icons/md";

const ViewNotificationModal = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 font-sans">
      <div className="bg-white w-full max-w-7xl border border-gray-300 shadow-none flex flex-col h-[85vh]">
        {/* HEADER - GREEN THEME */}
        <div className="px-8 py-5 bg-green-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 text-white">
              <MdNotificationsActive size={20} />
            </div>
            <div>
              <h2 className="text-sm font-black uppercase tracking-[0.4em] text-white">
                Notification Review
              </h2>
              <p className="text-[10px] text-green-100 font-bold uppercase mt-1 tracking-widest">
                Verification Mode
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white border-2 border-white p-1 hover:bg-white hover:text-green-700 transition-colors"
          >
            <MdClose size={24} />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* LEFT COLUMN: METADATA & PREVIEW (1/4 Space) */}
          <div className="w-1/4 p-10 bg-gray-50 border-r border-gray-200 flex flex-col">
            <div className="space-y-8">
              {/* SYSTEM STATUS BADGE */}
              <div className="space-y-2">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Current Status
                  </label>
                  <div className="mt-2 inline-block px-8 py-2 border-2 ...">
                    {data.status}
                  </div>
                </div>
              </div>

              {/* DATE INFO */}
              <div className="space-y-2 pt-6 border-t border-gray-200">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  Creation Date
                </label>
                <p className="text-sm font-bold text-black uppercase">
                  {data.date || "Not set"}
                </p>
              </div>

              <div className="flex-1"></div>
            </div>
          </div>

          {/* RIGHT COLUMN: FULL VIEW (3/4 Space) */}
          <div className="w-3/4 p-12 flex flex-col bg-white overflow-y-auto">
            {/* SUBJECT */}
            <div className="mb-8 pb-8 border-b-2 border-gray-100">
              <label className="text-[11px] font-black text-green-700 uppercase tracking-[0.2em] block mb-4">
                Headline
              </label>
              <h1 className="text-4xl font-black text-black uppercase leading-tight tracking-tight">
                {data.title || "No Headline Provided"}
              </h1>
            </div>

            {/* LINK BOX */}
            {data.link && (
              <div className="mb-10 p-4 bg-gray-50 border-l-4 border-green-700 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <MdLink size={24} className="text-green-700" />
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">
                      Target Action URL
                    </p>
                    <p className="text-sm font-mono text-blue-600 font-bold">
                      {data.link}
                    </p>
                  </div>
                </div>
                <a
                  href={data.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-black text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all"
                >
                  Test Link
                </a>
              </div>
            )}

            {/* FULL MESSAGE */}
            <div className="flex-1">
              <label className="text-[11px] font-black text-green-700 uppercase tracking-[0.2em] block mb-4">
                Notification Body
              </label>
              <div className="text-xl font-medium text-gray-800 leading-relaxed font-serif bg-white whitespace-pre-wrap">
                {data.message || "No content provided for this notification."}
              </div>
            </div>

            {/* CLOSE ACTION */}
            <div className="mt-12 pt-8 border-t border-gray-100 flex justify-end">
              <button
                onClick={onClose}
                className="bg-black text-white px-12 py-4 text-xs font-black uppercase tracking-[0.4em]"
              >
                Close Record
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewNotificationModal;
