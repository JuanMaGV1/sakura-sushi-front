import { Card, CardBody, Button } from "@heroui/react";
import { useNavigate, Link as RouterLink } from "react-router-dom";

export default function DashboardPage() {
  const navigate = useNavigate();
  const usuarioGuardado = localStorage.getItem('usuario');
  const usuario = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;

  // Si alguien intenta entrar sin loguearse, lo devolvemos al login
  if (!usuario) {
    navigate('/login');
    return null;
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen flex justify-center items-start pt-20">
      <Card className="w-full max-w-3xl shadow-lg">
        <CardBody className="p-8">
          <div className="flex items-center gap-4 mb-8 border-b pb-6">
            <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center text-4xl">
              👤
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">¡Hola, {usuario.nombre}!</h1>
              <p className="text-gray-500">Rol: {usuario.rol}</p>
            </div>
          </div>

          <h2 className="text-xl font-bold text-gray-700 mb-4">Tus Pedidos Recientes</h2>
          
          {/* Simulamos un historial de pedidos */}
          <div className="bg-white border rounded-lg p-4 mb-4 flex justify-between items-center shadow-sm">
            <div>
              <p className="font-bold text-gray-800">Pedido #1042</p>
              <p className="text-sm text-gray-500">Hamburguesa clásica x 1</p>
            </div>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
              Entregado
            </span>
          </div>

          <div className="mt-8 flex gap-4">
            <Button as={RouterLink} to="/menu" color="danger" variant="shadow" className="font-bold">
              Hacer un nuevo pedido
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}