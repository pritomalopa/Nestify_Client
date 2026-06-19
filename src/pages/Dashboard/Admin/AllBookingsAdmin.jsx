import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import LoadingSpinner from '../../../components/LoadingSpinner';
import Pagination from '../../../components/Pagination';

const bookingColors = {
  Pending: 'bg-amber-100 text-amber-700',
  Approved: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
};

const AllBookingsAdmin = () => {
  const axiosSecure = useAxiosSecure();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axiosSecure.get('/bookings/admin/all', { params: { page, limit: 10 } });
        setBookings(res.data.bookings);
        setTotalPages(res.data.totalPages);
      } catch (error) {
        toast.error('Could not load bookings');
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [page, axiosSecure]);

  if (loading && bookings.length === 0) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">All Bookings</h1>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-soft dark:bg-forest-900/40">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-forest-50 text-forest-600 dark:bg-forest-900/60 dark:text-sand-300">
            <tr>
              <th className="px-5 py-3">Property</th>
              <th className="px-5 py-3">Tenant</th>
              <th className="px-5 py-3">Owner</th>
              <th className="px-5 py-3">Amount</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest-100 dark:divide-forest-800">
            {bookings.map((b) => (
              <tr key={b._id}>
                <td className="px-5 py-4 font-medium text-forest-900 dark:text-sand-50">{b.propertyTitle}</td>
                <td className="px-5 py-4 text-forest-600 dark:text-sand-300">{b.tenantName}</td>
                <td className="px-5 py-4 text-forest-600 dark:text-sand-300">{b.ownerName}</td>
                <td className="px-5 py-4 font-medium text-forest-900 dark:text-sand-100">${b.amount}</td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${bookingColors[b.bookingStatus]}`}>
                    {b.bookingStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {bookings.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-forest-400">No bookings found.</p>
        )}
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
};

export default AllBookingsAdmin;
