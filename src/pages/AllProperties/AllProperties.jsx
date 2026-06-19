import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import axiosPublic from '../../api/axiosPublic';
import PropertyCard from '../../components/PropertyCard';
import Pagination from '../../components/Pagination';
import LoadingSpinner from '../../components/LoadingSpinner';
import { FaSearch } from 'react-icons/fa';

// Fixed list matching the Property schema's propertyType enum on the server.
// Kept static (not DB-driven) so the dropdown is never empty even before any
// property has been approved yet.
const PROPERTY_TYPES = ['Apartment', 'House', 'Villa', 'Studio', 'Cottage', 'Commercial'];

const AllProperties = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [meta, setMeta] = useState({ locations: [], minPrice: null, maxPrice: null });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  const location = searchParams.get('location') || '';
  const propertyType = searchParams.get('propertyType') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const sort = searchParams.get('sort') || '';
  const page = parseInt(searchParams.get('page')) || 1;

  useEffect(() => {
    axiosPublic
      .get('/properties/search-meta')
      .then((res) => setMeta(res.data))
      .catch((err) => console.error('Could not load search meta', err));
  }, []);

  useEffect(() => {
    setLoading(true);
    setLoadError(false);
    axiosPublic
      .get('/properties', { params: { location, propertyType, minPrice, maxPrice, sort, page, limit: 9 } })
      .then((res) => {
        setProperties(res.data.properties);
        setTotalPages(res.data.totalPages);
      })
      .catch((err) => {
        console.error('Could not load properties', err);
        setLoadError(true);
        toast.error('Could not reach the server. Make sure the backend is running.');
      })
      .finally(() => setLoading(false));
  }, [location, propertyType, minPrice, maxPrice, sort, page]);

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    params.set('page', '1');
    setSearchParams(params);
  };

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage);
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const priceHint =
    meta.minPrice != null && meta.maxPrice != null ? `Available range: $${meta.minPrice} – $${meta.maxPrice}` : null;

  return (
    <div className="section-padding mx-auto max-w-7xl">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-semibold text-forest-900 dark:text-sand-50 sm:text-4xl">All Properties</h1>
        <p className="mt-2 text-forest-500 dark:text-sand-400">Browse every approved listing on Nestify.</p>
      </div>

      <div className="mb-2 grid gap-3 rounded-2xl border border-forest-100 bg-white p-4 shadow-soft sm:grid-cols-2 lg:grid-cols-5 dark:border-forest-800 dark:bg-forest-900/30">
        <div className="relative lg:col-span-2">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" />
          <input
            defaultValue={location}
            onChange={(e) => updateParam('location', e.target.value)}
            placeholder="Search by location"
            className="input-field pl-10"
            list="location-suggestions"
          />
          <datalist id="location-suggestions">
            {meta.locations.map((loc) => (
              <option key={loc} value={loc} />
            ))}
          </datalist>
        </div>

        <select value={propertyType} onChange={(e) => updateParam('propertyType', e.target.value)} className="input-field">
          <option value="">All Types</option>
          {PROPERTY_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <input
          type="number"
          min="0"
          defaultValue={minPrice}
          onChange={(e) => updateParam('minPrice', e.target.value)}
          placeholder={meta.minPrice != null ? `Min Price (e.g. ${meta.minPrice})` : 'Min Price'}
          className="input-field"
        />
        <input
          type="number"
          min="0"
          defaultValue={maxPrice}
          onChange={(e) => updateParam('maxPrice', e.target.value)}
          placeholder={meta.maxPrice != null ? `Max Price (e.g. ${meta.maxPrice})` : 'Max Price'}
          className="input-field"
        />

        <select value={sort} onChange={(e) => updateParam('sort', e.target.value)} className="input-field lg:col-span-5">
          <option value="">Sort by</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {priceHint && <p className="mb-8 text-center text-xs text-forest-400">{priceHint} across current listings</p>}
      {!priceHint && <div className="mb-8" />}

      {loading ? (
        <LoadingSpinner fullScreen={false} />
      ) : loadError ? (
        <div className="flex flex-col items-center gap-2 py-20 text-center">
          <p className="font-medium text-red-500">Could not load properties from the server.</p>
          <p className="text-sm text-forest-400">
            Check that your backend is running (<code>npm run dev</code> inside the server folder) and that{' '}
            <code>VITE_API_URL</code> in the client's <code>.env</code> points to it.
          </p>
        </div>
      ) : properties.length === 0 ? (
        <p className="py-20 text-center text-forest-500 dark:text-sand-400">No properties matched your search.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
    </div>
  );
};

export default AllProperties;
