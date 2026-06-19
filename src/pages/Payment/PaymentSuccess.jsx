import { Link, useLocation } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';

const PaymentSuccess = () => {
  const location = useLocation();
  const booking = location.state?.booking;

  return (
    <div className="section-padding flex min-h-[60vh] items-center justify-center">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-soft dark:bg-forest-900/40">
        <FaCheckCircle className="mx-auto text-5xl text-green-500" />
        <h1 className="mt-4 font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">
          Booking Confirmed!
        </h1>
        <p className="mt-2 text-sm text-forest-500 dark:text-sand-400">
          Your payment was successful and your booking request has been sent to the owner.
        </p>

        {booking && (
          <div className="mt-6 space-y-2 rounded-xl bg-forest-50 p-4 text-left text-sm dark:bg-forest-900/30">
            <div className="flex justify-between">
              <span className="text-forest-500 dark:text-sand-400">Property</span>
              <span className="font-medium text-forest-900 dark:text-sand-100">{booking.propertyTitle}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-forest-500 dark:text-sand-400">Amount Paid</span>
              <span className="font-medium text-forest-900 dark:text-sand-100">${booking.amount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-forest-500 dark:text-sand-400">Transaction ID</span>
              <span className="max-w-[60%] truncate font-medium text-forest-900 dark:text-sand-100">
                {booking.transactionId}
              </span>
            </div>
          </div>
        )}

        <Link to="/dashboard/my-bookings" className="btn-primary mt-6 inline-block">
          View My Bookings
        </Link>
      </div>
    </div>
  );
};

export default PaymentSuccess;
