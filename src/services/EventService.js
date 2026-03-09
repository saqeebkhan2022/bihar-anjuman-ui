import apiClient from "../api/apiClient";

const EventService = {
  /**
   * GET ALL EVENTS
   */
  getAllEvents: async (params = {}) => {
    try {
      const response = await apiClient.get("/events", { params });
      return response.data; // Expected: { success: true, data: [...], meta: {...} }
    } catch (error) {
      throw error.response?.data?.message || "Failed to fetch events";
    }
  },

  /**
   * GET EVENT BY ID
   */
  getEventById: async (id) => {
    try {
      const response = await apiClient.get(`/events/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Event not found";
    }
  },

  /**
   * GET EVENT BY SLUG
   */
  getEventBySlug: async (slug) => {
    try {
      const response = await apiClient.get(`/events/slug/${slug}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Event not found";
    }
  },

  /**
   * CREATE EVENT
   * Sent as JSON (No images required for now)
   */
  createEvent: async (eventData) => {
    try {
      const response = await apiClient.post("/events", eventData);
      return response.data;
    } catch (error) {
      // This will catch the "4 featured events" limit error from backend
      throw error.response?.data?.message || "Failed to create event";
    }
  },

  /**
   * UPDATE EVENT
   */
  updateEvent: async (id, eventData) => {
    try {
      const response = await apiClient.put(`/events/${id}`, eventData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to update event";
    }
  },

  /**
   * DELETE EVENT
   */
  deleteEvent: async (id) => {
    try {
      const response = await apiClient.delete(`/events/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to delete event";
    }
  },

  /**
   * DELETE ALL EVENTS
   */
  deleteAllEvents: async () => {
    try {
      const response = await apiClient.delete("/events");
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to clear events library";
    }
  },
};

export default EventService;
