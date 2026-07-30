// src/components/ListaProductos/Producto.jsx
import { Link } from 'react-router-dom';

export default function Producto({ producto }) {
  return (
    <article className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-100 overflow-hidden flex flex-col justify-between transition">
      {/* 1. Muestra la imagen */}
      <img
        src={producto.Imagen} 
        alt={producto.Titulo}
        className="h-48 w-full object-cover"
      />
      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          {/* 2. Muestra el título */}
          <h2 className="font-bold text-slate-800 text-lg mb-1 line-clamp-1">
            {producto.Titulo}
          </h2>
          {/* 3. Muestra el precio */}
          <p className="text-emerald-600 font-semibold text-xl mb-4">
            ${producto.Precio}
          </p>
        </div>
        
        {/* Botón para navegar al detalle del producto */}
        <Link
          to={`/item/${producto.id}`}
          className="block text-center w-full bg-slate-900 text-white py-2 rounded-lg font-medium hover:bg-slate-800 transition"
        >
          Ver Detalle
        </Link>
      </div>
    </article>
  );
}