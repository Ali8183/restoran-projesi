import { useState, useEffect } from 'react';
import { getAllOrders, updateOrderStatus } from '../../api/orderService';
import Button from '../../components/common/Button';

interface OrderItem {
  menuItem: { name: string; };
  quantity: number;
  price: number;
}
interface Order {
  id: number;
  userId: number;
  orderDate: string;
  totalPrice: number;
  status: string;
  orderItems: OrderItem[];
}

const ManageOrdersPage = () => {
  const [allOrders, setAllOrders] = useState<Order[]>([]); 
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1); // Mevcut sayfa numarası
  const [itemsPerPage] = useState(10); // Sayfa başına gösterilecek öğe sayısı

  useEffect(() => {
    setLoading(true);
    getAllOrders()
      .then(res => {
        setAllOrders(res.data); // Gelen tüm veriyi ana listeye ata
      })
      .catch(err => console.error("Siparişler yüklenemedi:", err))
      .finally(() => setLoading(false));
  }, []); // Bu useEffect sadece sayfa ilk yüklendiğinde çalışır

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await updateOrderStatus(id, status);
      //API'yi tekrar çağırmak yerine mevcut state'i güncelliyoruz, bu daha hızlıdır.
      setAllOrders(prevOrders => 
        prevOrders.map(order => 
          order.id === id ? { ...order, status: status } : order
        )
      );
    } catch (err) {
      alert('Durum güncellenirken bir hata oluştu.');
    }
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  // Gösterilecek olan mevcut sayfanın siparişlerini ana listeden kesip alıyoruz
  const currentItems = allOrders.slice(indexOfFirstItem, indexOfLastItem);
  
  const totalPages = Math.ceil(allOrders.length / itemsPerPage);

  const paginate = (pageNumber: number) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  if (loading) return <div>Siparişler yükleniyor...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Siparişleri Yönet</h1>
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-x-auto">
        <table className="min-w-full leading-normal">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Sipariş ID</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Tarih</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Toplam Fiyat</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Durum</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map(order => (
              <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-200">#{order.id}</td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-200">{new Date(order.orderDate).toLocaleString('tr-TR')}</td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-900 dark:text-gray-200">{order.totalPrice.toFixed(2)} TL</td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm">
                   <span className={`px-3 py-1 font-semibold rounded-full text-xs ${
                     order.status === 'Pending' ? 'bg-yellow-200 text-yellow-800' : 
                     order.status === 'Confirmed' ? 'bg-green-200 text-green-800' : 
                     'bg-red-200 text-red-800'
                   }`}>
                     {order.status}
                   </span>
                </td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm">
                   {order.status === 'Pending' && (
                     <div className="flex gap-2">
                       <Button onClick={() => handleStatusChange(order.id, 'Confirmed')} className="text-xs !py-1 !px-2">Onayla</Button>
                       <Button onClick={() => handleStatusChange(order.id, 'Cancelled')} variant="danger" className="text-xs !py-1 !px-2">İptal Et</Button>
                     </div>
                   )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="py-5 flex justify-center items-center gap-3">
          <Button onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1}>
            &larr; Önceki
          </Button>
          <span className="text-gray-700 dark:text-gray-300 font-semibold">
            Sayfa {currentPage} / {totalPages}
          </span>
          <Button onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalPages}>
            Sonraki &rarr;
          </Button>
        </div>
      )}
    </div>
  );
};

export default ManageOrdersPage;