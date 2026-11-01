import { Button, Link } from "@heroui/react";

export default function LandingPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 to-red-100">
      <h1 className="text-6xl font-bold text-gray-800 mb-4 text-center">
        El sabor que <br />
        <span className="text-pink-600">te hace volver</span>
      </h1>
      <p className="text-xl text-gray-600 mb-8 text-center max-w-lg">
        Ingredientes frescos, momentos para compartir. Descubre el auténtico sabor de Sakura Sushi.
      </p>
      <Button 
        as={Link} 
        href="/menu" 
        color="danger" 
        size="lg" 
        variant="shadow"
        className="font-semibold text-lg px-8 py-6"
      >
        Ver nuestro menú 🍣
      </Button>
    </div>
  );
}