import React from "react";
import { MdClose, MdPerson, MdEmail, MdSecurity } from "react-icons/md";

const ViewAuthModal = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-3xl border border-gray-300">
        {/* HEADER */}
        <div className="px-8 py-5 bg-indigo-700 flex justify-between items-center">
          <h2 className="text-sm font-black uppercase tracking-[0.4em] text-white">
            User Overview
          </h2>

          <button
            onClick={onClose}
            className="text-white border-2 border-white p-1"
          >
            <MdClose size={24} />
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-10 space-y-8">
          <div className="flex items-center gap-4">
            <MdPerson size={28} />
            <div>
              <p className="text-xs uppercase font-black text-gray-400">Name</p>
              <p className="text-xl font-black">{data.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <MdEmail size={28} />
            <div>
              <p className="text-xs uppercase font-black text-gray-400">
                Email
              </p>
              <p className="font-bold">{data.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <MdSecurity size={28} />
            <div>
              <p className="text-xs uppercase font-black text-gray-400">Role</p>
              <p className="font-bold">{data.role}</p>
            </div>
          </div>

          <div>
            <p className="text-xs uppercase font-black text-gray-400">Status</p>
            <span
              className={`px-4 py-2 text-xs font-black border-2 ${
                data.active
                  ? "border-green-600 text-green-700 bg-green-50"
                  : "border-red-600 text-red-700 bg-red-50"
              }`}
            >
              {data.active ? "ACTIVE" : "INACTIVE"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewAuthModal;
