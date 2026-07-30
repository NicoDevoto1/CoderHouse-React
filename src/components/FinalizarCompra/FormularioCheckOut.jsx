import { useState, useContext } from 'react';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { baseDeDatos } from '../../firebase/configuracion';
import { ContextoCarrito } from '../../contexto/ContextoCarrito';
import Cargador from '../Comun/Cargador';

export default function FormularioCheckout() {
  // Estado local para los campos del formulario del comprador
  const [comprador, setComprador] = useState({ nombre: '', telefono: '', email: '' });
  // Estado para guardar el ID de la orden generada por Firestore
  const [idOrden, setIdOrden] = useState(null);
  const [cargando, setCargando] = useState(false);

  // Consumimos el estado del carrito desde el contexto global
  const { carrito, precioTotal, vaciarCarrito } = useContext(ContextoCarrito);

  // Escucha los cambios en los inputs del formulario y actualiza el estado
  const manejarCambioInput = (evento) => {
    setComprador({
      ...comprador,
      [evento.target.name]: evento.target.value
    });
  };

  // Maneja el envío del formulario
  const manejarEnvio = (evento) => {
    evento.preventDefault();

    if (!comprador.nombre || !comprador.telefono || !comprador.email) {
      alert('Por favor completa todos los campos.');
      return;
    }

    setCargando(true);

    // Creamos la estructura del documento de la orden de compra
    const orden = {
      comprador,
      items: carrito.map(item => ({ id: item.id, titulo: item.titulo, precio: item.precio, cantidad: item.cantidad })),
      total: precioTotal(),
      fecha: Timestamp.fromDate(new Date())
    };

    // Referencia a la colección 'ordenes' en Firebase
    const referenciaOrdenes = collection(baseDeDatos, 'ordenes');

    // addDoc guarda el objeto en Firebase y nos genera un ID único automático
    addDoc(referenciaOrdenes, orden)
      .then((docRef) => {
        setIdOrden(docRef.id);
        vaciarCarrito();
      })
      .catch((error) => console.error("Error al crear la orden:", error))
      .finally(() => setCargando(false));
  };

  if (cargando) return <Cargador />;

  // Renderizado condicional cuando la compra ya fue procesada exitosamente
  if (idOrden) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-emerald-50 rounded-2xl border border-emerald-200 text-center">
        <h2 className="text-2xl font-bold text-emerald-800 mb-2">¡Compra confirmada!</h2>
        <p className="text-slate-600 mb-4">Tu ID de orden es:</p>
        <span className="block font-mono bg-white p-3 rounded-lg border border-emerald-200 font-bold text-emerald-700 text-sm mb-6 select-all">
          {idOrden}
        </span>
        <p className="text-xs text-slate-500">Guarda este identificador para el seguimiento de tu pedido.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto my-10 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Finalizar Compra</h2>
      <form onSubmit={manejarEnvio} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nombre Completo</label>
          <input
            type="text"
            name="nombre"
            value={comprador.nombre}
            onChange={manejarCambioInput}
            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500 outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Teléfono</label>
          <input
            type="tel"
            name="telefono"
            value={comprador.telefono}
            onChange={manejarCambioInput}
            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500 outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={comprador.email}
            onChange={manejarCambioInput}
            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500 outline-none"
            required
          />
        </div>
        <button
          type="submit"
          className="mt-4 bg-emerald-600 text-white font-bold py-3 rounded-lg hover:bg-emerald-700 transition"
        >
          Confirmar Orden (${precioTotal()})
        </button>
      </form>
    </div>
  );
}