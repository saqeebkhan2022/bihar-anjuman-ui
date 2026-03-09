import apiClient from "../api/apiClient";

const ModuleService = {
  getAllModules: async () => {
    try {
      const response = await apiClient.get("/modules");
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to fetch modules";
    }
  },

  // Create a module (e.g., Gallery, News, Events)
  createModule: async (moduleData) => {
    try {
      // moduleData: { name, path, icon_name, component_path }
      const response = await apiClient.post("/modules", moduleData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to create module";
    }
  },

  updateModule: async (id, moduleData) => {
    try {
      const response = await apiClient.put(`/modules/${id}`, moduleData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to update module";
    }
  },

  deleteModule: async (id) => {
    try {
      const response = await apiClient.delete(`/modules/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to delete module";
    }
  },
};

export default ModuleService;
