import { useState } from 'react';

export default function ContadorCantidad({ stock, inicial = 1, alAgregar }) {
  // Estado local para llevar el conteo del número seleccionado
  const [contador, setContador] = useState(inicial);

  // Incrementa el contador siempre que no supere el stock disponible
  const incrementar = () => {
    if (contador < stock) setContador(contador + 1);
  };

  // Decrementa el contador asegurando un mínimo de 1 unidad
  const decrementar = () => {
    if (contador > 1) setContador(contador - 1);
  };

  return (
    <div className="flex flex-col items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 w-full max-w-xs">
      <div className="flex items-center justify-between w-full">
        {/* Botón de restar unidades */}
        <button
          onClick={decrementar}
          disabled={contador <= 1}
          className="w-10 h-10 bg-slate-200 text-slate-800 rounded-lg hover:bg-slate-300 disabled:opacity-50 font-bold text-xl transition"
        >
          -
        </button>

        {/* Visualización del valor del contador */}
        <span className="text-lg font-semibold text-slate-700">{contador}</span>

        {/* Botón de sumar unidades */}
        <button
          onClick={incrementar}
          disabled={contador >= stock}
          className="w-10 h-10 bg-slate-200 text-slate-800 rounded-lg hover:bg-slate-300 disabled:opacity-50 font-bold text-xl transition"
        >
          +
        </button>
      </div>

      {/* Botón para enviar la cantidad seleccionada al componente padre */}
      <button
        onClick={() => alAgregar(contador)}
        disabled={stock === 0}
        className="w-full bg-emerald-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-emerald-700 transition disabled:bg-slate-400"
      >
        {stock === 0 ? 'Sin Stock' : 'Agregar al carrito'}
      </button>
    </div>
  );
}