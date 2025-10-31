import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../../api/orderService';
import Button from '../../components/common/Button';
import { FaTrash } from 'react-icons/fa';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, totalPrice, itemCount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCreateOrder = async () => {
    if (!user) {
      alert('Sipariş vermek için giriş yapmalısınız.');
      navigate('/login');
      return;
    }
    try {
      await createOrder(user.id, cart);
      alert('Siparişiniz başarıyla alındı!');
      clearCart();
      navigate('/my-orders');
    } catch (error) {
      alert('Sipariş oluşturulurken bir hata oluştu.');
      console.error(error);
    }
  };

  if (itemCount === 0) {
    return (
      <div className="text-center bg-white dark:bg-gray-800 p-10 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-4">Sepetiniz</h1>
        <p className="text-gray-600 dark:text-gray-300">Sepetiniz şu anda boş.</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Sepetiniz</h1>
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6">
        {cart.map(item => (
          <div key={item.id} className="flex justify-between items-center border-b dark:border-gray-700 py-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{item.name}</h2>
              <p className="text-gray-600 dark:text-gray-400">{item.price.toFixed(2)} TL</p>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                className="w-16 text-center border rounded bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600"
              />
              <p className="w-24 text-right font-bold text-gray-900 dark:text-white">{(item.price * item.quantity).toFixed(2)} TL</p>
              <Button variant="danger" onClick={() => removeFromCart(item.id)}><FaTrash /></Button>
            </div>
          </div>
        ))}
        <div className="mt-6 text-right">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Toplam: {totalPrice.toFixed(2)} TL</h2>
          <div className="mt-4 flex justify-end gap-4">
             <Button variant="secondary" onClick={clearCart}>Sepeti Temizle</Button>
             <Button onClick={handleCreateOrder} disabled={!user}>Siparişi Tamamla</Button>
          </div>
          {!user && <p className='text-red-500 mt-2'>Sipariş vermek için giriş yapmalısınız.</p>}
        </div>
      </div>
    </div>
  );
};

export default CartPage;