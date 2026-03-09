import React, { useState, useEffect } from "react";
import {
  MdClose,
  MdApps,
  MdLink,
  MdExtension,
  MdInsertEmoticon,
} from "react-icons/md";

const ModuleModal = ({ isOpen, onClose, initialData, onSave }) => {
  const [formData, setFormData] = useState({
    name: "",
    path: "",
    icon_name: "",
    component_path: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        path: initialData.path || "",
        icon_name: initialData.icon_name || "",
        component_path: initialData.component_path || "",
      });
    } else {
      setFormData({ name: "", path: "", icon_name: "", component_path: "" });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 font-sans">
      <div className="bg-white w-full max-w-2xl border border-gray-300 flex flex-col shadow-2xl">
        {/* HEADER */}
        <div className="px-6 py-4 bg-green-700 flex items-center justify-between">
          <h2 className="text-xs font-black uppercase tracking-[0.4em] text-white flex items-center gap-3">
            <MdApps size={18} /> Module Configuration
          </h2>
          <button
            onClick={onClose}
            className="text-white border-2 border-white p-0.5 hover:bg-white hover:text-green-700"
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
          <div className="p-8 space-y-6">
            {/* MODULE NAME */}
            <div>
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-2">
                Module Identity
              </label>
              <input
                required
                className="w-full border-b-2 border-gray-200 pb-2 text-lg font-black outline-none focus:border-green-700 uppercase"
                placeholder="e.g. GALLERY, USER_MANAGEMENT"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* PATH */}
              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-2 flex items-center gap-2">
                  <MdLink /> Route Path
                </label>
                <input
                  required
                  className="w-full border-2 border-gray-100 p-3 text-xs font-bold outline-none focus:border-green-700 bg-gray-50"
                  placeholder="/admin/gallery"
                  value={formData.path}
                  onChange={(e) =>
                    setFormData({ ...formData, path: e.target.value })
                  }
                />
              </div>

              {/* COMPONENT NAME */}
              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-2 flex items-center gap-2">
                  <MdExtension /> Component
                </label>
                <input
                  required
                  className="w-full border-2 border-gray-100 p-3 text-xs font-bold outline-none focus:border-green-700 bg-gray-50"
                  placeholder="ManageGallery"
                  value={formData.component_path}
                  onChange={(e) =>
                    setFormData({ ...formData, component_path: e.target.value })
                  }
                />
              </div>
            </div>

            {/* ICON NAME */}
            <div>
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-2 flex items-center gap-2">
                <MdInsertEmoticon /> Icon Identifier (React Icons)
              </label>
              <input
                required
                className="w-full border-2 border-gray-100 p-3 text-xs font-bold outline-none focus:border-green-700 bg-gray-50"
                placeholder="MdPhotoLibrary"
                value={formData.icon_name}
                onChange={(e) =>
                  setFormData({ ...formData, icon_name: e.target.value })
                }
              />
            </div>
          </div>

          <div className="px-8 py-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="text-[10px] font-black uppercase text-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-green-700 text-white px-10 py-4 text-[10px] font-black uppercase tracking-[0.3em]"
            >
              Save Module
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModuleModal;
