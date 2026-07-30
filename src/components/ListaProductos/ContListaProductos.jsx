// src/components/ListaProductos/ContListaProductos.jsx
import { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { baseDeDatos } from '../../firebase/configuracion';
import ListaProductos from './ListaProductos';
import { conCargador } from '../../hoc/conCargador';

const ListaProductosConCargador = conCargador(ListaProductos);

export default function ContListaProductos({ saludo }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const { idCategoria } = useParams();

  useEffect(() => {
    setCargando(true);

    const referenciaProductos = collection(baseDeDatos, 'productos');

    // Obtenemos todos los productos y filtramos en el cliente ignorando mayúsculas/minúsculas
    getDocs(referenciaProductos)
      .then((respuesta) => {
        const listaObtenida = respuesta.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        if (idCategoria) {
          // Filtramos comparando ambas strings en minúsculas
          const productosFiltrados = listaObtenida.filter((prod) => {
            const categoriaProd = prod.Categoria || prod.categoria || '';
            return categoriaProd.toLowerCase() === idCategoria.toLowerCase();
          });
          setProductos(productosFiltrados);
        } else {
          setProductos(listaObtenida);
        }
      })
      .catch((error) => {
        console.error("Error al obtener los productos:", error);
      })
      .finally(() => {
        setCargando(false);
      });
  }, [idCategoria]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      {/* Banner de Bienvenida solo en el inicio */}
      {!idCategoria && (
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-3xl p-8 md:p-12 mb-10 shadow-lg flex flex-col items-start gap-4">
          <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Envío gratis desde $50.000
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight max-w-xl">
            Equípate con lo mejor en tecnología y moda.
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-lg">
            Explora nuestro catálogo con stock actualizado en tiempo real y garantía oficial.
          </p>
        </div>
      )}

      {/* Botones de Filtrado */}
      <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `px-5 py-2 rounded-full font-medium text-sm transition ${
              isActive
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`
          }
        >
          Todos
        </NavLink>
        <NavLink
          to="/category/tecnologia"
          className={({ isActive }) =>
            `px-5 py-2 rounded-full font-medium text-sm transition ${
              isActive
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`
          }
        >
          Tecnología
        </NavLink>
        <NavLink
          to="/category/calzado"
          className={({ isActive }) =>
            `px-5 py-2 rounded-full font-medium text-sm transition ${
              isActive
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`
          }
        >
          Calzado
        </NavLink>

        <NavLink
          to="/category/indumentaria femenina"
          className={({ isActive }) =>
            `px-5 py-2 rounded-full font-medium text-sm transition ${
              isActive
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`
          }
        >
          Indumentaria femenina
        </NavLink>
      </div>

      <h1 className="text-3xl font-extrabold text-slate-800 mb-6 text-center">
        {saludo} {idCategoria && `- ${idCategoria.toUpperCase()}`}
      </h1>

      <ListaProductosConCargador estaCargando={cargando} productos={productos} />
    </section>
  );
}