import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="text-center py-20">
      <h1 className="text-6xl font-extrabold text-red-600">404</h1>
      <h2 className="text-3xl font-bold mt-4">Sayfa Bulunamadı</h2>
      <p className="text-gray-600 mt-2">Aradığınız sayfa mevcut değil veya taşınmış olabilir.</p>
      <Link to="/" className="mt-6 inline-block bg-blue-500 text-white font-bold py-2 px-6 rounded hover:bg-blue-700">
        Ana Sayfaya Dön
      </Link>
    </div>
  );
};

export default NotFoundPage;