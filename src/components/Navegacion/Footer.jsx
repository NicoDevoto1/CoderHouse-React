// src/components/Navegacion/PiePagina.jsx
export default function PiePagina() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20 py-8 text-center text-slate-500 text-sm">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-medium text-slate-700">
          MiECommerce<span className="text-emerald-600">.</span> © {new Date().getFullYear()} — Todos los derechos reservados.
        </p>
        <div className="flex items-center gap-6 text-xs text-slate-400">
          <span className="hover:text-slate-600 cursor-pointer">Términos y Condiciones</span>
          <span className="hover:text-slate-600 cursor-pointer">Políticas de Privacidad</span>
          <span className="hover:text-slate-600 cursor-pointer">Soporte</span>
        </div>
      </div>
    </footer>
  );
}