// src/components/Carrito/ElementoCarrito.jsx
import React from 'react';

export default function ElementoCarrito({ item, alEliminar }) {
  // Manejamos el acceso a las propiedades con compatibilidad para Mayúsculas y minúsculas
  const titulo = item.Titulo || item.titulo;
  const precio = item.Precio || item.precio;
  const subtotal = precio * item.cantidad;

  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 mb-3">
      {/* Información del producto y cantidad */}
      <div className="flex flex-col">
        <h3 className="font-bold text-slate-800 text-lg">{titulo}</h3>
        <p className="text-sm text-slate-500">
          Cantidad: <span className="font-semibold text-slate-700">{item.cantidad}</span> x ${precio}
        </p>
      </div>

      {/* Subtotal y botón para eliminar este ítem */}
      <div className="flex items-center gap-6">
        <span className="font-bold text-emerald-600 text-lg">${subtotal}</span>
        
        <button
          onClick={() => alEliminar(item.id)}
          className="text-red-500 hover:text-red-700 font-bold text-sm bg-red-50 hover:bg-red-100 py-1.5 px-3 rounded-lg transition"
          title="Eliminar producto"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}