import { useState, useEffect } from 'react';
import { getMenuItems, createMenuItem, updateMenuItem, deleteMenuItem, type MenuItem, type CreateMenuItemData } from '../../api/menuService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const ManageMenuPage = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [isFormVisible, setIsFormVisible] = useState(false);

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = () => {
    setIsLoading(true);
    getMenuItems()
      .then(res => setMenuItems(res.data))
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  };
  
  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setIsFormVisible(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Bu öğeyi silmek istediğinizden emin misiniz?')) {
      await deleteMenuItem(id);
      fetchMenuItems();
    }
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setIsFormVisible(true);
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      price: parseFloat(formData.get('price') as string),
      category: formData.get('category') as string,
      imageUrl: formData.get('imageUrl') as string,
    };

    if (editingItem) {
      await updateMenuItem(editingItem.id, { ...data, id: editingItem.id });
    } else {
      await createMenuItem(data as CreateMenuItemData);
    }
    fetchMenuItems();
    setIsFormVisible(false);
    setEditingItem(null);
  };

  if (isLoading) return <div>Yükleniyor...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Menüyü Yönet</h1>
        <Button onClick={handleAddNew}>Yeni Öğe Ekle</Button>
      </div>

      {isFormVisible && (
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">{editingItem ? 'Öğeyi Düzenle' : 'Yeni Öğe Ekle'}</h2>
          <form onSubmit={handleFormSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
              <Input label="İsim" name="name" defaultValue={editingItem?.name} required />
              <Input label="Kategori" name="category" defaultValue={editingItem?.category} required />
            </div>
            <Input label="Resim URL" name="imageUrl" defaultValue={editingItem?.imageUrl || ''} />
            <Input label="Fiyat" name="price" type="number" step="0.01" defaultValue={editingItem?.price} required />
            <div className="mb-4">
              <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Açıklama</label>
              <textarea name="description" defaultValue={editingItem?.description} className="shadow appearance-none border rounded w-full py-2 px-3 leading-tight focus:outline-none focus:shadow-outline bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600" required></textarea>
            </div>
            <div className="flex gap-4">
              <Button type="submit">{editingItem ? 'Güncelle' : 'Kaydet'}</Button>
              <Button type="button" variant="secondary" onClick={() => setIsFormVisible(false)}>İptal</Button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-x-auto">
        <table className="min-w-full leading-normal">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">İsim</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Kategori</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Fiyat</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-600"></th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map(item => (
              <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-200">{item.name}</td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-200">{item.category}</td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-200">{item.price.toFixed(2)} TL</td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm text-right">
                  <Button variant="secondary" onClick={() => handleEdit(item)} className="mr-2">Düzenle</Button>
                  <Button variant="danger" onClick={() => handleDelete(item.id)}>Sil</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageMenuPage;