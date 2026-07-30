import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ContextoCarrito } from '../../contexto/ContextoCarrito';

export default function IconoCarrito() {
  // Consumimos la función cantidadTotal desde nuestro contexto global
  const { cantidadTotal } = useContext(ContextoCarrito);
  const total = cantidadTotal();

  return (
    <Link to="/cart" className="relative flex items-center p-2 text-slate-700 hover:text-emerald-600 transition">
      {/* SVG del Ícono de Carrito */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-7 h-7"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
        />
      </svg>

      {/* Badge que muestra la cantidad de ítems si es mayor a 0 */}
      {total > 0 && (
        <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
          {total}
        </span>
      )}
    </Link>
  );
}