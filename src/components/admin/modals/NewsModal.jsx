import React, { useState, useEffect } from "react";
import { MdClose, MdCheck, MdCloudUpload } from "react-icons/md";

const NewsModal = ({ isOpen, onClose, initialData, onSave }) => {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    image: "",
    isTopNews: false,
    status: "Draft",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        content: initialData.content || "",
        image: initialData.image || "",
        isTopNews: initialData.isTopNews || false,
        status: initialData.status || "Draft",
      });
    } else {
      setFormData({
        title: "",
        content: "",
        image: "",
        isTopNews: false,
        status: "Draft",
      });
    }
  }, [initialData, isOpen]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () =>
        setFormData({ ...formData, image: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-7xl border border-gray-300 shadow-none flex flex-col h-[90vh]">
        {/* TOP BAR - GREEN THEME */}
        <div className="px-8 py-5 bg-green-700 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.4em] text-white">
              News Content Management
            </h2>
            <p className="text-[10px] text-green-100 font-bold uppercase mt-1 tracking-widest">
              Entry ID: {initialData?.id || "NEW_NEWS_RECORD"}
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
          {/* LEFT COLUMN: VISUALS */}
          <div className="w-1/3 p-10 bg-gray-50 border-r border-gray-200 flex flex-col">
            <label className="text-[11px] font-black text-black uppercase tracking-widest mb-4">
              News Asset Preview
            </label>
            <div className="flex-1 border-2 border-gray-300 bg-white flex flex-col items-center justify-center relative p-2">
              {formData.image ? (
                <div className="w-full h-full flex items-center justify-center">
                  <img
                    src={formData.image}
                    className="max-w-full max-h-full object-contain"
                    alt="News Asset"
                  />
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, image: "" })}
                    className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 text-[9px] font-black uppercase"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer flex flex-col items-center">
                  <MdCloudUpload size={48} className="text-gray-300 mb-3" />
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">
                    Upload News Media
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              )}
            </div>

            <div className="mt-10 space-y-6">
              <div className="space-y-3">
                <label className="text-[11px] font-black text-black uppercase tracking-widest">
                  News Status
                </label>
                <select
                  className="w-full border-2 border-gray-300 text-xs font-black uppercase p-3 outline-none bg-white focus:border-green-700"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>

              <div className="flex items-center gap-4 p-4 border-2 border-gray-300 bg-white">
                <div
                  onClick={() =>
                    setFormData({ ...formData, isTopNews: !formData.isTopNews })
                  }
                  className={`w-6 h-6 border-2 flex items-center justify-center cursor-pointer ${
                    formData.isTopNews
                      ? "bg-green-700 border-green-700"
                      : "bg-white border-gray-300"
                  }`}
                >
                  {formData.isTopNews && (
                    <MdCheck className="text-white" size={18} />
                  )}
                </div>
                <span className="text-[11px] font-black text-black uppercase tracking-widest cursor-pointer select-none">
                  Top News Priority
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: CONTENT WRITING AREA */}
          <div className="w-2/3 p-10 flex flex-col bg-white">
            <div className="mb-10">
              <label className="text-[11px] font-black text-black uppercase tracking-[0.2em] block mb-3">
                News Headline
              </label>
              <input
                required
                className="w-full border-b-2 border-gray-200 pb-4 text-2xl font-black outline-none focus:border-green-700 placeholder:text-gray-200"
                placeholder="ENTER NEWS TITLE..."
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </div>

            <div className="flex-1 flex flex-col">
              <label className="text-[11px] font-black text-black uppercase tracking-[0.2em] block mb-3">
                News Body Content
              </label>
              <textarea
                required
                className="flex-1 w-full border-2 border-gray-200 p-8 text-lg font-medium outline-none resize-none leading-relaxed focus:border-green-700"
                placeholder="Write news content here..."
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
              />
            </div>

            <div className="mt-8 flex justify-end gap-6 items-center">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-black uppercase text-gray-400 tracking-widest"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-green-700 text-white px-16 py-5 text-xs font-black uppercase tracking-[0.4em]"
              >
                {initialData ? "Update News" : "Save News"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewsModal;
