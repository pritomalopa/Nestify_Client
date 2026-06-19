import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const FALLBACK = 'https://placehold.co/600x400/1d4f44/f3e1bd?text=';

const locations = [
  {
    name: 'Dhaka',
    image: 'https://images.pexels.com/photos/2846217/pexels-photo-2846217.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  },
  {
    name: 'Chattogram',
    image: 'https://images.pexels.com/photos/1722183/pexels-photo-1722183.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  },
  {
    name: "Cox's Bazar",
    image: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  },
  {
    name: 'Sylhet',
    image: 'https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
  },
];

const TopLocations = () => {
  return (
    <section className="section-padding mx-auto max-w-7xl">
      <div className="mb-10 text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-sand-600">Explore</span>
        <h2 className="mt-2 text-3xl font-semibold text-forest-900 dark:text-sand-50 sm:text-4xl">Top Locations</h2>
        <p className="mx-auto mt-3 max-w-xl text-forest-500 dark:text-sand-400">
          Explore rental properties in Bangladesh's most sought-after cities and destinations.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {locations.map((loc, i) => (
          <motion.div
            key={loc.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Link
              to={`/all-properties?location=${encodeURIComponent(loc.name)}`}
              className="group relative block h-48 overflow-hidden rounded-2xl shadow-soft"
            >
              <img
                src={loc.image}
                alt={loc.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                onError={(e) => {
                  e.target.src = `${FALLBACK}${encodeURIComponent(loc.name)}`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/10 to-transparent" />
              <span className="absolute bottom-4 left-4 font-display text-lg font-semibold text-sand-50">{loc.name}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TopLocations;
