import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppNavbar from './components/Navbar'; 
import LandingPage from './LandingPage'; 
import MenuPage from './features/menu/pages/MenuPage';
import CustomRollPage from './features/menu/pages/CustomRollPage'; // <-- NUEVO
import CartPage from './features/cart/pages/CartPage';
import LoginPage from './features/auth/pages/LoginPage'; 
import RegisterPage from './features/auth/pages/RegisterPage'; 
import DashboardPage from './features/dashboard/DashboardPage'; 
import AdminDashboard from './features/admin/AdminDashboard'; 
import OrderSuccessPage from './features/cart/pages/OrderSuccessPage'; 
import OrderStatusPage from './features/orders/OrderStatusPage'; // <-- NUEVO

function App() {
  return (
    <BrowserRouter>
      <AppNavbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/personalizar" element={<CustomRollPage />} /> {/* <-- NUEVO */}
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
        <Route path="/order-status" element={<OrderStatusPage />} /> {/* <-- NUEVO */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;