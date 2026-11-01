import { Card, CardBody, Button, Divider } from "@heroui/react";
import { useCart } from "../../../context/CartContext"; 
import { Link as RouterLink } from "react-router-dom";

export default function CartPage() {
  const { cart, total, removeFromCart, addToCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <h2 className="text-3xl font-bold text-gray-700 mb-4">Tu carrito está vacío 🍣</h2>
        <Button as={RouterLink} to="/menu" color="danger" variant="shadow">
          Ir al Menú
        </Button>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen flex justify-center">
      <Card className="w-full max-w-2xl">
        <CardBody className="p-6">
          <h1 className="text-3xl font-bold text-pink-600 mb-6 text-center">Tu Pedido</h1>
          
          <div className="flex flex-col gap-4">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div>
                  <h3 className="font-bold text-gray-800">{item.nombre}</h3>
                  <p className="text-gray-500 text-sm">${item.precio} c/u</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 border rounded-lg px-2 py-1">
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 font-bold px-2 hover:bg-gray-100 rounded">-</button>
                    <span className="font-semibold">{item.cantidad}</span>
                    <button onClick={() => addToCart(item)} className="text-green-500 font-bold px-2 hover:bg-gray-100 rounded">+</button>
                  </div>
                  <span className="font-bold text-gray-800 w-16 text-right">
                    ${item.precio * item.cantidad}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <Divider className="my-6" />
          
          <div className="flex justify-between items-center mb-6">
            <span className="text-xl font-bold text-gray-700">Total a pagar:</span>
            <span className="text-3xl font-bold text-green-600">${total}</span>
          </div>

          <Button color="danger" size="lg" className="w-full font-bold text-lg">
            Confirmar Pedido
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}