import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { createReservation } from '../../api/reservationService';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const ReservationPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState('');
  const [reservationDate, setReservationDate] = useState('');
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');


  if (!user) {
    // Aslında PrivateRoute bunu zaten yapıyor ama ekstra bir güvenlik katmanı.
    navigate('/login?message=Rezervasyon için giriş yapmalısınız.');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await createReservation({
        userId: user.id,
        customerName,
        reservationDate,
        numberOfGuests,
      });
      setSuccess('Rezervasyonunuz başarıyla alındı! "Rezervasyonlarım" sayfasından kontrol edebilirsiniz.');
      setCustomerName('');
      setReservationDate('');
      setNumberOfGuests(1);
    } catch (err) {
      setError('Rezervasyon oluşturulurken bir hata oluştu.');
      console.error(err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-8">Rezervasyon Yap</h1>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8">
        {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</p>}
        {success && <p className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</p>}
        
        <Input label="Ad Soyad" id="customerName" type="text" value={customerName} onChange={e => setCustomerName(e.target.value)} required />
        <Input label="Tarih ve Saat" id="reservationDate" type="datetime-local" value={reservationDate} onChange={e => setReservationDate(e.target.value)} required />
        <Input label="Kişi Sayısı" id="numberOfGuests" type="number" min="1" value={numberOfGuests} onChange={e => setNumberOfGuests(parseInt(e.target.value))} required />
        
        <Button type="submit" className="w-full mt-4">Rezervasyonu Onayla</Button>
      </form>
    </div>
  );
};

export default ReservationPage;