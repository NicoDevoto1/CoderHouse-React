import Producto from './Producto';

export default function ListaProductos({ productos }) {
  // Renderizado condicional por si no hay productos disponibles
  if (productos.length === 0) {
    return (
      <p className="text-center text-slate-500 my-10">
        No se encontraron productos en esta categoría.
      </p>
    );
  }

  return (
    // Grilla responsiva de Tailwind para mostrar los ítems
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {/* Mapeo del arreglo de productos transformándolos en componentes gráficos */}
      {productos.map((unProducto) => (
        <Producto key={unProducto.id} producto={unProducto} />
      ))}
    </div>
  );
}