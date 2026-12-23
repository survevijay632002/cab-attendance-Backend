import axios from "axios";

const api = axios.create({
  baseURL: "/api", // vite proxy -> http://localhost:4000
});

// token asel tar pratyek request barobar pathav
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
