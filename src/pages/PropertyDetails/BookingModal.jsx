import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuth from '../../hooks/useAuth';

const BookingModal = ({ property, onClose }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    const bookingDraft = {
      propertyId: property._id,
      propertyTitle: property.title,
      propertyImage: property.images?.[0] || '',
      propertyLocation: property.location,
      ownerEmail: property.ownerEmail,
      ownerName: property.ownerName,
      tenantEmail: user.email,
      tenantName: user.displayName,
      contactNumber: form.contactNumber.value,
      moveInDate: form.moveInDate.value,
      additionalNotes: form.additionalNotes.value,
      amount: property.rent,
    };

    setSubmitting(true);
    // Booking is only persisted to the DB after payment succeeds (handled on /payment).
    navigate('/payment', { state: { bookingDraft } });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-soft dark:bg-forest-900">
        <h3 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">Book This Property</h3>
        <p className="mt-1 text-sm text-forest-500 dark:text-sand-400">{property.title}</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Move-in Date</label>
            <input type="date" name="moveInDate" required min={new Date().toISOString().split('T')[0]} className="input-field" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Contact Number</label>
            <input type="tel" name="contactNumber" required className="input-field" placeholder="+880 1XXXXXXXXX" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Your Name</label>
            <input value={user?.displayName || ''} disabled className="input-field opacity-70" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Additional Notes</label>
            <textarea name="additionalNotes" rows={3} className="input-field" placeholder="Anything the owner should know" />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" disabled={submitting} className="btn-primary flex-1">
              Proceed to Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
