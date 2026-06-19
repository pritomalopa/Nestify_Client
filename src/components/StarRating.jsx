import { FaStar, FaRegStar } from 'react-icons/fa';

const StarRating = ({ rating = 0, size = 14 }) => {
  const full = Math.round(rating);

  return (
    <div className="flex items-center gap-0.5 text-sand-500">
      {[1, 2, 3, 4, 5].map((i) =>
        i <= full ? <FaStar key={i} size={size} /> : <FaRegStar key={i} size={size} />
      )}
    </div>
  );
};

export default StarRating;
