import React, { useState, useEffect } from "react";
import { MdClose, MdCheck, MdLink, MdOutlineLabel } from "react-icons/md";

const NotificationModal = ({ isOpen, onClose, initialData, onSave }) => {
  const [formData, setFormData] = useState({
    title: "",
    link: "", // New Link Field
    message: "",
    isTopNews: false,
    status: "Draft",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        link: initialData.link || "",
        message: initialData.message || initialData.content || "",
        isTopNews: initialData.isTopNews || false,
        status: initialData.status || "Draft",
      });
    } else {
      setFormData({
        title: "",
        link: "",
        message: "",
        isTopNews: false,
        status: "Draft",
      });
    }
  }, [initialData, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 font-sans">
      <div className="bg-white w-full max-w-7xl border border-gray-300 shadow-none flex flex-col h-[85vh]">
        {/* HEADER - GREEN THEME */}
        <div className="px-8 py-5 bg-green-700 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.4em] text-white">
              Notification Composer
            </h2>
            <p className="text-[10px] text-green-100 font-bold uppercase mt-1 tracking-widest">
              Standard Dispatch Protocol
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white border-2 border-white p-1"
          >
            <MdClose size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 overflow-hidden">
          {/* LEFT COLUMN: CONTROLS & STATUS (1/4 Space) */}
          <div className="w-1/4 p-10 bg-gray-50 border-r border-gray-200 flex flex-col">
            <div className="space-y-8">
              {/* STATUS SELECT */}
              <div className="space-y-3">
                <label className="text-[11px] font-black text-black uppercase tracking-widest">
                  Release Status
                </label>
                <select
                  className="w-full border-2 border-gray-300 text-xs font-black uppercase p-3 outline-none bg-white focus:border-green-700"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                >
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>

              {/* PRIORITY TOGGLE */}
              <div className="space-y-3">
                <label className="text-[11px] font-black text-black uppercase tracking-widest">
                  Priority Level
                </label>
                <div
                  onClick={() =>
                    setFormData({ ...formData, isTopNews: !formData.isTopNews })
                  }
                  className="flex items-center gap-4 p-4 border-2 border-gray-300 bg-white cursor-pointer select-none"
                >
                  <div
                    className={`w-6 h-6 border-2 flex items-center justify-center ${
                      formData.isTopNews
                        ? "bg-green-700 border-green-700"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    {formData.isTopNews && (
                      <MdCheck className="text-white" size={18} />
                    )}
                  </div>
                  <span className="text-[11px] font-black text-black uppercase tracking-widest">
                    Set as Top Notification
                  </span>
                </div>
              </div>

              <div className="pt-10 border-t border-gray-200">
                <p className="text-[10px] text-gray-400 font-bold uppercase leading-relaxed tracking-wider">
                  Important: Notifications marked as "Published" will be visible
                  to users immediately upon saving.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: CONTENT WRITING AREA (3/4 Space) */}
          <div className="w-3/4 p-10 flex flex-col bg-white overflow-y-auto">
            {/* SUBJECT / TITLE */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <MdOutlineLabel size={18} className="text-gray-400" />
                <label className="text-[11px] font-black text-black uppercase tracking-[0.2em]">
                  Headline / Title
                </label>
              </div>
              <input
                required
                className="w-full border-b-2 border-gray-200 pb-4 text-2xl font-black outline-none focus:border-green-700 placeholder:text-gray-200 uppercase"
                placeholder="ENTER NOTIFICATION SUBJECT..."
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </div>

            {/* URL / LINK FIELD */}
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-3">
                <MdLink size={18} className="text-gray-400" />
                <label className="text-[11px] font-black text-black uppercase tracking-[0.2em]">
                  Action Link (URL)
                </label>
              </div>
              <input
                className="w-full border-b-2 border-gray-200 pb-4 text-sm font-mono text-blue-600 outline-none focus:border-green-700 placeholder:text-gray-200"
                placeholder="https://example.com/more-info"
                value={formData.link}
                onChange={(e) =>
                  setFormData({ ...formData, link: e.target.value })
                }
              />
            </div>

            {/* MESSAGE BODY */}
            <div className="flex-1 flex flex-col min-h-[300px]">
              <label className="text-[11px] font-black text-black uppercase tracking-[0.2em] block mb-3">
                Message Body
              </label>
              <textarea
                required
                className="flex-1 w-full border-2 border-gray-200 p-8 text-lg font-medium outline-none resize-none leading-relaxed focus:border-green-700 font-serif bg-gray-50/30"
                placeholder="Write the full notification message here..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              />
            </div>

            {/* MODAL ACTIONS */}
            <div className="mt-8 flex justify-end gap-6 items-center">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-black uppercase text-gray-400 tracking-widest"
              >
                Cancel Dispatch
              </button>
              <button
                type="submit"
                className="bg-green-700 text-white px-16 py-5 text-xs font-black uppercase tracking-[0.4em] shadow-md"
              >
                {initialData ? "Update Notification" : "Deploy Notification"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NotificationModal;
