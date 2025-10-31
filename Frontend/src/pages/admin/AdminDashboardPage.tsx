import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaUtensils, FaClipboardList, FaCalendarCheck, FaHourglassHalf, FaCalendarDay, FaCoins } from 'react-icons/fa';
import { getDashboardStats, type DashboardStats } from '../../api/dashboardService';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then(res => setStats(res.data))
      .catch(err => console.error("İstatistikler yüklenemedi:", err))
      .finally(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { title: "Onay Bekleyen Siparişler", value: stats.pendingOrders, icon: <FaHourglassHalf className="text-yellow-500" />, color: "yellow" },
    { title: "Bugünkü Rezervasyonlar", value: stats.todaysReservations, icon: <FaCalendarDay className="text-blue-500" />, color: "blue" },
    { title: "Toplam Menü Öğesi", value: stats.totalMenuItems, icon: <FaUtensils className="text-purple-500" />, color: "purple" },
    { title: "Toplam Gelir (Onaylı)", value: `${stats.totalRevenue.toFixed(2)} TL`, icon: <FaCoins className="text-green-500" />, color: "green" },
  ] : [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Admin Paneli</h1>
      {loading ? (
        <p>İstatistikler yükleniyor...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {statCards.map(card => (
            <div key={card.title} className={`bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border-l-4 border-${card.color}-500`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase">{card.title}</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{card.value}</p>
                </div>
                <div className="text-4xl opacity-80">{card.icon}</div>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="grid md:grid-cols-3 gap-8">
        <Link to="menu" className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all text-center">
          <FaUtensils className="text-5xl text-blue-500 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Menüyü Yönet</h2>
        </Link>
        <Link to="orders" className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all text-center">
          <FaClipboardList className="text-5xl text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Siparişleri Yönet</h2>
        </Link>
        <Link to="reservations" className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all text-center">
          <FaCalendarCheck className="text-5xl text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Rezervasyonları Yönet</h2>
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboardPage;