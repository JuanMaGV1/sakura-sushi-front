import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Button, Badge } from "@heroui/react";
import { Link as RouterLink } from "react-router-dom";
import { useCart } from "../context/CartContext"; // Ajusta la ruta si es necesario

export default function AppNavbar() {
  const { cart } = useCart();
  
  // Sumamos las cantidades de todos los items
  const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <Navbar maxWidth="xl" className="bg-white shadow-sm">
      <NavbarBrand>
        <RouterLink to="/" className="font-bold text-pink-600 text-2xl tracking-tight">
          Sakura Sushi 🍣
        </RouterLink>
      </NavbarBrand>
      
      <NavbarContent justify="end" className="gap-6">
        <NavbarItem>
          <RouterLink to="/" className="text-gray-600 hover:text-pink-600 font-medium">
            Inicio
          </RouterLink>
        </NavbarItem>
        <NavbarItem>
          <RouterLink to="/menu" className="text-gray-600 hover:text-pink-600 font-medium">
            Menú
          </RouterLink>
        </NavbarItem>
        
        {/* Ícono del carrito con Badge */}
        <NavbarItem>
          <Badge content={totalItems} color="danger" isInvisible={totalItems === 0}>
            <RouterLink to="/cart" className="text-2xl">
              🛒
            </RouterLink>
          </Badge>
        </NavbarItem>

        <NavbarItem>
          <Button as={RouterLink} to="/login" color="danger" variant="flat" className="font-semibold">
            Iniciar Sesión
          </Button>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}