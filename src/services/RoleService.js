import apiClient from "../api/apiClient";

const RoleService = {
  // Get all roles
  getAllRoles: async () => {
    try {
      const response = await apiClient.get("/roles");
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to fetch roles";
    }
  },

  // Create a new role (e.g., MANAGER, EDITOR)
  createRole: async (name) => {
    try {
      const response = await apiClient.post("/roles", { name });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to create role";
    }
  },

  // The "Glue": Assign permissions for specific modules to a role
  // Expects permissions array: [{ moduleId, permissionId }, ...]
  assignPermissions: async (roleId, permissions) => {
    try {
      const response = await apiClient.post(`/roles/${roleId}/permissions`, {
        permissions,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to assign permissions";
    }
  },

  deleteRole: async (id) => {
    try {
      const response = await apiClient.delete(`/roles/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to delete role";
    }
  },
};

export default RoleService;
