import { useLocation, Link } from "react-router-dom";

export default function CheckoutStepper() {
  const location = useLocation();
  const steps = [
    { path: "/login", label: "Acceso" },
    { path: "/menu", label: "Menú Digital" },
    { path: "/personalizar", label: "Personalizar" },
    { path: "/cart", label: "Carrito" },
    { path: "/order-success", label: "Confirmación" },
  ];

  return (
    <div className="flex items-center justify-center gap-4 py-4 bg-[#fdfaf6] border-b border-gray-200">
      {steps.map((step, index) => {
        const isActive = location.pathname === step.path;
        return (
          <div key={step.label} className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              isActive ? "bg-[#d93025] text-white" : "bg-gray-200 text-gray-500"
            }`}>
              {isActive ? "✓" : index + 1}
            </div>
            <Link to={step.path} className={`text-sm font-medium ${isActive ? "text-black" : "text-gray-500"}`}>
              {step.label}
            </Link>
            {index < steps.length - 1 && <span className="text-gray-300 ml-2">&gt;</span>}
          </div>
        );
      })}
    </div>
  );
}