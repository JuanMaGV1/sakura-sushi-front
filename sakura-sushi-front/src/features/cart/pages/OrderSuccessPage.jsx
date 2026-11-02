import { useNavigate } from "react-router-dom";

export default function OrderSuccessPage() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-[#fdfaf6] px-4 text-center">
      <div className="text-8xl mb-6">🍣</div>
      <h1 className="text-4xl font-black text-gray-800 mb-4">¡Pedido Confirmado!</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-md">
        Tu orden ha sido recibida por nuestra cocina. En breve comenzaremos a preparar tu sushi.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button onClick={() => navigate('/order-status')} className="bg-[#d93025] hover:bg-red-700 text-white font-bold py-3 px-8 rounded-xl shadow-md transition-colors">
          Ver estado de mi pedido
        </button>
        <button onClick={() => navigate('/menu')} className="bg-white border-2 border-gray-200 text-gray-700 hover:bg-gray-50 font-bold py-3 px-8 rounded-xl shadow-sm transition-colors">
          Seguir comprando
        </button>
      </div>
    </div>
  );
}