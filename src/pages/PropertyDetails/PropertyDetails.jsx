import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined, FaHeart, FaRegHeart, FaShareAlt, FaCheckCircle } from 'react-icons/fa';
import LoadingSpinner from '../../components/LoadingSpinner';
import StarRating from '../../components/StarRating';
import BookingModal from './BookingModal';
import useAuth from '../../hooks/useAuth';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const FALLBACK_IMG = 'https://placehold.co/1200x800/1d4f44/f3e1bd?text=No+Image';
const FALLBACK_AVATAR = 'https://i.pravatar.cc/100?img=1';

const PropertyDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteId, setFavoriteId] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await axiosSecure.get(`/properties/${id}`);
        setProperty(res.data);
      } catch {
        toast.error('Could not load this property');
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id, axiosSecure]);

  useEffect(() => {
    axiosSecure.get(`/reviews/property/${id}`)
      .then((res) => setReviews(res.data))
      .catch(() => {});
  }, [id, axiosSecure]);

  useEffect(() => {
    if (!user?.email) return;
    axiosSecure.get(`/favorites/${user.email}`).then((res) => {
      const match = res.data.find((f) => f.propertyId === id);
      if (match) { setIsFavorite(true); setFavoriteId(match._id); }
    }).catch(() => {});
  }, [user?.email, id, axiosSecure]);

  const handleToggleFavorite = async () => {
    if (!user) return toast.error('Please log in first');
    try {
      if (isFavorite) {
        await axiosSecure.delete(`/favorites/${favoriteId}`);
        setIsFavorite(false); setFavoriteId(null);
        toast.success('Removed from favorites');
      } else {
        const res = await axiosSecure.post('/favorites', {
          propertyId: property._id, tenantEmail: user.email,
          title: property.title, image: property.images?.[0] || '',
          location: property.location, rent: property.rent,
          rentType: property.rentType, status: property.status,
        });
        setIsFavorite(true); setFavoriteId(res.data._id);
        toast.success('Added to favorites');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: property.title, url }); } catch {}
    } else {
      await navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewText.trim()) return toast.error('Please write a short comment');
    setSubmittingReview(true);
    try {
      await axiosSecure.post('/reviews', {
        propertyId: property._id, propertyTitle: property.title,
        tenantName: user.displayName, tenantEmail: user.email,
        tenantPhoto: user.photoURL || FALLBACK_AVATAR,
        rating: reviewRating, comment: reviewText.trim(),
      });
      const res = await axiosSecure.get(`/reviews/property/${id}`);
      setReviews(res.data); setReviewText(''); setReviewRating(5);
      toast.success('Thanks for your review!');
    } catch { toast.error('Could not submit review'); }
    finally { setSubmittingReview(false); }
  };

  if (loading) return <LoadingSpinner />;
  if (!property) return <p className="section-padding text-center">Property not found.</p>;

  const images = property.images?.length ? property.images : [FALLBACK_IMG];

  return (
    <div className="section-padding">
      <div className="mx-auto max-w-6xl">
        {/* Gallery */}
        <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
          <div className="h-72 overflow-hidden rounded-2xl sm:h-[420px]">
            <img
              src={images[activeImage]}
              alt={property.title}
              className="h-full w-full object-cover"
              onError={(e) => { e.target.src = FALLBACK_IMG; }}
            />
          </div>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-1 sm:gap-3">
            {images.slice(0, 4).map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`h-16 overflow-hidden rounded-xl border-2 sm:h-24 ${activeImage === i ? 'border-sand-500' : 'border-transparent'}`}
              >
                <img
                  src={img}
                  alt=""
                  className="h-full w-full object-cover"
                  onError={(e) => { e.target.src = FALLBACK_IMG; }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Header */}
        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:justify-between">
          <div>
            <span className="rounded-full bg-forest-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-forest-700 dark:bg-forest-800 dark:text-sand-200">
              {property.propertyType}
            </span>
            <h1 className="mt-3 font-display text-3xl font-semibold text-forest-900 dark:text-sand-50 sm:text-4xl">{property.title}</h1>
            <p className="mt-2 flex items-center gap-1.5 text-forest-600 dark:text-sand-300"><FaMapMarkerAlt /> {property.location}</p>
            <div className="mt-3 flex items-center gap-2">
              <StarRating rating={property.avgRating} />
              <span className="text-sm text-forest-500 dark:text-sand-400">
                {property.avgRating?.toFixed(1) || '0.0'} ({property.reviewCount || 0} reviews)
              </span>
            </div>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="font-display text-3xl font-semibold text-forest-700 dark:text-sand-200">
              ${property.rent}<span className="text-base font-normal text-forest-400">/{property.rentType}</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={handleToggleFavorite} className="flex items-center gap-2 rounded-full border border-forest-200 px-4 py-2 text-sm font-medium text-forest-700 transition hover:bg-forest-50 dark:border-forest-700 dark:text-sand-100 dark:hover:bg-forest-800">
                {isFavorite ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
                {isFavorite ? 'Saved' : 'Save'}
              </button>
              <button onClick={handleShare} className="flex items-center gap-2 rounded-full border border-forest-200 px-4 py-2 text-sm font-medium text-forest-700 transition hover:bg-forest-50 dark:border-forest-700 dark:text-sand-100 dark:hover:bg-forest-800">
                <FaShareAlt /> Share
              </button>
              <button onClick={() => setShowBookingModal(true)} className="btn-primary">Book Now</button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl bg-white p-6 shadow-soft dark:bg-forest-900/40 sm:max-w-md">
          {[
            { icon: FaBed, val: property.bedrooms, label: 'Bedrooms' },
            { icon: FaBath, val: property.bathrooms, label: 'Bathrooms' },
            { icon: FaRulerCombined, val: property.size || '—', label: 'Size' },
          ].map(({ icon: Icon, val, label }) => (
            <div key={label} className="text-center">
              <Icon className="mx-auto mb-1 text-forest-600 dark:text-sand-300" />
              <p className="text-sm font-semibold text-forest-900 dark:text-sand-50">{val}</p>
              <p className="text-xs text-forest-400">{label}</p>
            </div>
          ))}
        </div>

        {/* Description & Amenities */}
        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-xl font-semibold text-forest-900 dark:text-sand-50">About this place</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-forest-600 dark:text-sand-300">{property.description}</p>
            {property.extraFeatures && <p className="mt-3 leading-relaxed text-forest-600 dark:text-sand-300">{property.extraFeatures}</p>}
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-forest-900 dark:text-sand-50">Amenities</h2>
            <ul className="mt-3 space-y-2">
              {(property.amenities?.length ? property.amenities : ['No amenities listed']).map((a, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-forest-600 dark:text-sand-300">
                  <FaCheckCircle className="text-sand-500 shrink-0" /> {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Owner */}
        <div className="mt-10 rounded-2xl bg-forest-50 p-6 dark:bg-forest-900/30">
          <p className="text-sm text-forest-500 dark:text-sand-400">Listed by</p>
          <p className="font-display text-lg font-semibold text-forest-900 dark:text-sand-50">{property.ownerName}</p>
          <p className="text-sm text-forest-500 dark:text-sand-400">{property.ownerEmail}</p>
        </div>

        {/* Reviews */}
        <div className="mt-12">
          <h2 className="font-display text-xl font-semibold text-forest-900 dark:text-sand-50">Reviews ({reviews.length})</h2>
          {user && (
            <form onSubmit={handleReviewSubmit} className="mt-4 rounded-2xl bg-white p-5 shadow-soft dark:bg-forest-900/40">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-forest-700 dark:text-sand-200">Your rating:</span>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button type="button" key={n} onClick={() => setReviewRating(n)} className={`text-xl ${n <= reviewRating ? 'text-sand-500' : 'text-forest-200'}`}>★</button>
                ))}
              </div>
              <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} rows={3}
                placeholder="Share your experience with this property..." className="input-field mt-3" />
              <button type="submit" disabled={submittingReview} className="btn-primary mt-3">Submit Review</button>
            </form>
          )}
          <div className="mt-6 space-y-4">
            {reviews.length === 0 && <p className="text-sm text-forest-400">No reviews yet. Be the first to share your thoughts!</p>}
            {reviews.map((r) => (
              <div key={r._id} className="rounded-2xl bg-white p-5 shadow-soft dark:bg-forest-900/40">
                <div className="flex items-center gap-3">
                  <img
                    src={r.tenantPhoto || FALLBACK_AVATAR}
                    alt=""
                    className="h-10 w-10 rounded-full object-cover"
                    onError={(e) => { e.target.src = FALLBACK_AVATAR; }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-forest-900 dark:text-sand-50">{r.tenantName}</p>
                    <StarRating rating={r.rating} />
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-forest-600 dark:text-sand-300">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {showBookingModal && <BookingModal property={property} onClose={() => setShowBookingModal(false)} />}
    </div>
  );
};

export default PropertyDetails;
