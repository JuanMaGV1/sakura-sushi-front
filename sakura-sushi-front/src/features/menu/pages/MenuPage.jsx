import { useEffect, useState } from 'react';
import { getMenuDisponible } from '@/features/menu/services/platoService';
import { Card, Button, Chip, Spinner } from "@heroui/react";
import { useCart } from '@/context/CartContext'; 

export default function MenuPage() {
  const [platos, setPlatos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const { addToCart } = useCart();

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

  if (cargando) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner color="danger" label="Cargando Sakura Sushi..." />
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-center text-pink-600">Nuestro Menú</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {platos.map((plato) => (
          <Card key={plato.id} className="hover:shadow-lg transition-shadow p-0">
            {/* Contenido superior */}
            <div className="p-5 flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-2xl font-bold text-gray-800">{plato.nombre}</h2>
                <Chip color="danger" variant="flat" size="sm">{plato.categoria}</Chip>
              </div>
              <p className="text-gray-500">{plato.descripcion}</p>
            </div>
            
            {/* Footer con precio y botón */}
            <div className="flex justify-between items-center bg-gray-100 px-5 py-3 rounded-b-xl border-t border-gray-200">
              <span className="text-green-600 font-bold text-xl">${plato.precio}</span>
              <Button 
                color="danger" 
                variant="shadow" 
                size="sm"
                onClick={() => addToCart(plato)}
              >
                Agregar al carrito
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}