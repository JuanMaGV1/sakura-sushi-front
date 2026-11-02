import { Link as RouterLink, useLocation } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext"; 
import logo from "../assets/logo.png"; // <-- Importamos tu logo

export default function AppNavbar() {
  const { cart } = useCart();
  const location = useLocation();
  const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);
  
  const [mesa, setMesa] = useState(localStorage.getItem('mesa') || "Mesa 01");

  const seleccionarMesa = (e) => {
    const val = e.target.value;
    setMesa(val);
    localStorage.setItem('mesa', val);
  };

  const rutasCheckout = ["/menu", "/personalizar", "/cart", "/order-success"];
  const mostrarStepper = rutasCheckout.includes(location.pathname);

  const steps = [
    { path: "/menu", label: "Menú Digital" },
    { path: "/personalizar", label: "Personalizar" },
    { path: "/cart", label: "Carrito" },
    { path: "/order-success", label: "Confirmación" },
  ];

  return (
    <div className="flex flex-col border-b border-gray-200 bg-white shadow-sm sticky top-0 z-50">
      <nav className="flex justify-between items-center py-3 px-8 w-full max-w-7xl mx-auto">
        {/* Logo */}
        <RouterLink to="/" className="flex items-center gap-3">
          <img src={logo} alt="Sakura Sushi" className="h-12 w-auto object-contain" />
          <div className="flex flex-col hidden sm:flex">
            <span className="font-black text-xl leading-tight tracking-widest text-[#d93025]">SAKURA</span>
            <span className="text-[10px] text-gray-500 tracking-widest font-semibold">SUSHIBAR</span>
          </div>
        </RouterLink>

        {/* Opciones de la derecha */}
        <div className="flex items-center gap-6">
          
          {/* Selector de Mesa (Nativo y Estilizado) */}
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-4 py-1.5">
            <span className="text-sm">📍</span>
            <select 
              value={mesa} 
              onChange={seleccionarMesa}
              className="bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <option key={num} value={`Mesa 0${num}`}>Mesa 0{num}</option>
              ))}
            </select>
          </div>

          {/* Carrito con Badge personalizado */}
          <RouterLink to="/cart" className="relative p-2 bg-[#d93025] rounded-full hover:bg-red-700 transition-colors shadow-md flex items-center justify-center w-10 h-10">
            <span className="text-xl">🛒</span>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-yellow-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {totalItems}
              </span>
            )}
          </RouterLink>
        </div>
      </nav>

      {/* Barra de Pasos (Solo en Checkout) */}
      {mostrarStepper && (
        <div className="flex items-center justify-center gap-4 py-3 bg-[#fdfaf6] border-t border-gray-100">
          {steps.map((step, index) => {
            const isActive = location.pathname === step.path;
            const isPast = steps.findIndex(s => s.path === location.pathname) > index;
            return (
              <div key={step.label} className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  isActive ? "bg-[#d93025] text-white" : isPast ? "bg-green-500 text-white" : "bg-gray-200 text-gray-400"
                }`}>
                  {isPast ? "✓" : index + 1}
                </div>
                <RouterLink to={step.path} className={`text-sm font-semibold ${isActive ? "text-[#d93025]" : "text-gray-400"}`}>
                  {step.label}
                </RouterLink>
                {index < steps.length - 1 && <span className="text-gray-300 ml-2">&gt;</span>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}