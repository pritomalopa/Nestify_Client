import useAuth from './useAuth';

// Convenience hook exposing the current user's role plus simple booleans.
const useRole = () => {
  const { role, loading } = useAuth();

  return {
    role,
    roleLoading: loading,
    isTenant: role === 'tenant',
    isOwner: role === 'owner',
    isAdmin: role === 'admin',
  };
};

export default useRole;
