import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { getUserReservations, cancelReservation, updateReservation, type UpdateReservationData } from '../../api/reservationService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

interface Reservation {
  id: number;
  reservationDate: string;
  numberOfGuests: number;
  status: string;
  customerName: string;
}

const MyReservationsPage = () => {
  const { user } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRes, setEditingRes] = useState<Reservation | null>(null);
  const [newDate, setNewDate] = useState("");
  const [newGuests, setNewGuests] = useState(1);

  const fetchReservations = () => {
    if (user) {
      setLoading(true);
      getUserReservations(user.id)
        .then(response => setReservations(response.data))
        .catch(err => console.error("Rezervasyonlar yüklenemedi:", err))
        .finally(() => setLoading(false));
    }
  };

  useEffect(() => {
    fetchReservations();
  }, [user]);

  const handleCancel = async (id: number) => {
    if (window.confirm("Bu rezervasyonu iptal etmek istediğinizden emin misiniz?")) {
      await cancelReservation(id);
      fetchReservations();
    }
  };

  const openUpdateModal = (res: Reservation) => {
    setEditingRes(res);
    setNewDate(new Date(res.reservationDate).toISOString().slice(0, 16));
    setNewGuests(res.numberOfGuests);
    setIsModalOpen(true);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRes) return;
    
    const updatedData: UpdateReservationData = {
      reservationDate: new Date(newDate).toISOString(),
      numberOfGuests: newGuests
    };
    
    await updateReservation(editingRes.id, updatedData);
    setIsModalOpen(false);
    setEditingRes(null);
    fetchReservations();
  };

  if (loading) return <div className="text-center py-10">Rezervasyonlar yükleniyor...</div>;

  return (
    <div> 
      <h1 className="text-3xl font-bold mb-6">Rezervasyonlarım</h1>
      
      {reservations.length === 0 ? (
        <p className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center text-gray-500 dark:text-gray-400">Henüz hiç rezervasyon yapmadınız.</p>
      ) : (
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-x-auto">
          <table className="min-w-full leading-normal">
            <thead>
              <tr>
                <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">İsim</th>
                <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Tarih</th>
                <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Kişi Sayısı</th>
                <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Durum</th>
                <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map(res => (
                <tr key={res.id}>
                  <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-200">{res.customerName}</td>
                  <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-200">{new Date(res.reservationDate).toLocaleString('tr-TR')}</td>
                  <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-200">{res.numberOfGuests}</td>
                  <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm">
                    <span className={`px-3 py-1 font-semibold rounded-full text-xs ${
                      res.status === 'Pending' ? 'bg-yellow-200 text-yellow-800' :
                      res.status === 'Confirmed' ? 'bg-green-200 text-green-800' :
                      'bg-red-200 text-red-800'
                    }`}>
                      {res.status}
                    </span>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm">
                    {res.status === 'Pending' && (
                      <div className="flex gap-2">
                        <Button onClick={() => openUpdateModal(res)} className="text-xs !py-1 !px-2">Güncelle</Button>
                        <Button onClick={() => handleCancel(res.id)} variant="danger" className="text-xs !py-1 !px-2">İptal</Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isModalOpen && editingRes && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Rezervasyonu Güncelle</h2>
            <form onSubmit={handleUpdate}>
              <Input label="Yeni Tarih ve Saat" id="newDate" type="datetime-local" value={newDate} onChange={e => setNewDate(e.target.value)} required />
              <Input label="Yeni Kişi Sayısı" id="newGuests" type="number" min="1" value={newGuests} onChange={e => setNewGuests(parseInt(e.target.value))} required />
              <div className="flex justify-end gap-4 mt-6">
                <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Vazgeç</Button>
                <Button type="submit">Güncellemeyi Kaydet</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyReservationsPage;