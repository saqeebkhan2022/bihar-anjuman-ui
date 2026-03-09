import React, { useState, useEffect } from "react";
import { MdClose, MdSecurity, MdBadge } from "react-icons/md";

const RoleModal = ({ isOpen, onClose, initialData, onSave }) => {
  const [formData, setFormData] = useState({
    name: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        name: initialData.name || "",
      });
    } else {
      setFormData({ name: "" });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 font-sans">
      {/* Smaller Max Width for Roles */}
      <div className="bg-white w-full max-w-2xl border border-gray-300 flex flex-col shadow-2xl">
        {/* HEADER - Consistent with Events */}
        <div className="px-6 py-4 bg-green-700 flex items-center justify-between">
          <h2 className="text-xs font-black uppercase tracking-[0.4em] text-white flex items-center gap-3">
            <MdSecurity size={18} /> Role Identity Configuration
          </h2>
          <button
            onClick={onClose}
            className="text-white border-2 border-white p-0.5 hover:bg-white hover:text-green-700 transition-colors"
          >
            <MdClose size={20} />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(formData);
          }}
          className="flex flex-col"
        >
          <div className="p-10 bg-white">
            <div className="space-y-8">
              {/* ROLE NAME INPUT */}
              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-4">
                  Define System Role
                </label>
                <div className="relative">
                  <MdBadge
                    className="absolute left-0 top-1 text-gray-300"
                    size={24}
                  />
                  <input
                    required
                    autoFocus
                    className="w-full border-b-2 border-gray-200 pl-10 pb-3 text-xl font-black outline-none focus:border-green-700 uppercase tracking-tighter placeholder:text-gray-200"
                    placeholder="e.g. SUPER_ADMIN, EDITOR..."
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <p className="mt-4 text-[10px] text-gray-400 italic font-medium">
                  Note: Use uppercase and underscores for system consistency.
                </p>
              </div>
            </div>
          </div>

          {/* FOOTER ACTIONS */}
          <div className="px-10 py-8 bg-gray-50 border-t border-gray-100 flex justify-end gap-6 items-center">
            <button
              type="button"
              onClick={onClose}
              className="text-[10px] font-black uppercase text-gray-400 tracking-widest hover:text-gray-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-green-700 text-white px-10 py-4 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-green-800 shadow-lg active:scale-95 transition-all"
            >
              Save Role
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RoleModal;
