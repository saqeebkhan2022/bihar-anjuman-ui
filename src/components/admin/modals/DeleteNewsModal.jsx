import React from "react";
import { MdClose } from "react-icons/md";

const DeleteNewsModal = ({ isOpen, onClose, onConfirm, count = 1 }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[700] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-sm border border-gray-300 shadow-none overflow-hidden flex flex-col">
        {/* HEADER: Matching your ViewNewsModal style */}
        <div className="px-6 py-3 bg-green-700 text-white flex items-center justify-between">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em]">
            Confirm Action
          </h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-400 transition-colors"
          >
            <MdClose size={18} />
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-8">
          <p className="text-sm text-gray-700 font-medium leading-relaxed">
            Are you sure you want to permanently delete
            <span className="font-black text-black">
              {" "}
              {count > 1 ? `${count} selected records` : "this record"}
            </span>
            ? This action cannot be undone.
          </p>
        </div>

        {/* FOOTER: Matching your button style */}
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 hover:text-black transition-all"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="bg-red-600 text-white px-6 py-2 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-black transition-all"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteNewsModal;
