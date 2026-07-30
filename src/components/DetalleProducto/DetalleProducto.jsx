import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ContextoCarrito } from '../../contexto/ContextoCarrito';
import ContadorCantidad from '../Comun/ContadorCantidad';

export default function DetalleProducto({ producto }) {
  // Estado local para saber cuántas unidades seleccionó el usuario
  const [cantidadAgregada, setCantidadAgregada] = useState(0);

  // Consumimos la función agregarProducto de nuestro contexto global
  const { agregarProducto } = useContext(ContextoCarrito);

  // Manejador del evento cuando el usuario presiona "Agregar al carrito"
  const manejarAgregar = (cantidad) => {
    setCantidadAgregada(cantidad);
    agregarProducto(producto, cantidad);
  };

  return (
    <div className="max-w-4xl mx-auto my-10 p-6 bg-white rounded-2xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-8">
      <img
        src={producto.Imagen}
        alt={producto.Titulo}
        className="w-full h-80 object-cover rounded-xl"
      />
      <div className="flex flex-col justify-between">
        <div>
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
            {producto.Categoria}
          </span>
          <h1 className="text-3xl font-extrabold text-slate-800 mt-1 mb-2">
            {producto.Titulo}
          </h1>
          <p className="text-slate-600 text-sm mb-4 leading-relaxed">
            {producto.Descripcion}
          </p>
          <p className="text-2xl font-black text-slate-900 mb-6">
            ${producto.Precio}
          </p>
        </div>

        {/* Renderizado Condicional: Si ya agregó productos, muestra el botón para ir al carrito;
            si no, muestra el componente contador */}
        {cantidadAgregada > 0 ? (
          <Link
            to="/cart"
            className="w-full text-center bg-emerald-600 text-white font-bold py-3 rounded-xl hover:bg-emerald-700 transition"
          >
            Terminar Mi Compra
          </Link>
        ) : (
          <ContadorCantidad stock={producto.stock} inicial={1} alAgregar={manejarAgregar} />
        )}
      </div>
    </div>
  );
}