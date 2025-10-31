import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { getUserOrders, cancelOrder } from '../../api/orderService';
import Button from '../../components/common/Button';

interface OrderItem {
  menuItem: { name: string; };
  quantity: number;
  price: number;
}
interface Order {
  id: number;
  orderDate: string;
  totalPrice: number;
  status: string;
  orderItems: OrderItem[];
}

const MyOrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = () => {
    if (user) {
      setLoading(true);
      getUserOrders(user.id)
        .then(response => setOrders(response.data))
        .catch(err => console.error("Siparişler yüklenemedi:", err))
        .finally(() => setLoading(false));
    }
  };

  useEffect(() => {
    if (user) {
        fetchOrders();
    }
  }, [user]);

  const handleCancelOrder = async (orderId: number) => {
    if (window.confirm("Bu siparişi iptal etmek istediğinizden emin misiniz?")) {
      try {
        await cancelOrder(orderId);
        fetchOrders();
      } catch (error) {
        alert("Sipariş iptal edilirken bir hata oluştu. Lütfen tekrar deneyin.");
      }
    }
  };

  if (loading) return <div className="text-center py-10">Siparişler yükleniyor...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Siparişlerim</h1>
      {orders.length === 0 ? (
        <p className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center text-gray-500 dark:text-gray-400">Henüz hiç sipariş vermediniz.</p>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="flex justify-between items-start border-b dark:border-gray-700 pb-3 mb-3">
                <div>
                  <h2 className="font-bold text-lg text-gray-900 dark:text-white">Sipariş #{order.id}</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Tarih: {new Date(order.orderDate).toLocaleString('tr-TR')}</p>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                    order.status === 'Pending' ? 'bg-yellow-200 text-yellow-800' : 
                    order.status === 'Confirmed' ? 'bg-green-200 text-green-800' : 
                    'bg-red-200 text-red-800'
                  }`}>
                    {order.status}
                  </span>
                  <p className="font-bold text-lg mt-1 text-gray-900 dark:text-white">{order.totalPrice.toFixed(2)} TL</p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">Sipariş İçeriği:</h3>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                  {order.orderItems.map((item, index) => (
                    <li key={index}>
                      {item.quantity} x {item.menuItem.name}
                    </li>
                  ))}
                </ul>
              </div>
              {order.status === 'Pending' && (
                <div className="mt-4 pt-4 border-t dark:border-gray-700">
                  <Button variant="danger" onClick={() => handleCancelOrder(order.id)}>
                    Siparişi İptal Et
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;