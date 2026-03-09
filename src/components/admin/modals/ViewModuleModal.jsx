import React from "react";
import { MdClose, MdApps, MdInfoOutline, MdLink, MdCode } from "react-icons/md";

const ViewModuleModal = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 font-sans">
      <div className="bg-white w-full max-w-xl border border-gray-300 flex flex-col shadow-2xl">
        {/* HEADER */}
        <div className="px-6 py-4 bg-gray-900 flex items-center justify-between">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-white flex items-center gap-3">
            <MdInfoOutline size={18} className="text-green-500" /> Module
            Specifications
          </h2>
          <button
            onClick={onClose}
            className="text-white border border-white/20 p-1 hover:bg-white hover:text-black"
          >
            <MdClose size={18} />
          </button>
        </div>

        <div className="p-10 space-y-8">
          {/* BIG TITLE */}
          <div className="flex items-center gap-5">
            <div className="bg-gray-100 p-4 text-gray-900">
              <MdApps size={32} />
            </div>
            <div>
              <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 block">
                System Module
              </label>
              <h3 className="text-3xl font-black uppercase tracking-tighter leading-none">
                {data.name}
              </h3>
            </div>
          </div>

          {/* SPEC GRID */}
          <div className="grid grid-cols-1 gap-4 border-t border-gray-100 pt-8">
            <div className="flex items-center justify-between p-3 bg-gray-50">
              <span className="text-[10px] font-black uppercase text-gray-400 flex items-center gap-2">
                <MdLink /> Route Path
              </span>
              <span className="text-xs font-mono font-bold text-blue-600">
                {data.path}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50">
              <span className="text-[10px] font-black uppercase text-gray-400 flex items-center gap-2">
                <MdCode /> Component
              </span>
              <span className="text-xs font-bold text-gray-800">
                {data.component_path}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50">
              <span className="text-[10px] font-black uppercase text-gray-400 flex items-center gap-2">
                <MdApps /> Icon Class
              </span>
              <span className="text-xs font-bold text-gray-800">
                {data.icon_name}
              </span>
            </div>
          </div>
        </div>

        <div className="px-10 py-6 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-white px-8 py-3 text-[10px] font-black uppercase tracking-[0.3em]"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewModuleModal;
