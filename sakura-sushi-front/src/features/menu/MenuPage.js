import { useEffect, useState } from 'react';
import { getMenuDisponible } from './services/platoService';

export default function MenuPage() {
  const [platos, setPlatos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarMenu = async () => {
      try {
        const data = await getMenuDisponible();
        setPlatos(data);
      } catch (error) {
        console.error('Error cargando menú:', error);
      } finally {
        setCargando(false);
      }
    };
    cargarMenu();
  }, []);

  if (cargando) return <div className="p-8 text-center">Cargando Sakura Sushi... 🍣</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-center text-pink-600">Menú Sakura Sushi</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {platos.map((plato) => (
          <div key={plato.id} className="border rounded-lg p-5 shadow-md bg-white">
            <h2 className="text-2xl font-semibold">{plato.nombre}</h2>
            <p className="text-gray-500 mt-2">{plato.descripcion}</p>
            <div className="flex justify-between items-center mt-4">
              <span className="text-green-600 font-bold text-xl">${plato.precio}</span>
              <span className="text-sm bg-pink-100 text-pink-700 px-3 py-1 rounded-full">
                {plato.categoria}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}