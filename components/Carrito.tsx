// componentes/Carrito.tsx
"use client";

interface ItemCarrito {
    id: number;
    nombre: string;
    cantidad: number;
    precio: number;
}

interface CarritoProps {
    carrito: ItemCarrito[];
    onLimpiar: () => void;
    total: number;
}

export function Carrito({ carrito, onLimpiar, total }: CarritoProps) {
  return (
    <div className="bg-slate-800 text-white p-4 rounded-xl shadow-lg w-80">
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-bold text-lg">🛒 Tu Carrito</h2>
        {carrito.length > 0 && (
          <button onClick={onLimpiar} className="text-xs text-rose-400 hover:underline">
            Vaciar
          </button>
        )}
      </div>
      
      {carrito.length === 0 ? (
        <p className="text-sm text-slate-400">El carrito está vacío.</p>
      ) : (
        <div className="max-h-40 overflow-y-auto space-y-2 mb-3 pr-1">
          {carrito.map((item) => (
            <div key={item.id} className="text-xs flex justify-between bg-slate-700 p-2 rounded">
              <span>{item.nombre} (x{item.cantidad})</span>
              <span className="font-semibold">${(item.precio * item.cantidad).toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}
      <div className="border-t border-slate-700 pt-2 text-sm font-bold flex justify-between">
        <span>Total:</span>
        <span className="text-emerald-400">${total.toFixed(2)}</span>
      </div>
    </div>
  );
}