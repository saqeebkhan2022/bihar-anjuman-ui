import React, { createContext, useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCredentials, logout } from "../redux/slices/authSlice";
import AuthService from "../services/AuthService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [loading, setLoading] = useState(true);

  // 🔥 hydrate user on app start
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = localStorage.getItem("token");

        if (token) {
          const me = await AuthService.getMe();
          dispatch(setCredentials({ user: me, token }));
        }
      } catch (err) {
        AuthService.logout();
        dispatch(logout());
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, [dispatch]);

  const handleLogin = async (email, password) => {
    const data = await AuthService.login(email, password);
    const me = await AuthService.getMe();

    dispatch(setCredentials({ user: me, token: data.token }));

    return data;
  };

  const handleLogout = () => {
    AuthService.logout();
    dispatch(logout());
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, loading, handleLogin, handleLogout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
