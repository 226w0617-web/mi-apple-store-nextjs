// app/contacto/page.tsx
// Server Component estático - Sin llamados a APIs externas

export default function PaginaContacto() {
  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans antialiased text-slate-900">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold mb-4 text-slate-800">Contacto y Soporte</h1>
        <p className="text-slate-600 mb-4">
          ¿Tienes dudas con tu pedido de iPhones o hardware en TechStore? Escríbenos directamente a nuestro correo de soporte:
        </p>
        <div className="inline-block font-mono bg-slate-100 p-3 rounded-lg text-blue-600 font-semibold border border-slate-200">
          soporte@techstore.com
        </div>
        <p className="text-xs text-slate-400 mt-6">
          Horario de atención: Lunes a Viernes de 9:00 AM a 6:00 PM.
        </p>
      </div>
    </div>
  );
}
