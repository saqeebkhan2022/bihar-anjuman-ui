import apiClient from "../api/apiClient";

const NewsletterService = {
  /**
   * SUBSCRIBE TO NEWSLETTER
   * @param {Object} data - { email: "user@example.com" }
   */
  subscribe: async (data) => {
    try {
      const response = await apiClient.post("/newsletter/subscribe", data);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Subscription failed";
    }
  },

  /**
   * GET ALL SUBSCRIBERS (Admin)
   */
  getAllSubscribers: async (params = {}) => {
    try {
      const response = await apiClient.get("/newsletter", { params });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to fetch subscribers";
    }
  },

  /**
   * UNSUBSCRIBE (Update status to UNSUBSCRIBED)
   */
  unsubscribe: async (email) => {
    try {
      const response = await apiClient.post("/newsletter/unsubscribe", {
        email,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Unsubscribe request failed";
    }
  },

  /**
   * DELETE SUBSCRIBER PERMANENTLY
   */
  deleteSubscriber: async (id) => {
    try {
      const response = await apiClient.delete(`/newsletter/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to remove subscriber";
    }
  },
};

export default NewsletterService;
