import apiClient from "../api/apiClient";

const NewsService = {
  /**
   * GET ALL NEWS
   * Supports pagination, search, and status filtering
   */
  getAllNews: async (params = {}) => {
    try {
      const response = await apiClient.get("/news", { params });
      return response.data; // Expected: { success: true, data: [...], meta: {...} }
    } catch (error) {
      throw error.response?.data?.message || "Failed to fetch news";
    }
  },

  /**
   * GET NEWS BY ID
   */
  getNewsById: async (id) => {
    try {
      const response = await apiClient.get(`/news/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "News not found";
    }
  },

  /**
   * GET NEWS BY SLUG
   * Used for the frontend public article view
   */
  getNewsBySlug: async (slug) => {
    try {
      // FIX: Changed to backticks for template literal
      const response = await apiClient.get(`/news/slug/${slug}`);
      return response.data; // Returns { success: true, data: { article } }
    } catch (error) {
      throw error.response?.data?.message || "Article not found";
    }
  },

  /**
   * CREATE NEWS
   */
  createNews: async (newsData) => {
    try {
      const formData = new FormData();

      Object.keys(newsData).forEach((key) => {
        // Skip the old single 'image' key and the new 'images'/'imagePreviews' keys
        // We will handle the file appending separately
        if (key !== "image" && key !== "images" && key !== "imagePreviews") {
          formData.append(key, newsData[key]);
        }
      });

      // Handle multiple images from the 'images' array we created in the Modal
      if (newsData.images && newsData.images.length > 0) {
        newsData.images.forEach((file) => {
          // 'image' matches your backend's expected field name
          formData.append("image", file);
        });
      }

      const response = await apiClient.post("/news", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to create news";
    }
  },
  /**
   * UPDATE NEWS
   */
  updateNews: async (id, newsData) => {
    try {
      const formData = new FormData();

      Object.keys(newsData).forEach((key) => {
        if (key !== "image" && key !== "images" && key !== "imagePreviews") {
          formData.append(key, newsData[key]);
        }
      });

      if (newsData.images && newsData.images.length > 0) {
        newsData.images.forEach((file) => {
          formData.append("image", file);
        });
      }

      const response = await apiClient.put(`/news/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to update news";
    }
  },

  /**
   * DELETE NEWS
   */
  deleteNews: async (id) => {
    try {
      const response = await apiClient.delete(`/news/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to delete news";
    }
  },

  /**
   * DELETE ALL NEWS
   */
  deleteAllNews: async () => {
    try {
      const response = await apiClient.delete("/news");
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to clear news library";
    }
  },
};

export default NewsService;
