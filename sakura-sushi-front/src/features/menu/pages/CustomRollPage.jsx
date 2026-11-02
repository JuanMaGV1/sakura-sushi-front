import { useState } from 'react';
import { Divider } from "@heroui/react";
import { useCart } from '@/context/CartContext';
import { useNavigate } from 'react-router-dom';

const INGREDIENTES = [
  { id: 1, nombre: "Salmón Premium", precio: 2500, tipo: "Proteína" },
  { id: 2, nombre: "Atún Aleta Azul", precio: 3000, tipo: "Proteína" },
  { id: 3, nombre: "Camarón Ebi Tempura", precio: 2000, tipo: "Proteína" },
  { id: 4, nombre: "Aguacate Haas", precio: 1000, tipo: "Vegetal" },
  { id: 5, nombre: "Pepino Japonés", precio: 500, tipo: "Vegetal" },
  { id: 6, nombre: "Queso Crema", precio: 1200, tipo: "Extra" },
];

export default function CustomRollPage() {
  const [seleccionados, setSeleccionados] = useState([]);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const PRECIO_BASE = 8000;

  const toggleIngrediente = (ing) => {
    const exists = seleccionados.find(i => i.id === ing.id);
    if (exists) setSeleccionados(seleccionados.filter(i => i.id !== ing.id));
    else setSeleccionados([...seleccionados, ing]);
  };

  const calcularTotal = () => PRECIO_BASE + seleccionados.reduce((acc, curr) => acc + curr.precio, 0);

  const agregarAlCarrito = () => {
    addToCart({
      id: Date.now(),
      nombre: "Custom Maki Roll",
      descripcion: `Con: ${seleccionados.map(i => i.nombre).join(', ')}`,
      precio: calcularTotal(),
      categoria: "Personalizado"
    });
    navigate('/cart');
  };

  return (
    <div className="p-8 bg-[#fdfaf6] min-h-screen">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8">
        <div className="flex-grow bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h1 className="text-3xl font-black text-gray-800 mb-2">Arma tu propio Roll</h1>
          <p className="text-gray-500 mb-8">Haz clic en los ingredientes que desees agregar.</p>

          <div className="mb-8">
            <h2 className="font-bold text-[#d93025] mb-4 text-lg">1. Proteínas</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INGREDIENTES.filter(i => i.tipo === "Proteína").map(ing => {
                const isSelected = seleccionados.find(i => i.id === ing.id);
                return (
                  <div 
                    key={ing.id} 
                    onClick={() => toggleIngrediente(ing)}
                    className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex justify-between items-center ${isSelected ? 'border-[#d93025] bg-red-50' : 'border-gray-100 hover:border-gray-300 bg-white'}`}
                  >
                    <span className="font-semibold text-gray-700">{ing.nombre}</span>
                    <span className="font-bold text-[#c99b3e]">+${ing.precio}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-bold text-[#c99b3e] mb-4 text-lg">2. Vegetales y Extras</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INGREDIENTES.filter(i => i.tipo !== "Proteína").map(ing => {
                const isSelected = seleccionados.find(i => i.id === ing.id);
                return (
                  <div 
                    key={ing.id} 
                    onClick={() => toggleIngrediente(ing)}
                    className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex justify-between items-center ${isSelected ? 'border-[#d93025] bg-red-50' : 'border-gray-100 hover:border-gray-300 bg-white'}`}
                  >
                    <span className="font-semibold text-gray-700">{ing.nombre}</span>
                    <span className="font-bold text-[#c99b3e]">+${ing.precio}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Resumen */}
        <div className="w-full md:w-80">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold mb-4">Tu creación</h2>
            <ul className="text-sm text-gray-600 mb-4">
              <li className="flex justify-between mb-2 font-bold"><span>Base Maki</span> <span>${PRECIO_BASE}</span></li>
              {seleccionados.map(s => (
                <li key={s.id} className="flex justify-between mb-1 text-gray-500">
                  <span>+ {s.nombre}</span> <span>${s.precio}</span>
                </li>
              ))}
            </ul>
            <Divider className="my-4" />
            <div className="flex justify-between items-center mb-6">
              <span className="font-black text-lg">TOTAL</span>
              <span className="font-black text-2xl text-[#c99b3e]">${calcularTotal()}</span>
            </div>
            <button onClick={agregarAlCarrito} className="w-full bg-[#d93025] hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-colors">
              Añadir al Carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}