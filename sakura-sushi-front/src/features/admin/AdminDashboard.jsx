import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';

export default function AdminDashboard() {
  const [vistaActiva, setVistaActiva] = useState('pedidos');

  // --- DATOS SIMULADOS ---
  const [pedidos, setPedidos] = useState([
    { id: "#SK-2940", mesa: "Mesa 04", items: "Sake Special Roll (x2)", total: 29000, estado: "EN PREPARACIÓN" },
    { id: "#SK-2941", mesa: "Mesa 01", items: "Custom Maki (x1), Té Verde (x1)", total: 15500, estado: "RECIBIDO" },
    { id: "#SK-2942", mesa: "Mesa 08", items: "Ebi Crunch Roll (x3)", total: 38700, estado: "LISTO" },
    { id: "#SK-2943", mesa: "Mesa 02", items: "Kyoto Veggie (x1)", total: 11500, estado: "ENTREGADO" },
  ]);

  const [inventario, setInventario] = useState([
    { id: 1, nombre: "Salmón Premium", categoria: "Proteínas", disponible: true, actualizado: "Hoy, 10:24 AM" },
    { id: 2, nombre: "Atún Aleta Azul", categoria: "Proteínas", disponible: true, actualizado: "Hoy, 09:15 AM" },
    { id: 3, nombre: "Camarón Ebi Tempura", categoria: "Proteínas", disponible: true, actualizado: "Ayer, 06:40 PM" },
    { id: 4, nombre: "Aguacate Haas", categoria: "Vegetales", disponible: true, actualizado: "Hoy, 08:30 AM" },
    { id: 5, nombre: "Pepino Japonés", categoria: "Vegetales", disponible: false, actualizado: "Hoy, 07:11 AM" },
    { id: 6, nombre: "Queso Crema", categoria: "Extras", disponible: true, actualizado: "Hoy, 11:00 AM" },
  ]);

  // --- LÓGICA DE ACCIONES ---
  const cambiarEstado = (id) => {
    setPedidos(pedidos.map(p => {
      if (p.id === id) {
        if (p.estado === "RECIBIDO") return { ...p, estado: "EN PREPARACIÓN" };
        if (p.estado === "EN PREPARACIÓN") return { ...p, estado: "LISTO" };
        if (p.estado === "LISTO") return { ...p, estado: "ENTREGADO" };
      }
      return p;
    }));
  };

  const toggleInventario = (id) => {
    setInventario(inventario.map(i => i.id === id ? { ...i, disponible: !i.disponible } : i));
  };

  const getColorEstado = (estado) => {
    switch (estado) {
      case "RECIBIDO": return "bg-yellow-100 text-yellow-700";
      case "EN PREPARACIÓN": return "bg-orange-100 text-orange-700";
      case "LISTO": return "bg-green-100 text-green-700";
      case "ENTREGADO": return "bg-gray-200 text-gray-600";
      default: return "bg-gray-100";
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-80px)] bg-gray-50">
      
      {/* Sidebar */}
      <aside className="w-64 bg-[#1a1a1a] text-white flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-2xl font-black text-[#d93025]">SAKURA</h2>
          <p className="text-xs text-gray-400 tracking-widest">ADMIN PANEL</p>
        </div>
        <nav className="flex-grow p-4 flex flex-col gap-2">
          <button 
            onClick={() => setVistaActiva('pedidos')}
            className={`text-left px-4 py-3 rounded-lg font-bold flex items-center gap-3 transition-colors ${vistaActiva === 'pedidos' ? 'bg-[#d93025] text-white' : 'text-gray-400 hover:bg-gray-800'}`}
          >
            📊 Pedidos
          </button>
          <button 
            onClick={() => setVistaActiva('menu')}
            className={`text-left px-4 py-3 rounded-lg font-bold flex items-center gap-3 transition-colors ${vistaActiva === 'menu' ? 'bg-[#d93025] text-white' : 'text-gray-400 hover:bg-gray-800'}`}
          >
            🍣 Menú
          </button>
          <button 
            onClick={() => setVistaActiva('inventario')}
            className={`text-left px-4 py-3 rounded-lg font-bold flex items-center gap-3 transition-colors ${vistaActiva === 'inventario' ? 'bg-[#d93025] text-white' : 'text-gray-400 hover:bg-gray-800'}`}
          >
            📦 Inventario
          </button>
          <button 
            onClick={() => setVistaActiva('reportes')}
            className={`text-left px-4 py-3 rounded-lg font-bold flex items-center gap-3 transition-colors ${vistaActiva === 'reportes' ? 'bg-[#d93025] text-white' : 'text-gray-400 hover:bg-gray-800'}`}
          >
            📈 Reportes
          </button>
        </nav>
        <div className="p-4 border-t border-gray-800">
          <RouterLink to="/" className="text-sm text-gray-400 hover:text-white transition-colors">← Volver al inicio</RouterLink>
        </div>
      </aside>

      {/* Contenido Principal Dinámico */}
      <main className="flex-grow p-8 overflow-y-auto">
        
        {/* --- VISTA: PEDIDOS --- */}
        {vistaActiva === 'pedidos' && (
          <>
            <header className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-black text-gray-800">Panel de Control</h1>
                <p className="text-gray-500">Gestión de pedidos en tiempo real</p>
              </div>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500 font-semibold mb-1">Pedidos Activos</p>
                <p className="text-4xl font-black text-[#d93025]">12</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500 font-semibold mb-1">Mesas Ocupadas</p>
                <p className="text-4xl font-black text-[#c99b3e]">5/8</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500 font-semibold mb-1">Ventas Hoy</p>
                <p className="text-4xl font-black text-green-600">$345K</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500 font-semibold mb-1">Tiempo Promedio</p>
                <p className="text-4xl font-black text-blue-500">14m</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-800">Pedidos Recientes</h2>
              </div>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                    <th className="p-4 font-bold">ID Pedido</th>
                    <th className="p-4 font-bold">Mesa</th>
                    <th className="p-4 font-bold">Detalle</th>
                    <th className="p-4 font-bold">Total</th>
                    <th className="p-4 font-bold">Estado</th>
                    <th className="p-4 font-bold">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {pedidos.map((pedido) => (
                    <tr key={pedido.id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold text-gray-800">{pedido.id}</td>
                      <td className="p-4 font-medium text-gray-600">{pedido.mesa}</td>
                      <td className="p-4 text-sm text-gray-500">{pedido.items}</td>
                      <td className="p-4 font-bold text-gray-800">${pedido.total}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getColorEstado(pedido.estado)}`}>
                          {pedido.estado}
                        </span>
                      </td>
                      <td className="p-4">
                        {pedido.estado !== "ENTREGADO" ? (
                          <button onClick={() => cambiarEstado(pedido.id)} className="bg-gray-800 hover:bg-black text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors">
                            Avanzar Estado
                          </button>
                        ) : (
                          <span className="text-xs text-gray-400 font-semibold">Completado</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* --- VISTA: MENÚ --- */}
        {vistaActiva === 'menu' && (
          <>
            <header className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-black text-gray-800">Gestión de Menú</h1>
                <p className="text-gray-500">Administra los platos y sus precios</p>
              </div>
              <button className="bg-[#d93025] text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-red-700 transition-colors">
                + Nuevo Plato
              </button>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: "Sake Special Roll", cat: "Rolls Especiales", price: 14500, disponible: true },
                { name: "Ebi Crunch Roll", cat: "Rolls Especiales", price: 12900, disponible: true },
                { name: "Kyoto Veggie", cat: "Rolls Clásicos", price: 11500, disponible: false },
                { name: "Té Verde Frío", cat: "Bebidas", price: 4000, disponible: true },
              ].map((plato, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-48">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-gray-800">{plato.name}</h3>
                      <span className={`text-[10px] font-bold px-2 py-1 rounded ${plato.disponible ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {plato.disponible ? 'DISPONIBLE' : 'AGOTADO'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">{plato.cat}</p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-xl font-black text-[#c99b3e]">${plato.price}</span>
                    <button className="text-gray-400 hover:text-[#d93025] font-bold text-sm">Editar</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* --- VISTA: INVENTARIO --- */}
        {vistaActiva === 'inventario' && (
          <>
            <header className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-black text-gray-800">Gestión de Inventario</h1>
                <p className="text-gray-500">Supervisión de insumos e ingredientes</p>
              </div>
              <input type="text" placeholder="🔍 Buscar ingrediente..." className="bg-white border border-gray-200 rounded-lg px-4 py-2 outline-none focus:border-[#d93025] w-64" />
            </header>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#1a1a1a] text-white text-xs uppercase tracking-wider">
                    <th className="p-4 font-bold">Ingrediente</th>
                    <th className="p-4 font-bold">Categoría</th>
                    <th className="p-4 font-bold">Estado Actual</th>
                    <th className="p-4 font-bold">Última Actualización</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {inventario.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold text-gray-800">{item.nombre}</td>
                      <td className="p-4 text-gray-500">{item.categoria}</td>
                      <td className="p-4">
                        <button 
                          onClick={() => toggleInventario(item.id)}
                          className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold transition-colors ${item.disponible ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                        >
                          <div className={`w-2 h-2 rounded-full ${item.disponible ? 'bg-green-500' : 'bg-red-500'}`}></div>
                          {item.disponible ? 'Disponible' : 'Agotado'}
                        </button>
                      </td>
                      <td className="p-4 text-sm text-gray-400">{item.actualizado}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* --- VISTA: REPORTES --- */}
        {vistaActiva === 'reportes' && (
          <>
            <header className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-black text-gray-800">Informes de Ventas</h1>
                <p className="text-gray-500">Rendimiento financiero y estadísticas</p>
              </div>
              <button className="bg-[#1a1a1a] text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-black transition-colors">
                Exportar Reporte
              </button>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500 font-semibold mb-1">Ingresos Totales</p>
                <p className="text-4xl font-black text-[#c99b3e]">$4,850.50</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500 font-semibold mb-1">Órdenes Procesadas</p>
                <p className="text-4xl font-black text-gray-800">342</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500 font-semibold mb-1">Ticket Promedio</p>
                <p className="text-4xl font-black text-gray-800">$14.18</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Gráfico Ventas por Platillo */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-800 mb-6">Ventas por Platillo ($)</h3>
                <div className="flex items-end justify-around h-48 gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 bg-[#d93025] rounded-t-md" style={{ height: '80%' }}></div>
                    <span className="text-xs text-gray-500 font-bold">Sake Sp.</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 bg-[#d93025] rounded-t-md" style={{ height: '60%' }}></div>
                    <span className="text-xs text-gray-500 font-bold">Ebi Cr.</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 bg-[#d93025] rounded-t-md" style={{ height: '40%' }}></div>
                    <span className="text-xs text-gray-500 font-bold">Maguro</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 bg-[#d93025] rounded-t-md" style={{ height: '25%' }}></div>
                    <span className="text-xs text-gray-500 font-bold">Kyoto</span>
                  </div>
                </div>
              </div>

              {/* Gráfico Ventas por Mesero */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-800 mb-6">Ventas por Mesero ($)</h3>
                <div className="flex items-end justify-around h-48 gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 bg-[#c99b3e] rounded-t-md" style={{ height: '90%' }}></div>
                    <span className="text-xs text-gray-500 font-bold">Yuki M.</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 bg-[#c99b3e] rounded-t-md" style={{ height: '75%' }}></div>
                    <span className="text-xs text-gray-500 font-bold">Kenji S.</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 bg-[#c99b3e] rounded-t-md" style={{ height: '50%' }}></div>
                    <span className="text-xs text-gray-500 font-bold">Rei T.</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

      </main>
    </div>
  );
}