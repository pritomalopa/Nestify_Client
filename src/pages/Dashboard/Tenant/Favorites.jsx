import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaTrash } from 'react-icons/fa';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import LoadingSpinner from '../../../components/LoadingSpinner';

const Favorites = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    try {
      const res = await axiosSecure.get(`/favorites/${user.email}`);
      setFavorites(res.data);
    } catch (error) {
      toast.error('Could not load favorites');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.email) fetchFavorites();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email]);

  const handleRemove = async (id) => {
    try {
      await axiosSecure.delete(`/favorites/${id}`);
      setFavorites((prev) => prev.filter((f) => f._id !== id));
      toast.success('Removed from favorites');
    } catch (error) {
      toast.error('Could not remove favorite');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">My Favorites</h1>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-soft dark:bg-forest-900/40">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-forest-50 text-forest-600 dark:bg-forest-900/60 dark:text-sand-300">
            <tr>
              <th className="px-5 py-3">Property</th>
              <th className="px-5 py-3">Location</th>
              <th className="px-5 py-3">Rent</th>
              <th className="px-5 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest-100 dark:divide-forest-800">
            {favorites.map((f) => (
              <tr key={f._id}>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img src={f.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                    <Link to={`/properties/${f.propertyId}`} className="font-medium text-forest-900 hover:underline dark:text-sand-50">
                      {f.title}
                    </Link>
                  </div>
                </td>
                <td className="px-5 py-4 text-forest-600 dark:text-sand-300">{f.location}</td>
                <td className="px-5 py-4 font-medium text-forest-900 dark:text-sand-100">
                  ${f.rent}/{f.rentType}
                </td>
                <td className="px-5 py-4">
                  <button
                    onClick={() => handleRemove(f._id)}
                    className="flex items-center gap-1.5 text-sm font-medium text-red-500 hover:text-red-600"
                  >
                    <FaTrash size={12} /> Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {favorites.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-forest-400">No favorites saved yet.</p>
        )}
      </div>
    </div>
  );
};

export default Favorites;
