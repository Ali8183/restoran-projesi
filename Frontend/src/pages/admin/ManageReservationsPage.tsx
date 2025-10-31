import { useState, useEffect } from 'react';
import { getAllReservations, updateReservationStatus } from '../../api/reservationService';
import Button from '../../components/common/Button';

interface Reservation {
  id: number;
  customerName: string;
  reservationDate: string;
  numberOfGuests: number;
  status: string;
}

const ManageReservationsPage = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = () => {
    setLoading(true);
    getAllReservations()
      .then(res => setReservations(res.data))
      .catch(err => console.error("Rezervasyonlar yüklenemedi:", err))
      .finally(() => setLoading(false));
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await updateReservationStatus(id, status);
      fetchReservations();
    } catch (err) {
      alert('Durum güncellenirken bir hata oluştu.');
    }
  };

  if (loading) return <div>Rezervasyonlar yükleniyor...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Rezervasyonları Yönet</h1>
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-x-auto">
        <table className="min-w-full leading-normal">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Müşteri</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Tarih</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Kişi</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Durum</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map(res => (
              <tr key={res.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-200">{res.customerName}</td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-200">{new Date(res.reservationDate).toLocaleString('tr-TR')}</td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-200">{res.numberOfGuests}</td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm">
                  <span className={`px-3 py-1 font-semibold rounded-full text-xs ${
                    res.status === 'Pending' ? 'bg-yellow-200 text-yellow-800' :
                    res.status === 'Confirmed' ? 'bg-green-200 text-green-800' :
                    'bg-red-200 text-red-800'
                  }`}>
                    {res.status}
                  </span>
                </td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm">
                  {res.status === 'Pending' && (
                    <div className="flex gap-2">
                      <Button onClick={() => handleStatusChange(res.id, 'Confirmed')} className="text-xs !py-1 !px-2">Onayla</Button>
                      <Button onClick={() => handleStatusChange(res.id, 'Cancelled')} variant="danger" className="text-xs !py-1 !px-2">İptal Et</Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageReservationsPage;