import { Link as RouterLink } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#fdfaf6]">
      {/* Hero Section */}
      <section 
        className="relative flex flex-col items-center justify-center min-h-[85vh] bg-cover bg-center text-center px-4"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div> 
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight drop-shadow-lg">
            La experiencia <br />
            <span className="text-[#c99b3e]">Sakura Sushi</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 font-medium">
            Ingredientes frescos, tradición japonesa y un toque de modernidad. 
            Ordena tu roll favorito directamente desde tu mesa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <RouterLink to="/menu" className="bg-[#d93025] hover:bg-red-700 text-white font-bold text-lg px-10 py-4 rounded-full shadow-lg transition-transform hover:scale-105">
              Ver el Menú 🍣
            </RouterLink>
            <RouterLink to="/login" className="bg-white text-gray-800 font-bold text-lg px-10 py-4 rounded-full shadow-lg transition-transform hover:scale-105">
              Iniciar Sesión
            </RouterLink>
          </div>
        </div>
      </section>

      {/* Sección: Cómo funciona */}
      <section className="py-20 px-8 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-black text-gray-800 mb-4">¿Cómo funciona?</h2>
        <p className="text-gray-500 mb-12 max-w-2xl mx-auto">Ordenar tu sushi favorito nunca fue tan fácil. Sigue estos 3 simples pasos.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-pink-100 text-[#d93025] rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-4">1</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Elige tu mesa</h3>
            <p className="text-gray-500">Escanea el código QR en tu mesa o selecciona tu número de mesa en la plataforma.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-pink-100 text-[#d93025] rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-4">2</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Arma tu pedido</h3>
            <p className="text-gray-500">Navega por nuestro menú digital y personaliza tus rolls con tus ingredientes favoritos.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-pink-100 text-[#d93025] rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-4">3</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Disfruta</h3>
            <p className="text-gray-500">Confirma tu pedido y nuestros chefs lo prepararán al instante. ¡Buen provecho!</p>
          </div>
        </div>
      </section>

      {/* Sección: Platos Populares */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-black text-center text-gray-800 mb-12">Los favoritos de la casa</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sake Special Roll", img: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=800&auto=format&fit=crop" },
              { name: "Ebi Crunch Roll", img: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop" },
              { name: "Kyoto Veggie", img: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?q=80&w=800&auto=format&fit=crop" }
            ].map((dish, i) => (
              <div key={i} className="group relative rounded-2xl overflow-hidden h-64 shadow-md">
                <img src={dish.img} alt={dish.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                  <h3 className="text-white font-bold text-xl">{dish.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-gray-300 py-12 text-center">
        <div className="max-w-4xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-black text-2xl text-white tracking-widest">SAKURA</div>
          <p className="text-sm">© 2026 Sakura Sushi Bar. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">Facebook</a>
            <a href="#" className="hover:text-white">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}