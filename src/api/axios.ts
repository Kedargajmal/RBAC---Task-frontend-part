import axios from "axios";
import Cookies from "js-cookie";

const api = axios.create({
  baseURL: "http://localhost:8081/api",
});

api.interceptors.request.use((config) => {  
  const token = Cookies.get("token");

  if (token) 
  {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove("token");
      Cookies.remove("role");

      window.location.href = "/";
    }

    return Promise.reject(error);
  }
);

export default api;