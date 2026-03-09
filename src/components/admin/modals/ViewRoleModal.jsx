import React from "react";
import {
  MdClose,
  MdSecurity,
  MdInfoOutline,
  MdCalendarToday,
} from "react-icons/md";

const ViewRoleModal = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 font-sans">
      <div className="bg-white w-full max-w-xl border border-gray-300 flex flex-col shadow-2xl animate-in fade-in zoom-in duration-200">
        {/* HEADER */}
        <div className="px-6 py-4 bg-gray-900 flex items-center justify-between">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-white flex items-center gap-3">
            <MdInfoOutline size={18} className="text-green-500" /> Role
            Information
          </h2>
          <button
            onClick={onClose}
            className="text-white border border-white/20 p-1 hover:bg-white hover:text-black transition-all"
          >
            <MdClose size={18} />
          </button>
        </div>

        {/* CONTENT BODY */}
        <div className="p-0 flex flex-col">
          <div className="p-10 space-y-10">
            {/* ROLE NAME DISPLAY */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                System Identity
              </label>
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 text-green-700">
                  <MdSecurity size={24} />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tighter text-gray-900">
                  {data.name}
                </h3>
              </div>
            </div>

            {/* METADATA GRID */}
            <div className="grid grid-cols-2 gap-6 border-t border-gray-100 pt-8">
              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 block mb-1">
                  Unique Identifier
                </label>
                <code className="text-[11px] font-mono text-gray-500 break-all bg-gray-50 p-1">
                  {data.id}
                </code>
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 block mb-1">
                  Registration Date
                </label>
                <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
                  <MdCalendarToday size={14} className="text-gray-400" />
                  {data.created_at
                    ? new Date(data.created_at).toLocaleDateString()
                    : "N/A"}
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="px-10 py-6 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">
              System Protected Asset
            </span>
            <button
              onClick={onClose}
              className="bg-black text-white px-8 py-3 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-gray-800 transition-all"
            >
              Close View
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewRoleModal;
