import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProveedorCarrito } from './contexto/ContextoCarrito';
import BarraNavegacion from './components/Navegacion/BarraNavegacion';
import ContListaProductos from './components/ListaProductos/ContListaProductos';
import ContDetalleProducto from './components/DetalleProducto/ContDetalleProducto';
import FormularioCheckout from './components/FinalizarCompra/FormularioCheckout';
import Carrito from './components/Carrito/Carrito';
import Footer from './components/Navegacion/Footer';

export default function App() {
  return (
    // Envolvemos la aplicación dentro del proveedor para dar acceso al contexto a todas las rutas
    <ProveedorCarrito>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
          <BarraNavegacion />
          <main className="flex-grow">
            <Routes>
              {/* Ruta principal: Muestra todos los productos */}
              <Route path="/" element={<ContListaProductos saludo="Catálogo de Productos" />} />

              {/* Ruta de categoría filtrada */}
              <Route path="/category/:idCategoria" element={<ContListaProductos saludo="Categoría" />} />

              {/* Ruta de detalle de producto individual */}
              <Route path="/item/:idItem" element={<ContDetalleProducto />} />

              {/* Ruta para el formulario final de compra */}
              <Route path="/checkout" element={<FormularioCheckout />} />

              {/* Ruta por defecto para errores 404 */}
              <Route path="*" element={<h1 className="text-center my-12 text-2xl font-bold">404 - Página no encontrada</h1>} />

              <Route path="/cart" element={<Carrito />} />
            </Routes>
          </main>
          {/*Coloco el footer por debajo de la pagina, fuera del main*/}
          <Footer/>
        </div>
      </BrowserRouter>
    </ProveedorCarrito>
  );
}