import axios from "axios";
import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const instance=axios.create({
    baseURL:import.meta.env.VITE_API_BASE_URL,
});

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    token: localStorage.getItem("token") || null,
    user: JSON.parse(localStorage.getItem("user")) || null,
    role: localStorage.getItem("role") || null,
  });

  const login = ({ token, user, role }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("role", role);
    setAuth({ token, user, role });
  };

  const logout = () => {
    localStorage.clear();
    setAuth({ token: null, user: null, role: null });
  };

  return (
    <AuthContext.Provider value={{ auth, setAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default instance;
export const useAuth = () => useContext(AuthContext);