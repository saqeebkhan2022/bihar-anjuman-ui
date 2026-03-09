import apiClient from "../api/apiClient";

const authService = {
  login: async (email, password) => {
    try {
      const response = await apiClient.post("/auth/login", {
        email,
        password,
      });

      // save token ONLY
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }

      return response.data;
    } catch (error) {
      throw (
        error.response?.data?.message ||
        "Login failed. Please check your credentials."
      );
    }
  },

  // Create User (Register)
  createUser: async (userData) => {
    try {
      const response = await apiClient.post("/auth/register", userData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to create user.";
    }
  },

  getMe: async () => {
    const response = await apiClient.get("/auth/me");
    localStorage.setItem("user", JSON.stringify(response.data));
    return response.data;
  },

  getOverview: async () => {
    const response = await apiClient.get("/auth/overview");
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getCurrentUser: () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },
};

export default authService;
