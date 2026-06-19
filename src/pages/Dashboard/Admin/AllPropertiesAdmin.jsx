import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaEdit, FaTrash } from 'react-icons/fa';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import LoadingSpinner from '../../../components/LoadingSpinner';
import Pagination from '../../../components/Pagination';

const statusColors = {
  Pending: 'bg-amber-100 text-amber-700',
  Approved: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
};

const AllPropertiesAdmin = () => {
  const axiosSecure = useAxiosSecure();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [rejectModal, setRejectModal] = useState(null);
  const [feedback, setFeedback] = useState('');

  const fetchProperties = async () => {
    try {
      const res = await axiosSecure.get('/properties/admin/all', {
        params: { page, limit: 10, status: statusFilter || undefined },
      });
      setProperties(res.data.properties);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      toast.error('Could not load properties');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, statusFilter]);

  const handleApprove = async (id) => {
    try {
      await axiosSecure.patch(`/properties/status/${id}`, { status: 'Approved' });
      setProperties((prev) => prev.map((p) => (p._id === id ? { ...p, status: 'Approved' } : p)));
      toast.success('Property approved');
    } catch (error) {
      toast.error('Could not approve property');
    }
  };

  const submitRejection = async () => {
    try {
      await axiosSecure.patch(`/properties/status/${rejectModal._id}`, {
        status: 'Rejected',
        rejectionFeedback: feedback,
      });
      setProperties((prev) =>
        prev.map((p) => (p._id === rejectModal._id ? { ...p, status: 'Rejected' } : p))
      );
      toast.success('Property rejected');
      setRejectModal(null);
      setFeedback('');
    } catch (error) {
      toast.error('Could not reject property');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this property permanently?')) return;
    try {
      await axiosSecure.delete(`/properties/${id}`);
      toast.success('Property deleted');
      fetchProperties();
    } catch (error) {
      toast.error('Could not delete property');
    }
  };

  if (loading && properties.length === 0) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">All Properties</h1>
        <select
          value={statusFilter}
          onChange={(e) => {
            setPage(1);
            setStatusFilter(e.target.value);
          }}
          className="input-field w-44"
        >
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-soft dark:bg-forest-900/40">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-forest-50 text-forest-600 dark:bg-forest-900/60 dark:text-sand-300">
            <tr>
              <th className="px-5 py-3">Property</th>
              <th className="px-5 py-3">Owner</th>
              <th className="px-5 py-3">Rent</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest-100 dark:divide-forest-800">
            {properties.map((p) => (
              <tr key={p._id}>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img src={p.images?.[0] || 'https://placehold.co/80x80/1d4f44/f3e1bd?text=N'} alt="" className="h-10 w-10 rounded-lg object-cover" onError={(e) => { e.target.src = 'https://placehold.co/80x80/1d4f44/f3e1bd?text=N'; }} />
                    <div>
                      <p className="font-medium text-forest-900 dark:text-sand-50">{p.title}</p>
                      <p className="text-xs text-forest-400">{p.location}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <p className="text-forest-900 dark:text-sand-100">{p.ownerName}</p>
                  <p className="text-xs text-forest-400">{p.ownerEmail}</p>
                </td>
                <td className="px-5 py-4 text-forest-600 dark:text-sand-300">${p.rent}/{p.rentType}</td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[p.status]}`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {p.status !== 'Approved' && (
                      <button
                        onClick={() => handleApprove(p._id)}
                        className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700 hover:bg-green-200"
                      >
                        Approve
                      </button>
                    )}
                    {p.status !== 'Rejected' && (
                      <button
                        onClick={() => setRejectModal(p)}
                        className="rounded-full bg-red-100 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-200"
                      >
                        Reject
                      </button>
                    )}
                    <Link to={`/dashboard/update-property/${p._id}`} className="text-forest-500 hover:text-forest-700" title="Edit">
                      <FaEdit size={14} />
                    </Link>
                    <button onClick={() => handleDelete(p._id)} className="text-red-500 hover:text-red-600" title="Delete">
                      <FaTrash size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {properties.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-forest-400">No properties found.</p>
        )}
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

      {rejectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setRejectModal(null)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-soft dark:bg-forest-900" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-lg font-semibold text-forest-900 dark:text-sand-50">Reject Property</h3>
            <p className="mt-1 text-sm text-forest-500 dark:text-sand-400">{rejectModal.title}</p>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={4}
              placeholder="Explain why this listing is being rejected..."
              className="input-field mt-4"
            />
            <div className="mt-5 flex gap-3">
              <button onClick={() => setRejectModal(null)} className="btn-secondary flex-1">
                Cancel
              </button>
              <button onClick={submitRejection} className="btn-primary flex-1">
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllPropertiesAdmin;
