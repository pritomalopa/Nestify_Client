import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaTimes } from 'react-icons/fa';
import { uploadImageToImgBB } from '../utils/imageUpload';

const propertyTypes = ['Apartment', 'House', 'Villa', 'Studio', 'Cottage', 'Commercial'];
const rentTypes = ['Monthly', 'Weekly', 'Daily'];
const amenitiesList = [
  'Wifi',
  'Air Conditioning',
  'Parking',
  'Furnished',
  'Pet Friendly',
  'Swimming Pool',
  'Gym',
  'Security',
  'Balcony',
  'Elevator',
  'Generator Backup',
  '24/7 Water Supply',
];

const PropertyForm = ({ initialData, onSubmit, submitLabel = 'Submit' }) => {
  const [form, setForm] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    location: initialData?.location || '',
    propertyType: initialData?.propertyType || propertyTypes[0],
    rent: initialData?.rent || '',
    rentType: initialData?.rentType || 'Monthly',
    bedrooms: initialData?.bedrooms || 1,
    bathrooms: initialData?.bathrooms || 1,
    size: initialData?.size || '',
    extraFeatures: initialData?.extraFeatures || '',
  });
  const [amenities, setAmenities] = useState(initialData?.amenities || []);
  const [images, setImages] = useState(initialData?.images || []);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const toggleAmenity = (item) => {
    setAmenities((prev) => (prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item]));
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    try {
      const urls = await Promise.all(files.map((file) => uploadImageToImgBB(file)));
      setImages((prev) => [...prev, ...urls]);
    } catch {
      toast.error('Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) return toast.error('Please upload at least one image');

    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        rent: Number(form.rent),
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        amenities,
        images,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl bg-white p-6 shadow-soft dark:bg-forest-900/40">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Property Title</label>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            placeholder="e.g. Sunny 2-Bedroom Apartment in Gulshan"
            className="input-field"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
            rows={4}
            className="input-field"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Location</label>
          <input
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
            placeholder="e.g. Gulshan, Dhaka"
            className="input-field"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Property Type</label>
          <select
            value={form.propertyType}
            onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
            className="input-field"
          >
            {propertyTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Rent Amount ($)</label>
          <input
            type="number"
            min="0"
            value={form.rent}
            onChange={(e) => setForm({ ...form, rent: e.target.value })}
            required
            className="input-field"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Rent Type</label>
          <select
            value={form.rentType}
            onChange={(e) => setForm({ ...form, rentType: e.target.value })}
            className="input-field"
          >
            {rentTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Bedrooms</label>
          <input
            type="number"
            min="0"
            value={form.bedrooms}
            onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Bathrooms</label>
          <input
            type="number"
            min="0"
            value={form.bathrooms}
            onChange={(e) => setForm({ ...form, bathrooms: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Size</label>
          <input
            value={form.size}
            onChange={(e) => setForm({ ...form, size: e.target.value })}
            placeholder="e.g. 1200 sqft"
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-forest-700 dark:text-sand-200">Amenities</label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {amenitiesList.map((item) => (
            <label key={item} className="flex items-center gap-2 text-sm text-forest-600 dark:text-sand-300">
              <input
                type="checkbox"
                checked={amenities.includes(item)}
                onChange={() => toggleAmenity(item)}
                className="rounded accent-sand-500"
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Extra Features</label>
        <textarea
          value={form.extraFeatures}
          onChange={(e) => setForm({ ...form, extraFeatures: e.target.value })}
          rows={2}
          placeholder="Anything else worth mentioning"
          className="input-field"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-forest-700 dark:text-sand-200">Property Images</label>
        <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="input-field" />
        {uploading && <p className="mt-1 text-xs text-forest-400">Uploading images...</p>}

        {images.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-3">
            {images.map((img, i) => (
              <div key={i} className="relative h-20 w-20 overflow-hidden rounded-xl">
                <img src={img} alt="" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white"
                >
                  <FaTimes size={10} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <button type="submit" disabled={submitting || uploading} className="btn-primary w-full">
        {submitting ? 'Submitting...' : submitLabel}
      </button>
    </form>
  );
};

export default PropertyForm;
