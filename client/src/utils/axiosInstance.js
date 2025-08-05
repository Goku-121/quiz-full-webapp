// src/utils/axiosInstance.js
import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
});

axiosInstance.interceptors.request.use(
  (config) => {
    return config; // kono token attach korbena
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
