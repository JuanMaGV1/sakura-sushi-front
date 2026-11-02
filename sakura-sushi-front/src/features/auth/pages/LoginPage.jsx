import { useState } from 'react';
import { Link } from "@heroui/react";
import { useNavigate, Link as RouterLink } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Por favor, ingresa tu correo y contraseña.');
      return;
    }

    setError(''); 
    localStorage.setItem('usuario', JSON.stringify({ nombre: 'Sofía Tanaka', rol: 'CLIENTE' }));
    navigate('/menu');
  };

  return (
    <div className="flex min-h-[calc(100vh-140px)]">
      {/* Lado izquierdo: Imagen */}
      <div className="hidden lg:flex w-1/2 bg-cover bg-center relative" 
           style={{ backgroundImage: "url('https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1925&auto=format&fit=crop')" }}>
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h2 className="text-white text-4xl font-black text-center px-10">"El arte de comer bien"</h2>
        </div>
      </div>

      {/* Lado derecho: Formulario */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-[#fdfaf6] p-8">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black text-gray-800">Bienvenido</h1>
            <p className="text-gray-500 mt-2">Ingresa tus credenciales para continuar</p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            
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
              className="w-full bg-[#d93025] hover:bg-red-700 text-white font-bold text-lg rounded-xl mt-2 py-3 flex justify-center items-center transition-colors shadow-md"
            >
              Ingresar al Sistema
            </button>
          </form>

          <div className="text-center mt-6 text-sm text-gray-500">
            ¿No tienes cuenta? <Link as={RouterLink} to="/register" className="text-[#d93025] font-bold">Regístrate aquí</Link>
          </div>
        </div>
      </div>
    </div>
  );
}