import { Navigate } from 'react-router-dom';
import useRole from '../../hooks/useRole';
import LoadingSpinner from '../../components/LoadingSpinner';

const DashboardHome = () => {
  const { isOwner, isAdmin, roleLoading } = useRole();

  if (roleLoading) return <LoadingSpinner />;

  if (isAdmin) return <Navigate to="/dashboard/all-users" replace />;
  if (isOwner) return <Navigate to="/dashboard/owner-home" replace />;
  return <Navigate to="/dashboard/my-bookings" replace />;
};

export default DashboardHome;
