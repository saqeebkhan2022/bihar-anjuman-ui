import React from "react";
import {
  MdClose,
  MdFingerprint,
  MdInfoOutline,
  MdHistory,
} from "react-icons/md";

const ViewPermissionModal = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 font-sans">
      <div className="bg-white w-full max-w-lg border border-gray-300 flex flex-col shadow-2xl">
        {/* HEADER */}
        <div className="px-6 py-4 bg-gray-900 flex items-center justify-between">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-white flex items-center gap-3">
            <MdInfoOutline size={18} className="text-green-500" /> Permission
            Scope
          </h2>
          <button
            onClick={onClose}
            className="text-white border border-white/20 p-1 hover:bg-white hover:text-black transition-all"
          >
            <MdClose size={18} />
          </button>
        </div>

        <div className="p-10">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-20 h-20 bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-900 rounded-full shadow-inner">
              <MdFingerprint size={40} />
            </div>

            <div>
              <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 block mb-2">
                Authority Key
              </label>
              <h3 className="text-3xl font-black uppercase tracking-[0.1em] text-gray-900">
                {data.name}
              </h3>
            </div>

            <div className="w-full grid grid-cols-1 gap-3 pt-6 border-t border-gray-100 mt-4">
              <div className="flex justify-between items-center px-4 py-3 bg-gray-50 rounded">
                <span className="text-[9px] font-black uppercase text-gray-400 flex items-center gap-2">
                  <MdHistory size={14} /> ID Ref
                </span>
                <span className="text-[10px] font-mono font-bold text-gray-600 break-all pl-4">
                  {data.id}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="px-10 py-6 bg-gray-100 flex justify-center">
          <button
            onClick={onClose}
            className="bg-black text-white w-full py-4 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-gray-800 transition-all"
          >
            Close Authority View
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewPermissionModal;
