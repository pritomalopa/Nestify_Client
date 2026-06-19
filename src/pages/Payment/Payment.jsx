import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import toast from 'react-hot-toast';
import { FaLock } from 'react-icons/fa';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const cardElementOptions = {
  style: {
    base: {
      fontSize: '16px',
      color: '#1d4f44',
      '::placeholder': { color: '#9ca3af' },
    },
    invalid: { color: '#dc2626' },
  },
};

const CheckoutForm = ({ bookingDraft }) => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const [clientSecret, setClientSecret] = useState('');
  const [processing, setProcessing] = useState(false);
  const [cardError, setCardError] = useState('');

  useEffect(() => {
    const getClientSecret = async () => {
      try {
        const res = await axiosSecure.post('/payments/create-payment-intent', {
          amount: bookingDraft.amount,
        });
        setClientSecret(res.data.clientSecret);
      } catch (error) {
        toast.error('Could not initialize payment');
      }
    };
    if (bookingDraft?.amount) getClientSecret();
  }, [bookingDraft, axiosSecure]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements || !clientSecret) return;

    setProcessing(true);
    setCardError('');

    const card = elements.getElement(CardElement);

    const { error: methodError } = await stripe.createPaymentMethod({
      type: 'card',
      card,
    });

    if (methodError) {
      setCardError(methodError.message);
      setProcessing(false);
      return;
    }

    const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card,
        billing_details: {
          name: bookingDraft.tenantName,
          email: bookingDraft.tenantEmail,
        },
      },
    });

    if (confirmError) {
      setCardError(confirmError.message);
      setProcessing(false);
      return;
    }

    if (paymentIntent.status === 'succeeded') {
      try {
        const booking = await axiosSecure.post('/bookings', {
          ...bookingDraft,
          transactionId: paymentIntent.id,
        });
        navigate('/payment-success', { state: { booking: booking.data } });
      } catch (error) {
        toast.error('Payment succeeded but booking could not be saved. Please contact support.');
      }
    }

    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-xl border border-forest-200 bg-white p-4 dark:border-forest-700 dark:bg-forest-900/40">
        <CardElement options={cardElementOptions} />
      </div>

      {cardError && <p className="text-sm text-red-500">{cardError}</p>}

      <p className="text-xs text-forest-400">
        Use Stripe test card 4242 4242 4242 4242, any future expiry date, any CVC.
      </p>

      <button type="submit" disabled={!stripe || !clientSecret || processing} className="btn-primary flex w-full items-center justify-center gap-2">
        <FaLock size={12} /> {processing ? 'Processing...' : `Pay $${bookingDraft.amount}`}
      </button>
    </form>
  );
};

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingDraft = location.state?.bookingDraft;

  const options = useMemo(() => ({}), []);

  useEffect(() => {
    if (!bookingDraft) navigate('/all-properties');
  }, [bookingDraft, navigate]);

  if (!bookingDraft) return null;

  return (
    <div className="section-padding">
      <div className="mx-auto max-w-lg">
        <h1 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">Complete Your Booking</h1>

        <div className="mt-6 rounded-2xl bg-forest-50 p-5 dark:bg-forest-900/30">
          <p className="font-display font-semibold text-forest-900 dark:text-sand-50">{bookingDraft.propertyTitle}</p>
          <p className="text-sm text-forest-500 dark:text-sand-400">{bookingDraft.propertyLocation}</p>
          <div className="mt-3 flex justify-between border-t border-forest-200 pt-3 text-sm dark:border-forest-700">
            <span className="text-forest-500 dark:text-sand-400">Move-in date</span>
            <span className="font-medium text-forest-900 dark:text-sand-100">{bookingDraft.moveInDate}</span>
          </div>
          <div className="mt-1 flex justify-between text-sm">
            <span className="text-forest-500 dark:text-sand-400">Amount due</span>
            <span className="font-display text-lg font-semibold text-forest-700 dark:text-sand-200">
              ${bookingDraft.amount}
            </span>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-white p-6 shadow-soft dark:bg-forest-900/40">
          <Elements stripe={stripePromise} options={options}>
            <CheckoutForm bookingDraft={bookingDraft} />
          </Elements>
        </div>
      </div>
    </div>
  );
};

export default Payment;
