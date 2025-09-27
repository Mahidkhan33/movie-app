import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_TMDB_BASE;

const axiosClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use((config) => {
  config.params = {
    ...config.params,
    api_key: API_KEY,      
    language: "en-US",    
  };
  return config;
});

export default axiosClient;

export const fetcher = async (url, options = {}) => {
  try {
    const response = await axiosClient.get(url, options);
    return response.data;
  } catch (error) {
    console.error("API Error:", error.response?.data || error.message);
    throw error;
  }
};
