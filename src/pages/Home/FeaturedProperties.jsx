import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axiosPublic from '../../api/axiosPublic';
import PropertyCard from '../../components/PropertyCard';
import LoadingSpinner from '../../components/LoadingSpinner';

const FeaturedProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    axiosPublic
      .get('/properties/featured')
      .then((res) => setProperties(res.data))
      .catch((err) => {
        console.error('Could not load featured properties', err);
        setLoadError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section-padding mx-auto max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-sand-600">Handpicked for you</span>
        <h2 className="mt-2 text-3xl font-semibold text-forest-900 dark:text-sand-50 sm:text-4xl">Featured Properties</h2>
        <p className="mx-auto mt-3 max-w-xl text-forest-500 dark:text-sand-400">
          A curated selection of approved, ready-to-book listings from trusted owners across the country.
        </p>
      </motion.div>

      {loading ? (
        <LoadingSpinner fullScreen={false} />
      ) : loadError ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-red-200 py-20 text-center dark:border-red-800">
          <p className="font-medium text-red-500">Could not reach the server.</p>
          <p className="mt-1 text-sm text-forest-400 dark:text-sand-500">
            Make sure your backend is running (<code>npm run dev</code> inside the server folder).
          </p>
        </div>
      ) : properties.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-forest-200 py-20 text-center dark:border-forest-700">
          <p className="text-forest-500 dark:text-sand-400">No featured properties yet.</p>
          <p className="mt-1 text-sm text-forest-400 dark:text-sand-500">
            Properties approved by the admin will appear here.
          </p>
          <Link to="/all-properties" className="btn-primary mt-5">Browse All Properties</Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property, i) => (
            <motion.div
              key={property._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex"
            >
              <PropertyCard property={property} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedProperties;
