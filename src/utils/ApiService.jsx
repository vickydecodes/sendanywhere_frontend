import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_FRONTEND_PORT,
});



api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);



api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);


const getRequest = async (url, params = {}) => {
  const response = await api.get(url, { params });
  return response.data;
};

const postRequest = async (url, data = {}) => {
  const response = await api.post(url, data);
  return response.data;
};

const putRequest = async (url, data = {}) => {
  const response = await api.put(url, data);
  return response.data;
};

const deleteRequest = async (url, params = {}) => {
  const response = await api.delete(url, { params });
  return response.data;
};

export { getRequest, postRequest, putRequest, deleteRequest };