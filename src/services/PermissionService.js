import apiClient from "../api/apiClient";

const PermissionService = {
  getAllPermissions: async () => {
    try {
      const response = await apiClient.get("/permissions");
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to fetch permissions";
    }
  },

  // Create an action type (e.g., "UPLOAD", "APPROVE")
  createPermission: async (name) => {
    try {
      const response = await apiClient.post("/permissions", { name });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to create permission";
    }
  },

  deletePermission: async (id) => {
    try {
      const response = await apiClient.delete(`/permissions/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to delete permission";
    }
  },
};

export default PermissionService;
