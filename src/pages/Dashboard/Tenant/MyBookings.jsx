import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import LoadingSpinner from '../../../components/LoadingSpinner';

const statusBadge = (status, map) => {
  const colors = map[status] || 'bg-forest-100 text-forest-700';
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${colors}`}>{status}</span>;
};

const bookingColors = {
  Pending: 'bg-amber-100 text-amber-700',
  Approved: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
};

const paymentColors = {
  paid: 'bg-green-100 text-green-700',
  unpaid: 'bg-red-100 text-red-700',
};

const MyBookings = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axiosSecure.get(`/bookings/tenant/${user.email}`);
        setBookings(res.data);
      } catch (error) {
        toast.error('Could not load bookings');
      } finally {
        setLoading(false);
      }
    };
    if (user?.email) fetchBookings();
  }, [user?.email, axiosSecure]);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">My Bookings</h1>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-soft dark:bg-forest-900/40">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-forest-50 text-forest-600 dark:bg-forest-900/60 dark:text-sand-300">
            <tr>
              <th className="px-5 py-3">Property</th>
              <th className="px-5 py-3">Move-in Date</th>
              <th className="px-5 py-3">Amount Paid</th>
              <th className="px-5 py-3">Booking Status</th>
              <th className="px-5 py-3">Payment Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest-100 dark:divide-forest-800">
            {bookings.map((b) => (
              <tr key={b._id}>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img src={b.propertyImage || 'https://placehold.co/80x80/1d4f44/f3e1bd?text=N'} alt="" className="h-10 w-10 rounded-lg object-cover" onError={(e) => { e.target.src = 'https://placehold.co/80x80/1d4f44/f3e1bd?text=N'; }} />
                    <div>
                      <p className="font-medium text-forest-900 dark:text-sand-50">{b.propertyTitle}</p>
                      <p className="text-xs text-forest-400">{b.propertyLocation}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-forest-600 dark:text-sand-300">{b.moveInDate}</td>
                <td className="px-5 py-4 font-medium text-forest-900 dark:text-sand-100">${b.amount}</td>
                <td className="px-5 py-4">{statusBadge(b.bookingStatus, bookingColors)}</td>
                <td className="px-5 py-4">{statusBadge(b.paymentStatus, paymentColors)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {bookings.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-forest-400">You haven't booked any property yet.</p>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
