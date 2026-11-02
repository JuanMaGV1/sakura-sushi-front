import { useState } from 'react';
import { Link } from "@heroui/react";
import { Link as RouterLink, useNavigate } from 'react-router-dom';

export default function RegisterPage() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    
    if (!nombre || !email || !password) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    alert('¡Cuenta creada con éxito! Ahora puedes iniciar sesión.');
    navigate('/login');
  };

  return (
    <div className="flex min-h-[calc(100vh-140px)]">
      {/* Lado izquierdo: Imagen del restaurante */}
      <div className="hidden lg:flex w-1/2 bg-cover bg-center relative" 
           style={{ backgroundImage: "url('https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop')" }}>
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center p-12 text-center">
          <h2 className="text-white text-4xl font-black mb-4">Únete a Sakura</h2>
          <p className="text-gray-200 text-lg">Crea tu cuenta para gestionar tus pedidos y disfrutar de beneficios exclusivos.</p>
        </div>
      </div>

      {/* Lado derecho: Formulario */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-[#fdfaf6] p-8">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-black text-gray-800">Crear Cuenta</h1>
            <p className="text-gray-500 mt-2">Completa tus datos para comenzar</p>
          </div>

          <form onSubmit={handleRegister} className="flex flex-col gap-4">
            
            {/* Input Nombre */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-bold text-gray-700 ml-1">Nombre Completo</label>
              <input 
                type="text"
                placeholder="Sofía Tanaka"
                className="w-full bg-gray-100 border border-gray-300 text-gray-900 rounded-xl px-4 py-3 outline-none focus:border-[#d93025] focus:ring-1 focus:ring-[#d93025] transition-all placeholder-gray-400"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>

            {/* Input Correo */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-bold text-gray-700 ml-1">Correo Electrónico</label>
              <input 
                type="email" 
                placeholder="ejemplo@sakura.com"
                className="w-full bg-gray-100 border border-gray-300 text-gray-900 rounded-xl px-4 py-3 outline-none focus:border-[#d93025] focus:ring-1 focus:ring-[#d93025] transition-all placeholder-gray-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Input Contraseña */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-bold text-gray-700 ml-1">Contraseña</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-gray-100 border border-gray-300 text-gray-900 rounded-xl px-4 py-3 outline-none focus:border-[#d93025] focus:ring-1 focus:ring-[#d93025] transition-all placeholder-gray-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && <p className="text-[#d93025] text-sm font-bold text-center bg-red-50 py-2 rounded-lg">{error}</p>}

            <button 
              type="submit" 
              className="w-full bg-[#d93025] hover:bg-red-700 text-white font-bold text-lg rounded-xl mt-4 py-3 flex justify-center items-center transition-colors shadow-md"
            >
              Registrarme
            </button>
          </form>

          <div className="text-center mt-6 text-sm text-gray-500">
            ¿Ya tienes cuenta? <Link as={RouterLink} to="/login" className="text-[#d93025] font-bold">Inicia sesión aquí</Link>
          </div>
        </div>
      </div>
    </div>
  );
}