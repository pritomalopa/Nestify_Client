import { motion } from 'framer-motion';
import { FaShieldAlt, FaCreditCard, FaSearchLocation, FaHeadset } from 'react-icons/fa';

const features = [
  {
    icon: FaShieldAlt,
    title: 'Verified Listings',
    description: 'Every property is reviewed and approved by our team before it goes live, so you browse with confidence.',
  },
  {
    icon: FaCreditCard,
    title: 'Secure Payments',
    description: 'Booking fees are processed through Stripe with bank-level encryption — your card details never touch our servers.',
  },
  {
    icon: FaSearchLocation,
    title: 'Smart Search & Filters',
    description: 'Narrow down by location, type and budget in seconds to find a place that actually fits your life.',
  },
  {
    icon: FaHeadset,
    title: 'Direct Owner Contact',
    description: 'Communicate and coordinate move-in details directly with property owners — no middlemen.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding mx-auto max-w-7xl">
      <div className="mb-10 text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-sand-600">Why Nestify</span>
        <h2 className="mt-2 text-3xl font-semibold text-forest-900 dark:text-sand-50 sm:text-4xl">Built around trust</h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="rounded-2xl border border-forest-100 bg-white p-6 text-center shadow-soft dark:border-forest-800 dark:bg-forest-900/30"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-forest-700 text-sand-100">
              <f.icon size={22} />
            </div>
            <h3 className="font-display text-lg font-semibold text-forest-900 dark:text-sand-50">{f.title}</h3>
            <p className="mt-2 text-sm text-forest-500 dark:text-sand-400">{f.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
