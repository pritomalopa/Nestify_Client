import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import LoadingSpinner from '../../../components/LoadingSpinner';

const statusColors = {
  Pending: 'bg-amber-100 text-amber-700',
  Approved: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
};

const BookingRequests = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchBookings = async () => {
    try {
      const res = await axiosSecure.get(`/bookings/owner/${user.email}`);
      setBookings(res.data);
    } catch (error) {
      toast.error('Could not load booking requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.email) fetchBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email]);

  const handleStatusChange = async (id, bookingStatus) => {
    setUpdatingId(id);
    try {
      await axiosSecure.patch(`/bookings/status/${id}`, { bookingStatus });
      setBookings((prev) => prev.map((b) => (b._id === id ? { ...b, bookingStatus } : b)));
      toast.success(`Booking ${bookingStatus.toLowerCase()}`);
    } catch (error) {
      toast.error('Could not update booking');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">Booking Requests</h1>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-soft dark:bg-forest-900/40">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-forest-50 text-forest-600 dark:bg-forest-900/60 dark:text-sand-300">
            <tr>
              <th className="px-5 py-3">Tenant Info</th>
              <th className="px-5 py-3">Property Info</th>
              <th className="px-5 py-3">Amount</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest-100 dark:divide-forest-800">
            {bookings.map((b) => (
              <tr key={b._id}>
                <td className="px-5 py-4">
                  <p className="font-medium text-forest-900 dark:text-sand-50">{b.tenantName}</p>
                  <p className="text-xs text-forest-400">{b.tenantEmail}</p>
                  <p className="text-xs text-forest-400">{b.contactNumber}</p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-medium text-forest-900 dark:text-sand-50">{b.propertyTitle}</p>
                  <p className="text-xs text-forest-400">Move-in: {b.moveInDate}</p>
                </td>
                <td className="px-5 py-4 font-medium text-forest-900 dark:text-sand-100">${b.amount}</td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[b.bookingStatus]}`}>
                    {b.bookingStatus}
                  </span>
                </td>
                <td className="px-5 py-4">
                  {b.bookingStatus === 'Pending' ? (
                    <div className="flex gap-2">
                      <button
                        disabled={updatingId === b._id}
                        onClick={() => handleStatusChange(b._id, 'Approved')}
                        className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700 hover:bg-green-200"
                      >
                        Approve
                      </button>
                      <button
                        disabled={updatingId === b._id}
                        onClick={() => handleStatusChange(b._id, 'Rejected')}
                        className="rounded-full bg-red-100 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-200"
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-forest-400">No action needed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {bookings.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-forest-400">No booking requests yet.</p>
        )}
      </div>
    </div>
  );
};

export default BookingRequests;
