import { useNavigate } from "react-router-dom";

export default function OrderStatusPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-[80vh] bg-[#fdfaf6] p-8 flex justify-center items-start pt-20">
      <div className="bg-white w-full max-w-xl shadow-xl border border-gray-100 rounded-2xl p-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-gray-800 mb-2">Estado de tu pedido</h1>
          <p className="text-gray-500">Orden #SK-2940</p>
        </div>

        <div className="flex flex-col gap-0 text-left max-w-sm mx-auto">
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold">✓</div>
              <div className="w-1 h-16 bg-green-500"></div>
            </div>
            <div className="pb-8">
              <h3 className="font-bold text-gray-800 text-lg">Pedido Recibido</h3>
              <p className="text-gray-500 text-sm">Tu orden ha sido enviada a la barra.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-[#c99b3e] text-white flex items-center justify-center font-bold animate-pulse">⏳</div>
              <div className="w-1 h-16 bg-gray-200"></div>
            </div>
            <div className="pb-8">
              <h3 className="font-bold text-gray-800 text-lg">En Preparación</h3>
              <p className="text-gray-500 text-sm">Nuestros chefs están preparando tu sushi.</p>
            </div>
          </div>

          <div className="flex gap-4 opacity-40">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold">3</div>
              <div className="w-1 h-16 bg-gray-200"></div>
            </div>
            <div className="pb-8">
              <h3 className="font-bold text-gray-800 text-lg">Listo para servir</h3>
              <p className="text-gray-500 text-sm">Tu pedido saldrá de cocina pronto.</p>
            </div>
          </div>
          
          <div className="flex gap-4 opacity-40">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold">4</div>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-lg">Entregado</h3>
              <p className="text-gray-500 text-sm">¡Buen provecho!</p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <button onClick={() => navigate('/menu')} className="bg-gray-800 hover:bg-black text-white font-bold py-3 px-8 rounded-xl shadow-md transition-colors">
            Volver al Menú
            </button>
        </div>
      </div>
    </div>
  );
}