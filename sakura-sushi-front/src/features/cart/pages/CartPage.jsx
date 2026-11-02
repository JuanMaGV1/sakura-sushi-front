import { useCart } from "../../../context/CartContext"; 
import { useNavigate } from "react-router-dom";
import { Divider } from "@heroui/react";

export default function CartPage() {
  const { cart, total, addToCart, decreaseQuantity, deleteItem, clearCart  } = useCart();
  const navigate = useNavigate();

  const iva = total * 0.10;
  const totalNeto = total + iva;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-[#fdfaf6]">
        <span className="text-6xl mb-4">🛒</span>
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Tu carrito está vacío</h2>
        <button onClick={() => navigate('/menu')} className="bg-[#d93025] text-white font-bold rounded-xl px-8 py-3 hover:bg-red-700 transition-colors">
          Ir al Menú
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#fdfaf6] min-h-screen p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-black text-gray-800 mb-2">SU CARRITO</h1>
        <p className="text-gray-500 mb-8">Revisa tus platillos antes de enviar la orden.</p>
        
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Lista de Productos */}
          <div className="flex-grow bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="grid grid-cols-12 gap-4 border-b pb-3 mb-4 text-xs font-bold text-gray-400 uppercase">
              <div className="col-span-5">Platillo</div>
              <div className="col-span-3 text-center">Cantidad</div>
              <div className="col-span-2 text-right">Subtotal</div>
              <div className="col-span-2 text-center">Acciones</div>
            </div>

            {cart.map(item => (
              <div key={item.id} className="grid grid-cols-12 gap-4 items-center border-b py-4">
                <div className="col-span-5">
                  <h3 className="font-bold text-gray-800 text-lg">{item.nombre}</h3>
                  <p className="text-xs text-gray-400">{item.descripcion || "Sin notas adicionales"}</p>
                </div>
                <div className="col-span-3 flex justify-center">
                  <div className="flex border rounded-lg overflow-hidden bg-white">
                    <button onClick={() => decreaseQuantity(item.id)} className="px-3 py-1 hover:bg-gray-100 text-gray-600 font-bold transition-colors">-</button>
                    <span className="px-4 py-1 border-x font-bold">{item.cantidad}</span>
                    <button onClick={() => addToCart(item)} className="px-3 py-1 hover:bg-gray-100 text-gray-600 font-bold transition-colors">+</button>
                  </div>
                </div>
                <div className="col-span-2 text-right font-bold text-gray-800">${item.precio * item.cantidad}</div>
                <div className="col-span-2 flex justify-center">
                  <button onClick={() => deleteItem(item.id)} title="Eliminar" className="bg-red-50 text-[#d93025] hover:bg-red-100 p-2 rounded-lg transition-colors text-lg">
                    🗑️
                  </button>
                </div>
              </div>
            ))}
            
            <button onClick={() => navigate('/menu')} className="text-[#d93025] text-sm font-bold mt-6 flex items-center gap-2 hover:underline">
              &larr; Seguir Ordenando
            </button>
          </div>

          {/* Resumen */}
          <div className="w-full lg:w-80 bg-white border border-gray-200 rounded-2xl p-6 h-fit shadow-sm">
            <h2 className="font-black text-xl mb-6 text-gray-800">Resumen</h2>
            <div className="flex justify-between text-sm mb-3 text-gray-500 font-medium">
              <span>Subtotal</span>
              <span>${total}</span>
            </div>
            <div className="flex justify-between text-sm mb-4 text-gray-500 font-medium">
              <span>IVA (10%)</span>
              <span>${iva}</span>
            </div>
            <Divider className="my-4" />
            <div className="flex justify-between items-center mb-6">
              <span className="font-black text-xl text-gray-800">TOTAL</span>
              <span className="font-black text-3xl text-[#c99b3e]">${totalNeto}</span>
            </div>
            <button 
              onClick={() => {
                clearCart(); // Vaciamos el carrito porque el pedido ya se "envió"
                navigate('/order-success');
              }}
              className="w-full bg-[#d93025] hover:bg-red-700 text-white font-bold py-4 rounded-xl text-lg shadow-md transition-colors"
            >
              PROCEDER AL PAGO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}