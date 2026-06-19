import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaEye, FaEdit, FaTrash } from 'react-icons/fa';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import LoadingSpinner from '../../../components/LoadingSpinner';
import Pagination from '../../../components/Pagination';

const statusColors = {
  Pending: 'bg-amber-100 text-amber-700',
  Approved: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
};

const MyProperties = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [feedbackModal, setFeedbackModal] = useState(null);

  const fetchProperties = async () => {
    try {
      const res = await axiosSecure.get(`/properties/owner/${user.email}`, { params: { page, limit: 8 } });
      setProperties(res.data.properties);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      toast.error('Could not load properties');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.email) fetchProperties();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email, page]);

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

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">My Properties</h1>
        <Link to="/dashboard/add-property" className="btn-primary">
          Add New Property
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-soft dark:bg-forest-900/40">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-forest-50 text-forest-600 dark:bg-forest-900/60 dark:text-sand-300">
            <tr>
              <th className="px-5 py-3">Property</th>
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
                <td className="px-5 py-4 text-forest-600 dark:text-sand-300">${p.rent}/{p.rentType}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[p.status]}`}>
                      {p.status}
                    </span>
                    {p.status === 'Rejected' && (
                      <button onClick={() => setFeedbackModal(p)} className="text-forest-500 hover:text-forest-700" title="View feedback">
                        <FaEye size={14} />
                      </button>
                    )}
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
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
          <p className="px-5 py-10 text-center text-sm text-forest-400">You haven't listed any property yet.</p>
        )}
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

      {feedbackModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setFeedbackModal(null)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-soft dark:bg-forest-900" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-lg font-semibold text-forest-900 dark:text-sand-50">Rejection Feedback</h3>
            <p className="mt-1 text-sm text-forest-500 dark:text-sand-400">{feedbackModal.title}</p>
            <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-300">
              {feedbackModal.rejectionFeedback || 'No specific feedback was provided.'}
            </p>
            <button onClick={() => setFeedbackModal(null)} className="btn-secondary mt-5 w-full">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyProperties;
