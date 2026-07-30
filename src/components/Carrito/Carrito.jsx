// src/components/Carrito/Carrito.jsx
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ContextoCarrito } from '../../contexto/ContextoCarrito';
import ElementoCarrito from './ElementoCarrito';

export default function Carrito() {
  // Consumimos las variables y funciones de nuestro estado global
  const { carrito, vaciarCarrito, eliminarProducto, precioTotal } = useContext(ContextoCarrito);

  // Renderizado condicional si el usuario entra pero no tiene productos agregados
  if (carrito.length === 0) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-2xl border border-slate-100 shadow-sm text-center">
        <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Tu carrito está vacío 🛒</h2>
        <p className="text-slate-500 mb-6 text-sm">Parece que aún no has agregado ningún producto a tu pedido.</p>
        <Link
          to="/"
          className="inline-block bg-emerald-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-emerald-700 transition"
        >
          Ir a explorar el catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto my-10 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
      <h1 className="text-2xl font-black text-slate-800 mb-6">Resumen de tu Carrito</h1>

      {/* Lista dinámicamente renderizada con Map */}
      <div className="mb-6">
        {carrito.map((productoAgregado) => (
          <ElementoCarrito
            key={productoAgregado.id}
            item={productoAgregado}
            alEliminar={eliminarProducto}
          />
        ))}
      </div>

      {/* Pie de página con el total final y acciones */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-200 pt-6 gap-4">
        <button
          onClick={vaciarCarrito}
          className="text-slate-400 hover:text-red-600 text-sm font-semibold transition"
        >
          Vaciar todo el carrito
        </button>

        <div className="flex items-center gap-6">
          <div className="text-right">
            <span className="text-xs text-slate-400 font-bold block uppercase">Total a pagar</span>
            <span className="text-2xl font-black text-slate-900">${precioTotal()}</span>
          </div>

          <Link
            to="/checkout"
            className="bg-emerald-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-emerald-700 transition"
          >
            Finalizar Compra
          </Link>
        </div>
      </div>
    </div>
  );
}