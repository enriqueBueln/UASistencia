import axios, { type AxiosInstance } from "axios";

const api: AxiosInstance = axios.create({
  baseURL: "http://localhost:3000/uasistencia", // 👈 cambia según tu backend
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔐 Interceptor para incluir automáticamente el token JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
