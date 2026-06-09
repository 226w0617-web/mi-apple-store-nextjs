// components/ContenedorTienda.tsx
"use client";

import { useState, useEffect } from "react";
import { TarjetaProducto } from "@/components/TarjetaProducto";
import { Carrito } from "@/components/Carrito";

// Definimos la estructura exacta que nos mandará la API de internet
interface ProductoAPI {
  id: number;
  title: string;
  price: number;
}

interface ItemCarrito {
  id: number;
  nombre: string;
  cantidad: number;
  precio: number;
}

interface ContenedorProps {
  productosIniciales: ProductoAPI[];
}

export function ContenedorTienda({ productosIniciales }: ContenedorProps) {
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);

  useEffect(() => {
    const datosGuardados = localStorage.getItem("carrito_tienda");
    if (datosGuardados) setCarrito(JSON.parse(datosGuardados));
  }, []);

  useEffect(() => {
    if (carrito.length > 0) {
      localStorage.setItem("carrito_tienda", JSON.stringify(carrito));
    }
  }, [carrito]);

  const manejarCompra = (id: number, nombre: string, precio: number) => {
    setCarrito((carritoActual) => {
      const existe = carritoActual.find((item) => item.id === id);
      if (existe) {
        return carritoActual.map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...carritoActual, { id, nombre, precio, cantidad: 1 }];
    });
  };

  const limpiarCarrito = () => {
    setCarrito([]);
    localStorage.removeItem("carrito_tienda");
  };

  const totalPagar = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  return (
    <div className="max-w-5xl mx-auto">
      <header className="flex justify-between items-center mb-8 border-b border-slate-200 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-700">Catálogo en Tiempo Real</h2>
          <p className="text-sm text-slate-500">Productos obtenidos directamente de una API externa</p>
        </div>

        <Carrito carrito={carrito} onLimpiar={limpiarCarrito} total={totalPagar} />
      </header>

      <main>
        <h2 className="text-xl font-bold mb-4 text-slate-700">Productos Disponibles</h2>
        <div className="flex flex-wrap -mx-3">
          {productosIniciales.map((producto: any) => (
          <TarjetaProducto
            key={producto.id}
            id={producto.id}
            nombre={producto.title} // Sigue siendo title
            precio={producto.price} // Sigue siendo price
            onComprar={manejarCompra}
         />
      ))}
        </div>
      </main>
    </div>
  );
}
