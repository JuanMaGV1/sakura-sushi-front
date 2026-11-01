import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppNavbar from './components/Navbar'; 
import LandingPage from './LandingPage'; 
import MenuPage from './features/menu/pages/MenuPage';
import CartPage from './features/cart/pages/CartPage';

function App() {
  return (
    <BrowserRouter>
      <AppNavbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/cart" element={<CartPage />} /> {/* <-- Nueva ruta */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;