import apiClient from "../api/apiClient";

const GalleryService = {
  /**
   * GET ALL GALLERY ITEMS
   * Supports pagination, search, status, and type (IMAGE/VIDEO)
   */
  getAllGallery: async (params = {}) => {
    try {
      const response = await apiClient.get("/gallery", { params });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to fetch gallery items";
    }
  },

  /**
   * GET GALLERY ITEM BY ID
   */
  getGalleryById: async (id) => {
    try {
      const response = await apiClient.get(`/gallery/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Item not found";
    }
  },

  /**
   * CREATE GALLERY ITEM(S)
   * Supports mixed content (Images + YT Links)
   * @param {Object} data - { title, ytLinks: [] }
   * @param {Array} files - Array of image files
   */
  /**
   * CREATE GALLERY ITEM(S)
   */
  createGallery: async (data, files = []) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title || "");
      formData.append("status", data.status || "Active");

      // ADD THIS LINE: Pass the type (IMAGE or VIDEO)
      formData.append("type", data.type);

      if (data.ytLinks && data.ytLinks.length > 0) {
        data.ytLinks.forEach((link) => formData.append("ytLinks", link));
      }

      if (files && files.length > 0) {
        files.forEach((file) => formData.append("images", file));
      }

      const response = await apiClient.post("/gallery", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to create gallery items";
    }
  },

  /**
   * UPDATE SINGLE GALLERY ITEM
   */
  updateGallery: async (id, data, file = null) => {
    try {
      const formData = new FormData();
      if (data.title) formData.append("title", data.title);
      if (data.status) formData.append("status", data.status);

      // ADD THIS LINE: Pass the type (IMAGE or VIDEO)
      if (data.type) formData.append("type", data.type);

      if (data.ytLink) formData.append("ytLink", data.ytLink);
      if (file) formData.append("image", file);

      const response = await apiClient.put(`/gallery/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to update item";
    }
  },

  /**
   * DELETE SINGLE GALLERY ITEM
   */
  deleteGalleryById: async (id) => {
    try {
      const response = await apiClient.delete(`/gallery/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to delete item";
    }
  },

  /**
   * CLEAR ALL GALLERY ITEMS (Super Admin)
   */
  deleteAllGallery: async () => {
    try {
      const response = await apiClient.delete("/gallery");
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to clear gallery";
    }
  },
};

export default GalleryService;
