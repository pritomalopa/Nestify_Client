import axios from 'axios';

// Use this for endpoints that don't require a token (home page, all properties, etc.)
const axiosPublic = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export default axiosPublic;
