import React, { useState, useEffect } from "react";
import { MdClose, MdCheck, MdCloudUpload, MdDelete } from "react-icons/md";

const NewsModal = ({ isOpen, onClose, initialData, onSave }) => {
  const [formData, setFormData] = useState({
    headline: "",
    content: "",
    images: [], // New File objects
    imagePreviews: [], // URLs for display
    isTopNews: 0,
    status: "Draft",
  });

  const API_BASE_URL =
    import.meta.env.VITE_BACKEND_URL?.replace("/api", "") ||
    "http://localhost:5000";

  useEffect(() => {
    if (initialData && isOpen) {
      let existingImages = [];
      try {
        if (initialData.image) {
          // Parse JSON array from backend
          const parsed = JSON.parse(initialData.image);
          existingImages = Array.isArray(parsed) ? parsed : [initialData.image];
        }
      } catch (e) {
        // Fallback for old single string records
        existingImages = initialData.image ? [initialData.image] : [];
      }

      setFormData({
        headline: initialData.headline || "",
        content: initialData.content || "",
        images: [],
        imagePreviews: existingImages.map(
          (img) => `${API_BASE_URL}/uploads/${img}`,
        ),
        isTopNews: initialData.isTopNews || 0,
        status: initialData.status || "Draft",
      });
    } else if (isOpen) {
      setFormData({
        headline: "",
        content: "",
        images: [],
        imagePreviews: [],
        isTopNews: 0,
        status: "Draft",
      });
    }
  }, [initialData, isOpen]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const currentCount = formData.imagePreviews.length;

    // Limit to 3 total
    const allowedFiles = files.slice(0, 3 - currentCount);

    if (files.length > 3 - currentCount) {
      alert("Maximum 3 images allowed.");
    }

    const newPreviews = allowedFiles.map((file) => URL.createObjectURL(file));

    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...allowedFiles],
      imagePreviews: [...prev.imagePreviews, ...newPreviews],
    }));
  };

  const removeImage = (index) => {
    setFormData((prev) => {
      const newPreviews = [...prev.imagePreviews];
      const newFiles = [...prev.images];

      // We need to track which one we are removing
      // If it's a new file (Blob URL), revoke it to save memory
      if (newPreviews[index].startsWith("blob:")) {
        URL.revokeObjectURL(newPreviews[index]);
        // Find the index in the files array (this is a simplified approach)
        // For production, a more robust ID-based tracking is better
        newFiles.splice(index - (newPreviews.length - newFiles.length), 1);
      }

      newPreviews.splice(index, 1);

      return {
        ...prev,
        images: newFiles,
        imagePreviews: newPreviews,
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-7xl border border-gray-300 shadow-2xl flex flex-col h-[90vh]">
        <div className="px-8 py-5 bg-green-700 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.4em] text-white">
              News Content Management
            </h2>
            <p className="text-[10px] text-green-100 font-bold uppercase mt-1 tracking-widest">
              Asset Slots: {formData.imagePreviews.length} / 3 Used
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white border-2 border-white p-1 hover:bg-white hover:text-green-700 transition-colors"
          >
            <MdClose size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 overflow-hidden">
          <div className="w-1/3 p-8 bg-gray-50 border-r border-gray-200 flex flex-col overflow-y-auto">
            <label className="text-[11px] font-black text-black uppercase tracking-widest mb-4">
              Visual Assets
            </label>
            <div className="grid grid-cols-1 gap-4">
              {formData.imagePreviews.map((src, index) => (
                <div
                  key={index}
                  className="relative h-40 border-2 border-gray-300 bg-white p-1 group"
                >
                  <img
                    src={src}
                    className="w-full h-full object-cover"
                    alt="preview"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-red-600 text-white p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <MdDelete size={18} />
                  </button>
                </div>
              ))}
              {formData.imagePreviews.length < 3 && (
                <label className="h-40 border-2 border-dashed border-gray-300 bg-white flex flex-col items-center justify-center cursor-pointer hover:border-green-700 hover:bg-green-50 transition-all">
                  <MdCloudUpload size={32} className="text-gray-300 mb-2" />
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Add Media
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              )}
            </div>

            <div className="mt-8 space-y-6">
              <div className="space-y-3">
                <label className="text-[11px] font-black text-black uppercase tracking-widest">
                  Status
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
              <div
                className="flex items-center gap-4 p-4 border-2 border-gray-300 bg-white cursor-pointer"
                onClick={() =>
                  setFormData({
                    ...formData,
                    isTopNews: formData.isTopNews === 1 ? 0 : 1,
                  })
                }
              >
                <div
                  className={`w-6 h-6 border-2 flex items-center justify-center ${formData.isTopNews === 1 ? "bg-green-700 border-green-700" : "bg-white border-gray-300"}`}
                >
                  {formData.isTopNews === 1 && (
                    <MdCheck className="text-white" size={18} />
                  )}
                </div>
                <span className="text-[11px] font-black text-black uppercase tracking-widest select-none">
                  Top News Priority
                </span>
              </div>
            </div>
          </div>

          <div className="w-2/3 p-10 flex flex-col bg-white overflow-y-auto">
            <div className="mb-8">
              <label className="text-[11px] font-black text-black uppercase tracking-[0.2em] block mb-3">
                Headline
              </label>
              <input
                required
                className="w-full border-b-2 border-gray-200 pb-4 text-2xl font-black outline-none focus:border-green-700"
                placeholder="TITLE..."
                value={formData.headline}
                onChange={(e) =>
                  setFormData({ ...formData, headline: e.target.value })
                }
              />
            </div>
            <div className="flex-1 flex flex-col">
              <label className="text-[11px] font-black text-black uppercase tracking-[0.2em] block mb-3">
                Content
              </label>
              <textarea
                required
                className="flex-1 w-full border-2 border-gray-200 p-8 text-lg font-medium outline-none resize-none leading-relaxed focus:border-green-700"
                placeholder="News body..."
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
                className="bg-green-700 text-white px-16 py-5 text-xs font-black uppercase tracking-[0.4em] hover:bg-green-800 transition-all"
              >
                {initialData ? "Update Record" : "Save Record"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
export default NewsModal;
