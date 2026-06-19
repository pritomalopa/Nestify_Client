import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import LoadingSpinner from '../../../components/LoadingSpinner';
import Pagination from '../../../components/Pagination';

const roleColors = {
  tenant: 'bg-forest-100 text-forest-700',
  owner: 'bg-sand-100 text-sand-700',
  admin: 'bg-purple-100 text-purple-700',
};

const AllUsers = () => {
  const axiosSecure = useAxiosSecure();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await axiosSecure.get('/users', { params: { page, limit: 10, search } });
      setUsers(res.data.users);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      toast.error('Could not load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search]);

  const handleRoleChange = async (id, role) => {
    setUpdatingId(id);
    try {
      await axiosSecure.patch(`/users/role/${id}`, { role });
      setUsers((prev) => prev.map((u) => (u._id === id ? { ...u, role } : u)));
      toast.success('Role updated');
    } catch (error) {
      toast.error('Could not update role');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading && users.length === 0) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">All Users</h1>
        <input
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
          placeholder="Search by name or email..."
          className="input-field w-64"
        />
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-soft dark:bg-forest-900/40">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-forest-50 text-forest-600 dark:bg-forest-900/60 dark:text-sand-300">
            <tr>
              <th className="px-5 py-3">User</th>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Role</th>
              <th className="px-5 py-3">Change Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest-100 dark:divide-forest-800">
            {users.map((u) => (
              <tr key={u._id}>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img src={u.photo || 'https://i.pravatar.cc/100?img=3'} alt="" className="h-9 w-9 rounded-full object-cover" onError={(e) => { e.target.src = 'https://i.pravatar.cc/100?img=3'; }} />
                    <p className="font-medium text-forest-900 dark:text-sand-50">{u.name}</p>
                  </div>
                </td>
                <td className="px-5 py-4 text-forest-600 dark:text-sand-300">{u.email}</td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${roleColors[u.role]}`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <select
                    value={u.role}
                    disabled={updatingId === u._id}
                    onChange={(e) => handleRoleChange(u._id, e.target.value)}
                    className="rounded-lg border border-forest-200 bg-white px-2 py-1.5 text-xs dark:border-forest-700 dark:bg-forest-900"
                  >
                    <option value="tenant">Tenant</option>
                    <option value="owner">Owner</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p className="px-5 py-10 text-center text-sm text-forest-400">No users found.</p>}
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
};

export default AllUsers;
