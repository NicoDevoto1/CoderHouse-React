import { Link, NavLink } from 'react-router-dom';
import IconoCarrito from './IconoCarrito';

export default function BarraNavegacion() {
  // Clases CSS condicionales para marcar visualmente el enlace activo
  const estiloActivo = "text-emerald-600 font-bold border-b-2 border-emerald-600 pb-1";
  const estiloPorDefecto = "text-slate-600 hover:text-slate-900 transition pb-1";

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Link principal al inicio */}
        <Link to="/" className="text-xl font-black tracking-tight text-slate-900">
          MiECommerce<span className="text-emerald-600">.</span>
        </Link>

        {/* Enlaces con filtrado dinámico por categoría */}
        <nav className="flex items-center gap-6">
          <NavLink to="/" className={({ isActive }) => isActive ? estiloActivo : estiloPorDefecto}>
            Inicio
          </NavLink>
          <NavLink to="/category/tecnologia" className={({ isActive }) => isActive ? estiloActivo : estiloPorDefecto}>
            Tecnología
          </NavLink>
          <NavLink to="/category/ropa" className={({ isActive }) => isActive ? estiloActivo : estiloPorDefecto}>
            Ropa
          </NavLink>
        </nav>

        {/* Widget del carrito */}
        <IconoCarrito />
      </div>
    </header>
  );
}