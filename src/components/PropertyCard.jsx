import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined } from 'react-icons/fa';
import StarRating from './StarRating';
import useAuth from '../hooks/useAuth';

const FALLBACK_IMG = 'https://placehold.co/800x560/1d4f44/f3e1bd?text=No+Image';

const PropertyCard = ({ property }) => {
  const { user } = useAuth();
  const {
    _id,
    title,
    location,
    images,
    rent,
    rentType,
    bedrooms,
    bathrooms,
    size,
    propertyType,
    avgRating,
    reviewCount,
  } = property;

  const detailsLink = user ? `/properties/${_id}` : '/login';
  const imgSrc = images?.[0] || FALLBACK_IMG;

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft transition hover:-translate-y-1 dark:bg-forest-900/40">
      <div className="relative h-56 overflow-hidden shrink-0">
        <img
          src={imgSrc}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          onError={(e) => {
            if (e.target.src !== FALLBACK_IMG) e.target.src = FALLBACK_IMG;
          }}
        />
        <span className="absolute left-4 top-4 rounded-full bg-forest-900/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sand-100">
          {propertyType}
        </span>
      </div>

      <div className="flex flex-1 flex-col space-y-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-semibold text-forest-900 dark:text-sand-50 line-clamp-2">{title}</h3>
          <p className="whitespace-nowrap font-display text-base font-semibold text-forest-700 dark:text-sand-200">
            ${rent}
            <span className="text-xs font-normal text-forest-400">/{rentType?.slice(0, 2)}</span>
          </p>
        </div>

        <p className="flex items-center gap-1.5 text-sm text-forest-600 dark:text-sand-300">
          <FaMapMarkerAlt className="shrink-0" /> <span className="line-clamp-1">{location}</span>
        </p>

        <div className="flex items-center gap-4 text-sm text-forest-500 dark:text-sand-400">
          <span className="flex items-center gap-1"><FaBed /> {bedrooms}</span>
          <span className="flex items-center gap-1"><FaBath /> {bathrooms}</span>
          {size && <span className="flex items-center gap-1"><FaRulerCombined /> {size}</span>}
        </div>

        <div className="mt-auto flex items-center justify-between pt-2 border-t border-forest-100 dark:border-forest-800">
          <div className="flex items-center gap-2">
            <StarRating rating={avgRating} />
            <span className="text-xs text-forest-400">({reviewCount || 0})</span>
          </div>
          <Link
            to={detailsLink}
            className="text-sm font-semibold text-forest-700 underline-offset-4 hover:underline dark:text-sand-200"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
