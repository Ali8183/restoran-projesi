import { useEffect, useState } from 'react';
import { getMenuItems, type MenuItem } from '../../api/menuService';
import { useCart } from '../../hooks/useCart';
import Button from '../../components/common/Button';

const MenuPage = () => {
  const [allMenuItems, setAllMenuItems] = useState<MenuItem[]>([]); // API'den gelen asıl liste
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([]); // Ekranda gösterilecek filtrelenmiş liste
  const [searchTerm, setSearchTerm] = useState(''); // Arama kutusundaki metin
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  // Veriyi ilk başta çekmek için kullanılan useEffect
  useEffect(() => {
    setLoading(true);
    getMenuItems()
      .then(response => {
        setAllMenuItems(response.data);
        setFilteredItems(response.data); // Başlangıçta hepsi gösterilir
      })
      .catch(err => setError('Menü yüklenemedi.'))
      .finally(() => setLoading(false));
  }, []);

  // Arama metni (searchTerm) her değiştiğinde bu kod çalışır ve listeyi filtreler.
  useEffect(() => {
    const results = allMenuItems.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredItems(results);
  }, [searchTerm, allMenuItems]);

  if (loading) return <div className="text-center py-10">Menü yükleniyor...</div>;
  if (error) return <div className="text-center text-red-500">{error}</div>;

  // Filtrelenmiş listeye göre kategorileri yeniden hesapla
  const categories = [...new Set(filteredItems.map(item => item.category))];

  return (
    <div>
      <h1 className="text-4xl font-bold text-center mb-6">Menümüz</h1>
      <div className="mb-10 max-w-lg mx-auto">
        <input
          type="text"
          placeholder="Aradığınız lezzeti yazın..."
          className="shadow appearance-none border rounded w-full py-3 px-4 leading-tight focus:outline-none focus:shadow-outline bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredItems.length === 0 && searchTerm && (
        <p className="text-center text-gray-500 dark:text-gray-400">Aradığınız kriterlere uygun ürün bulunamadı.</p>
      )}

      {categories.map(category => (
        <div key={category} className="mb-12">
          <h2 className="text-3xl font-semibold border-b-2 border-red-500 pb-2 mb-6">{category}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.filter(item => item.category === category).map(item => (
              <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
                <img 
                  src={item.imageUrl || 'https://placehold.co/600x400/png?text=Lezzet+Durağı'} 
                  alt={item.name} 
                  className="w-full h-56 object-cover" 
                />
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{item.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-2 flex-grow">{item.description}</p>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-2xl font-bold text-green-600">{item.price.toFixed(2)} TL</span>
                    <Button onClick={() => addToCart(item)}>Sepete Ekle</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MenuPage;