import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import toast from 'react-hot-toast';
import { FaDollarSign, FaHome, FaCalendarCheck, FaFilePdf } from 'react-icons/fa';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import LoadingSpinner from '../../../components/LoadingSpinner';

const StatCard = ({ icon, label, value }) => (
  <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-soft dark:bg-forest-900/40">
    <div className="rounded-xl bg-forest-100 p-3 text-forest-700 dark:bg-forest-800 dark:text-sand-200">{icon}</div>
    <div>
      <p className="text-xs text-forest-400">{label}</p>
      <p className="font-display text-xl font-semibold text-forest-900 dark:text-sand-50">{value}</p>
    </div>
  </div>
);

const OwnerHome = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const [stats, setStats] = useState({ totalEarnings: 0, totalBookings: 0, monthlyEarnings: [] });
  const [propertyCount, setPropertyCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, propsRes] = await Promise.all([
          axiosSecure.get(`/bookings/stats/owner/${user.email}`),
          axiosSecure.get(`/properties/owner/${user.email}`, { params: { limit: 1000 } }),
        ]);
        setStats(statsRes.data);
        setPropertyCount(propsRes.data.total);
      } catch (error) {
        toast.error('Could not load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    if (user?.email) fetchData();
  }, [user?.email, axiosSecure]);

  const downloadReport = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Nestify - Monthly Earnings Report', 14, 18);
    doc.setFontSize(11);
    doc.text(`Owner: ${user.displayName} (${user.email})`, 14, 26);
    doc.text(`Total Earnings: $${stats.totalEarnings}`, 14, 33);
    doc.text(`Total Approved Bookings: ${stats.totalBookings}`, 14, 40);

    autoTable(doc, {
      startY: 48,
      head: [['Month', 'Earnings (USD)']],
      body: stats.monthlyEarnings.map((m) => [m.month, `$${m.earnings}`]),
    });

    doc.save('nestify-earnings-report.pdf');
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">
          Welcome back, {user.displayName?.split(' ')[0]}
        </h1>
        <button onClick={downloadReport} className="btn-secondary flex items-center gap-2">
          <FaFilePdf /> Download Earnings Report
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon={<FaDollarSign />} label="Total Earnings" value={`$${stats.totalEarnings}`} />
        <StatCard icon={<FaHome />} label="Total Properties" value={propertyCount} />
        <StatCard icon={<FaCalendarCheck />} label="Approved Bookings" value={stats.totalBookings} />
      </div>

      <div className="mt-8 rounded-2xl bg-white p-6 shadow-soft dark:bg-forest-900/40">
        <h2 className="font-display text-lg font-semibold text-forest-900 dark:text-sand-50">Monthly Earnings</h2>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={stats.monthlyEarnings}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e1d8" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="earnings" stroke="#cd923c" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
          {stats.monthlyEarnings.length === 0 && (
            <p className="-mt-40 text-center text-sm text-forest-400">No earnings data yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default OwnerHome;
