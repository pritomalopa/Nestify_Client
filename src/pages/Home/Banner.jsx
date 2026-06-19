import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSearch } from 'react-icons/fa';
import axiosPublic from '../../api/axiosPublic';

const Banner = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ location: '', propertyType: '', minPrice: '', maxPrice: '' });
  const [priceRange, setPriceRange] = useState({ minPrice: null, maxPrice: null });

  useEffect(() => {
    axiosPublic
      .get('/properties/search-meta')
      .then((res) => setPriceRange({ minPrice: res.data.minPrice, maxPrice: res.data.maxPrice }))
      .catch(() => {});
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(form).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    navigate(`/all-properties?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden bg-forest-950 min-h-[560px]">
      <img
        src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
        alt="Modern home exterior"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
        onError={(e) => { e.target.style.display = 'none'; }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-28 sm:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="rounded-full bg-sand-500/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-sand-300">
            Bangladesh's Trusted Rental Marketplace
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-sand-50 sm:text-5xl lg:text-6xl">
            Find a place to call <span className="text-sand-400">home</span>
          </h1>
          <p className="mt-5 max-w-lg text-sand-200">
            Browse verified rental listings, connect directly with property owners, and book your next home
            securely — all in one place.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          onSubmit={handleSearch}
          className="mt-10 grid gap-3 rounded-2xl bg-white/95 p-4 shadow-soft backdrop-blur sm:grid-cols-2 lg:grid-cols-5 dark:bg-forest-900/90"
        >
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Location"
            className="input-field !bg-transparent lg:col-span-2"
          />
          <select name="propertyType" value={form.propertyType} onChange={handleChange} className="input-field !bg-transparent">
            <option value="">Property Type</option>
            <option>Apartment</option>
            <option>House</option>
            <option>Villa</option>
            <option>Studio</option>
            <option>Cottage</option>
            <option>Commercial</option>
          </select>
          <input
            name="minPrice"
            value={form.minPrice}
            onChange={handleChange}
            type="number"
            placeholder={priceRange.minPrice != null ? `Min Price (e.g. ${priceRange.minPrice})` : 'Min Price'}
            className="input-field !bg-transparent"
          />
          <input
            name="maxPrice"
            value={form.maxPrice}
            onChange={handleChange}
            type="number"
            placeholder={priceRange.maxPrice != null ? `Max Price (e.g. ${priceRange.maxPrice})` : 'Max Price'}
            className="input-field !bg-transparent"
          />
          <button type="submit" className="btn-primary col-span-full lg:col-span-1">
            <FaSearch /> Search
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Banner;
