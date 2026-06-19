import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import LoadingSpinner from '../components/LoadingSpinner';

// Crucial: while `loading` is true (e.g. right after a page reload, before Firebase
// has restored the session) we show a spinner instead of redirecting. This is what
// prevents the classic "logged-in user gets bounced to /login on reload" bug.
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingSpinner />;

  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  return children;
};

export default PrivateRoute;
