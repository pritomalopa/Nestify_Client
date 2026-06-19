import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosSecure from '../api/axiosSecure';
import useAuth from './useAuth';

// Adds a response interceptor that logs the user out and sends them to /login
// only on a genuine 401/403 from the API (not on initial page load / token-not-ready-yet).
const useAxiosSecure = () => {
  const navigate = useNavigate();
  const { logoutUser } = useAuth();

  useEffect(() => {
    const interceptor = axiosSecure.interceptors.response.use(
      (response) => response,
      async (error) => {
        const status = error.response?.status;
        if (status === 401 || status === 403) {
          await logoutUser();
          navigate('/login');
        }
        return Promise.reject(error);
      }
    );

    return () => axiosSecure.interceptors.response.eject(interceptor);
  }, [logoutUser, navigate]);

  return axiosSecure;
};

export default useAxiosSecure;
