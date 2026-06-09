"use client";

export interface ProductoProps {
    id: number;
    nombre: string;
    precio: number;
    onComprar: (id: number, nombre: string, precio: number) => void;
}

export function TarjetaProducto({ nombre, precio, onComprar }: ProductoProps) {
    return (
        <div className="bg-white border-slate-200 p-5 m-3 rounded-xl w-60 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 duration-200 flex flex-col justify-between">
            <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-1">{nombre}</h3>
                <p className="text-xl font-bold text-emerald-600 mb-4">${precio.toFixed(2)}</p>
            </div>
            <button
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors w-full text-center text-sm"
                onClick={() => onComprar(0, nombre, precio)} // Aquí podrías pasar el ID si lo necesitas
            >
                Añadir al Carrito
            </button>
        </div>
    );
}
