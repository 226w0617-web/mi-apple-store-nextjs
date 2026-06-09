// app/page.tsx
// Server Component Puro: Carga instantánea desde el servidor sin dependencias externas
import { ContenedorTienda } from "@/components/ContenedorTienda";
// RevalidatePath le dice a Next.js que limpie la cache para mostrar datos nuevos de inmediato
import { revalidatePath } from "next/cache";



// Cambiamos el catálogo de productos para mostrar un conjunto diferente de artículos tecnológicos, esta vez centrados en Apple, para demostrar la flexibilidad del componente ContenedorTienda con diferentes fuentes de datos.
const CATALOGO_APPLE = [
  { id: 101, title: "iPhone 15 Pro Max", price: 1199.99 },
  { id: 102, title: "iPhone 15 Pro", price: 999.00 },
  { id: 103, title: "iPhone 15 Plus", price: 899.50 },
  { id: 104, title: "iPhone 15", price: 799.00 },
  { id: 105, title: "iPad Pro M2", price: 1099.00 },
  { id: 106, title: "MacBook Air M3", price: 1299.00 },
  { id: 107, title: "AirPods Pro (2a Gen)", price: 249.00 },
  { id: 108, title: "Apple Watch Series 9", price: 399.00 },
];

export default function PaginaPrincipal() {

  // 1. Esta es la server action (Backend integrado en la UI)
  async function agregarProductoNuevo(formData: FormData) {
    "use server"; // Indicamos que esta función se ejecuta en el servidor

    const nombre = formData.get("nombre") as string;
    const precio = parseFloat(formData.get("precio") as string);

    if (!nombre || isNaN(precio)) return;

    // Insertamos el nuevo producto de nuestro arreglo
    CATALOGO_APPLE.push({
      id: Date.now(), // Generamos un ID único basado en la marca de tiempo
      title: nombre,
      price: precio,
    });

    // Limpiamos la cache para que el nuevo producto aparezca inmediatamente en la pantalla sin recargar
    revalidatePath("/");
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans antialiased text-slate-900">
      <div className="max-w-5xl mx-auto mb-12 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-xl font-bold mb-4 text-slate-800">Panel de Administración (Server Action)</h2>
        
        {/* 2. Conectamos el formulario directamente a la función de backend */}
        <form action={agregarProductoNuevo} className="flex flex-wrap gap-4 items-end">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500">Nombre del producto</label>
            <input type="text" name="nombre" placeholder="Ej. iPhone 16 Pro" required className="border border-slate-300 rounded-lg p-2 text-sm w-64 bg-slate-50 focus:outline-blue-500" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500">Precio ($)</label>
            <input type="number" name="precio" step="0.01" placeholder="Ej. 1099" required className="border border-slate-300 rounded-lg p-2 text-sm w-32 bg-slate-50 focus:outline-blue-500" />
          </div>
          <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white font-medium py-2 px-6 rounded-lg text-sm transition-colors h-[40px]">
            ＋ Registrar Producto
          </button>
        </form>
      </div>

      <ContenedorTienda productosIniciales={CATALOGO_APPLE} />
    </div>
  );
}
