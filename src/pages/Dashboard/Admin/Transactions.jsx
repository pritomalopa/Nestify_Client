import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import LoadingSpinner from '../../../components/LoadingSpinner';
import Pagination from '../../../components/Pagination';

const Transactions = () => {
  const axiosSecure = useAxiosSecure();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await axiosSecure.get('/bookings/transactions', { params: { page, limit: 10 } });
        setTransactions(res.data.transactions);
        setTotalPages(res.data.totalPages);
      } catch (error) {
        toast.error('Could not load transactions');
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, [page, axiosSecure]);

  if (loading && transactions.length === 0) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">Transactions</h1>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-soft dark:bg-forest-900/40">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-forest-50 text-forest-600 dark:bg-forest-900/60 dark:text-sand-300">
            <tr>
              <th className="px-5 py-3">Transaction ID</th>
              <th className="px-5 py-3">Property</th>
              <th className="px-5 py-3">Tenant</th>
              <th className="px-5 py-3">Owner</th>
              <th className="px-5 py-3">Amount</th>
              <th className="px-5 py-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest-100 dark:divide-forest-800">
            {transactions.map((t) => (
              <tr key={t._id}>
                <td className="px-5 py-4 font-mono text-xs text-forest-500 dark:text-sand-400">{t.transactionId}</td>
                <td className="px-5 py-4 font-medium text-forest-900 dark:text-sand-50">{t.propertyTitle}</td>
                <td className="px-5 py-4 text-forest-600 dark:text-sand-300">{t.tenantName}</td>
                <td className="px-5 py-4 text-forest-600 dark:text-sand-300">{t.ownerName}</td>
                <td className="px-5 py-4 font-medium text-forest-900 dark:text-sand-100">${t.amount}</td>
                <td className="px-5 py-4 text-forest-500 dark:text-sand-400">
                  {new Date(t.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {transactions.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-forest-400">No transactions yet.</p>
        )}
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
};

export default Transactions;
