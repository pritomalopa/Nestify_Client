import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useRole from '../hooks/useRole';
import LoadingSpinner from '../components/LoadingSpinner';

// Wrap with PrivateRoute first; this only adds the role check on top.
const RoleRoute = ({ children, allowedRoles }) => {
  const { loading: authLoading } = useAuth();
  const { role, roleLoading } = useRole();

  if (authLoading || roleLoading) return <LoadingSpinner />;

  if (!allowedRoles.includes(role)) return <Navigate to="/dashboard" replace />;

  return children;
};

export default RoleRoute;
