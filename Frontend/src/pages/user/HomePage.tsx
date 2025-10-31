import React from 'react';
import restaurantBanner from '../../assets/restaurant-banner.jpg'; 

const HomePage = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative">
        <img src={restaurantBanner} alt="Lezzetli yemekler" className="w-full h-96 object-cover rounded-lg shadow-lg" />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-white rounded-lg p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-center">Lezzet Durağı'na Hoş Geldiniz</h1>
          <p className="text-lg md:text-xl max-w-2xl text-center">En taze malzemelerle hazırlanan, unutulmaz tatlar sizi bekliyor.</p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 px-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">Hakkımızda</h2>
        <p className="max-w-3xl mx-auto text-center text-gray-600 dark:text-gray-300">
          Yılların tecrübesiyle, geleneksel ve modern mutfağın en seçkin lezzetlerini bir araya getiriyoruz. 
          Her bir misafirimizin memnuniyeti bizim için en büyük önceliktir. Sıcak atmosferimiz ve güler yüzlü ekibimizle 
          sizleri ağırlamaktan mutluluk duyarız.
        </p>
      </section>

      {/* Contact Section */}
      <section className="py-12 px-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">İletişim</h2>
        <div className="max-w-3xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">Adres</h3>
            <p className="text-gray-600 dark:text-gray-300">Lezzet Sokak, No: 123, Şehir, Türkiye</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">Telefon</h3>
            <p className="text-gray-600 dark:text-gray-300">+90 555 123 45 67</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">Email</h3>
            <p className="text-gray-600 dark:text-gray-300">info@lezzetduragi.com</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;