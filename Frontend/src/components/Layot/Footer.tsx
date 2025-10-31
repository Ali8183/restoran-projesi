const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-white dark:bg-gray-800 shadow-inner mt-12 transition-colors duration-300">
      <div className="container mx-auto px-4 py-6 text-center text-gray-600 dark:text-gray-300">
        <p>&copy; {year} Lezzet Durağı. Tüm Hakları Saklıdır.</p>
        <p className="text-sm mt-1">Bu bir demo projesidir.</p>
      </div>
    </footer>
  );
};

export default Footer;