import React, { useState, useEffect } from "react";
import {
  MdClose,
  MdCloudUpload,
  MdLink,
  MdPlayCircleOutline,
  MdImage,
  MdDelete,
} from "react-icons/md";

const GalleryModal = ({ isOpen, onClose, initialData, onSave }) => {
  const [formData, setFormData] = useState({
    title: "",
    type: "IMAGE", // IMAGE or VIDEO
    ytLink: "",
    images: [], // Changed to Array
    status: "Active",
  });

  const API_BASE_URL =
    import.meta.env.VITE_BACKEND_URL?.replace("/api", "") ||
    "http://localhost:5000";

  useEffect(() => {
    if (initialData) {
      // Logic for editing existing data
      const isVideo = initialData.type === "VIDEO";
      setFormData({
        title: initialData.title || "",
        type: initialData.type || "IMAGE",
        ytLink: isVideo ? initialData.content : "",
        // If editing an existing image, we wrap it in an object format
        images:
          !isVideo && initialData.content
            ? [
                {
                  file: null,
                  preview: `${API_BASE_URL}/uploads/${initialData.content}`,
                  isExisting: true,
                },
              ]
            : [],
        status: initialData.status || "Active",
      });
    } else {
      setFormData({
        title: "",
        type: "IMAGE",
        ytLink: "",
        images: [],
        status: "Active",
      });
    }
  }, [initialData, isOpen]);

  const handleMultipleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    // Calculate how many more images can be added
    const availableSlots = 3 - formData.images.length;

    if (availableSlots <= 0) {
      alert("Maximum 3 images allowed.");
      return;
    }

    const newImages = files.slice(0, availableSlots).map((file) => ({
      file: file,
      preview: URL.createObjectURL(file),
      isExisting: false,
    }));

    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...newImages],
      type: "IMAGE",
    }));
  };

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.type === "IMAGE" && formData.images.length === 0) {
      alert("Please upload at least one image");
      return;
    }
    // We pass the refined data to onSave
    onSave({
      ...formData,
      // For createGallery service, we send the raw files array
      imageFiles: formData.images
        .map((img) => img.file)
        .filter((file) => file !== null),
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-7xl border border-gray-300 flex flex-col h-[85vh]">
        {/* TOP BAR */}
        <div className="px-8 py-5 bg-green-700 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.4em] text-white">
              Media Asset Management
            </h2>
            <p className="text-[10px] text-gray-100 font-bold uppercase mt-1 tracking-widest">
              Mode: {formData.type} | {formData.images.length}/3 Images Used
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
          {/* LEFT COLUMN */}
          <div className="w-1/3 p-10 bg-gray-50 border-r border-gray-200 space-y-8">
            <div className="space-y-3">
              <label className="text-[11px] font-black text-black uppercase tracking-widest">
                Asset Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: "IMAGE" })}
                  className={`py-4 border-2 font-black text-[10px] uppercase flex flex-col items-center gap-2 transition-all ${formData.type === "IMAGE" ? "border-green-700 bg-green-50 text-green-700" : "border-gray-300 bg-white text-gray-400"}`}
                >
                  <MdImage size={24} /> Image Mode
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: "VIDEO" })}
                  className={`py-4 border-2 font-black text-[10px] uppercase flex flex-col items-center gap-2 transition-all ${formData.type === "VIDEO" ? "border-red-600 bg-red-50 text-red-600" : "border-gray-300 bg-white text-gray-400"}`}
                >
                  <MdPlayCircleOutline size={24} /> Video Mode
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[11px] font-black text-black uppercase tracking-widest">
                Visibility
              </label>
              <select
                className="w-full border-2 border-gray-300 text-xs font-black uppercase p-4 outline-none bg-white focus:border-black"
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="w-2/3 p-10 flex flex-col bg-white">
            <div className="mb-8">
              <label className="text-[11px] font-black text-black uppercase tracking-[0.2em] block mb-3">
                Asset Title
              </label>
              <input
                required
                className="w-full border-b-2 border-gray-200 pb-4 text-2xl font-black outline-none focus:border-green-700 placeholder:text-gray-200 "
                placeholder="ENTER TITLE..."
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </div>

            <div className="flex-1 overflow-y-auto">
              {formData.type === "IMAGE" ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    {/* Image Previews */}
                    {formData.images.map((img, index) => (
                      <div
                        key={index}
                        className="aspect-square border-2 border-gray-200 relative bg-gray-50 group"
                      >
                        <img
                          src={img.preview}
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

                    {/* Upload Slot (Only shows if less than 3) */}
                    {formData.images.length < 3 && (
                      <label className="aspect-square border-4 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
                        <MdCloudUpload
                          size={40}
                          className="text-gray-300 mb-2"
                        />
                        <span className="text-[10px] font-black uppercase text-gray-400">
                          Add Image
                        </span>
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          className="hidden"
                          onChange={handleMultipleImageUpload}
                        />
                      </label>
                    )}
                  </div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">
                    {3 - formData.images.length} slots remaining
                  </p>
                </div>
              ) : (
                <div className="h-full border-2 border-gray-200 p-10 bg-gray-50">
                  <label className="text-[11px] font-black text-red-600 uppercase mb-4 flex items-center gap-2">
                    <MdLink size={18} /> YouTube URL
                  </label>
                  <input
                    required
                    className="w-full border-2 border-gray-300 p-5 text-lg font-bold outline-none focus:border-red-600"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={formData.ytLink}
                    onChange={(e) =>
                      setFormData({ ...formData, ytLink: e.target.value })
                    }
                  />
                </div>
              )}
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
                className="bg-green-700 text-white px-16 py-5 text-xs font-black uppercase tracking-[0.4em] hover:bg-green-700 transition-colors"
              >
                {initialData ? "Update Asset" : "Add to Gallery"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GalleryModal;
