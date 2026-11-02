import { useState } from 'react';
import { useCart } from '@/context/CartContext'; 
import { useNavigate } from 'react-router-dom';

const PLATOS_DEMO = [
  { id: 1, nombre: "Sake Special Roll", descripcion: "Salmón fresco, queso crema, aguacate, cubierto de salmón flameado y salsa unagi.", precio: 14500, categoria: "Rolls Especiales" },
  { id: 2, nombre: "Ebi Crunch Roll", descripcion: "Camarón tempura, pepino, masago, cubierto con aguacate y crujientes copos de tempura.", precio: 12900, categoria: "Rolls Especiales" },
  { id: 3, nombre: "Maguro Spicy Roll", descripcion: "Atún fresco, cebollín, salsa picante, envuelto en alga nori.", precio: 14000, categoria: "Rolls Especiales" },
  { id: 4, nombre: "Kyoto Veggie", descripcion: "Pepino, aguacate, zanahoria, tofu y ajonjolí.", precio: 11500, categoria: "Rolls Clásicos" },
];

export default function MenuPage() {
  const { addToCart } = useCart();
  const [categoriaActiva, setCategoriaActiva] = useState("Rolls Especiales");

  const categorias = ["Rolls Clásicos", "Rolls Especiales", "Entradas", "Bebidas"];
  const platosFiltrados = PLATOS_DEMO.filter(p => p.categoria === categoriaActiva);

  const navigate = useNavigate();

  return (
    <div className="bg-[#fdfaf6] min-h-screen p-8">
      <div className="max-w-6xl mx-auto flex gap-8">
        
        {/* Barra Lateral */}
        <div className="w-64 flex-shrink-0 flex flex-col gap-3">
          {categorias.map(cat => (
            <button 
              key={cat}
              onClick={() => setCategoriaActiva(cat)}
              className={`text-left px-5 py-3 rounded-lg font-medium transition-colors ${
                categoriaActiva === cat ? "bg-[#d93025] text-white" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {cat}
            </button>
          ))}
          <div className="mt-8 bg-[#fef5eb] border border-[#e5c99e] p-5 rounded-lg">
            <h4 className="font-bold text-[#c99b3e] mb-2 text-sm">¿Prefieres algo único?</h4>
            <p className="text-xs text-gray-600 mb-4">Diseña tu propio roll eligiendo cada ingrediente paso a paso.</p>
            <button 
              onClick={() => navigate('/personalizar')} 
              className="bg-[#c99b3e] hover:bg-yellow-600 text-white text-xs font-bold py-2 px-4 rounded w-full transition-colors"
            >
              CREAR ROLL PERSONALIZADO
            </button>
          </div>
        </div>

        {/* Contenido Principal */}
        <div className="flex-grow">
          <div className="flex justify-between items-end mb-6 border-b pb-4">
            <h1 className="text-3xl font-black text-gray-800">{categoriaActiva} ({platosFiltrados.length})</h1>
            <span className="text-sm text-gray-500">Filtro: <span className="text-[#d93025]">Todos Disponibles</span></span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {platosFiltrados.map(plato => (
              <div key={plato.id} className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm">
                <div className="h-48 bg-gray-200 flex items-center justify-center text-6xl">🍣</div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl font-bold text-gray-800">{plato.nombre}</h2>
                    <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded">Disponible</span>
                  </div>
                  <p className="text-gray-500 text-sm mb-4">{plato.descripcion}</p>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-xl font-bold text-[#c99b3e]">${plato.precio}</span>
                    <button onClick={() => addToCart(plato)} className="bg-[#d93025] hover:bg-red-700 text-white font-bold py-2 px-6 rounded-md text-sm">
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}