import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Layot/Navbar';
import Footer from './components/Layot/Footer';
import PrivateRoute from './components/PrivateRoute';

import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import HomePage from './pages/user/HomePage';
import MenuPage from './pages/user/MenuPage';
import CartPage from './pages/user/CartPage';
import ReservationPage from './pages/user/ReservationPage';
import MyOrdersPage from './pages/user/MyOrdersPage';
import MyReservationsPage from './pages/user/MyReservationsPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import ManageMenuPage from './pages/admin/ManageMenuPage';
import ManageOrdersPage from './pages/admin/ManageOrdersPage';
import ManageReservationsPage from './pages/admin/ManageReservationsPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/cart" element={<CartPage />} />

          {/* User Private Routes */}
          <Route element={<PrivateRoute />}>
            <Route path="/reservations" element={<ReservationPage />} />
            <Route path="/my-orders" element={<MyOrdersPage />} />
            <Route path="/my-reservations" element={<MyReservationsPage />} />
          </Route>

          {/* Admin Private Routes */}
          <Route path="/admin" element={<PrivateRoute adminOnly={true} />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="menu" element={<ManageMenuPage />} />
            <Route path="orders" element={<ManageOrdersPage />} />
            <Route path="reservations" element={<ManageReservationsPage />} />
          </Route>
          
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;