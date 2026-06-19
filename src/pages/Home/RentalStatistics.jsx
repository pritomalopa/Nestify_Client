import { motion } from 'framer-motion';
import { FaHome, FaUsers, FaHandshake, FaCity } from 'react-icons/fa';

const stats = [
  { icon: FaHome, value: '1,200+', label: 'Listed Properties' },
  { icon: FaUsers, value: '8,500+', label: 'Happy Tenants' },
  { icon: FaHandshake, value: '950+', label: 'Successful Bookings' },
  { icon: FaCity, value: '20+', label: 'Cities Covered' },
];

const RentalStatistics = () => {
  return (
    <section className="bg-forest-900 py-16 text-sand-50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-8 lg:grid-cols-4 lg:px-16">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center"
          >
            <stat.icon className="mx-auto mb-3 text-sand-400" size={28} />
            <p className="font-display text-3xl font-semibold">{stat.value}</p>
            <p className="mt-1 text-sm text-sand-300">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default RentalStatistics;
