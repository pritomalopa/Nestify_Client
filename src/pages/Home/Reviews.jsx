import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axiosPublic from '../../api/axiosPublic';
import StarRating from '../../components/StarRating';

// Shown when the DB has no reviews yet, so the section is never empty
const PLACEHOLDER_REVIEWS = [
  {
    _id: 'p1',
    tenantName: 'Rafi Hossain',
    tenantPhoto: 'https://i.pravatar.cc/100?img=11',
    rating: 5,
    comment: 'Found my dream apartment in Gulshan within 3 days. The booking process was smooth and the owner was very responsive.',
    createdAt: '2025-03-15',
  },
  {
    _id: 'p2',
    tenantName: 'Nusrat Jahan',
    tenantPhoto: 'https://i.pravatar.cc/100?img=49',
    rating: 5,
    comment: 'Nestify made moving to Chattogram so easy. I could filter by budget and location and found a furnished flat instantly.',
    createdAt: '2025-04-02',
  },
  {
    _id: 'p3',
    tenantName: 'Tanvir Ahmed',
    tenantPhoto: 'https://i.pravatar.cc/100?img=15',
    rating: 4,
    comment: 'Great experience overall. I love how the platform shows verified listings only — no scams, no wasted trips.',
    createdAt: '2025-04-20',
  },
  {
    _id: 'p4',
    tenantName: 'Sumaiya Islam',
    tenantPhoto: 'https://i.pravatar.cc/100?img=47',
    rating: 5,
    comment: 'Stripe payment was a breeze and I got a confirmation instantly. Already recommended Nestify to three friends.',
    createdAt: '2025-05-01',
  },
];

const Reviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    axiosPublic
      .get('/reviews/top')
      .then((res) => {
        setReviews(res.data?.length ? res.data : PLACEHOLDER_REVIEWS);
      })
      .catch(() => setReviews(PLACEHOLDER_REVIEWS));
  }, []);

  const displayed = reviews.length ? reviews : PLACEHOLDER_REVIEWS;

  return (
    <section className="section-padding bg-sand-50 dark:bg-forest-950/30">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-sand-600">Tenant Stories</span>
          <h2 className="mt-2 text-3xl font-semibold text-forest-900 dark:text-sand-50 sm:text-4xl">What our tenants say</h2>
          <p className="mx-auto mt-3 max-w-xl text-forest-500 dark:text-sand-400">
            Real experiences from people who found their home through Nestify.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayed.map((review, i) => (
            <motion.div
              key={review._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-forest-100 bg-white p-6 shadow-soft dark:border-forest-800 dark:bg-forest-900/30"
            >
              <StarRating rating={review.rating} />
              <p className="mt-3 text-sm text-forest-600 dark:text-sand-300">"{review.comment}"</p>
              <div className="mt-4 flex items-center gap-3">
                <img
                  src={review.tenantPhoto || 'https://i.pravatar.cc/100?img=1'}
                  alt={review.tenantName}
                  className="h-9 w-9 rounded-full object-cover"
                  onError={(e) => { e.target.src = 'https://i.pravatar.cc/100?img=1'; }}
                />
                <div>
                  <p className="text-sm font-semibold text-forest-900 dark:text-sand-50">{review.tenantName}</p>
                  <p className="text-xs text-forest-400">{new Date(review.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
