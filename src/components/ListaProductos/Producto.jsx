import { Link } from 'react-router-dom';

export default function Producto({ producto }) {
  const titulo = producto.Titulo || producto.titulo;
  const precio = producto.Precio || producto.precio;
  const imagen = producto.Imagen || producto.imagen;
  const stock = producto.Stock !== undefined ? producto.Stock : producto.stock;

  return (
    <article className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-100 overflow-hidden flex flex-col justify-between transition group relative">
      {/* Badge de Stock en la imagen */}
      <div className="absolute top-3 right-3 z-10">
        {stock > 0 ? (
          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
            Stock: {stock}
          </span>
        ) : (
          <span className="bg-red-100 text-red-800 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
            Sin Stock
          </span>
        )}
      </div>

      <div className="overflow-hidden h-48 bg-slate-100">
        <img
          src={imagen}
          alt={titulo}
          className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow justify-between gap-4">
        <div>
          <h2 className="font-bold text-slate-800 text-base mb-1 line-clamp-1 group-hover:text-emerald-600 transition">
            {titulo}
          </h2>
          <p className="text-emerald-600 font-extrabold text-2xl">
            ${precio}
          </p>
        </div>

        <Link
          to={`/item/${producto.id}`}
          className="block text-center w-full bg-slate-900 text-white py-2.5 rounded-xl font-medium hover:bg-slate-800 transition text-sm shadow-sm"
        >
          Ver Detalle
        </Link>
      </div>
    </article>
  );
}