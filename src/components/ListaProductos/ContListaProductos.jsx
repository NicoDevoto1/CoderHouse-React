// src/components/ListaProductos/ContListaProductos.jsx
import { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { baseDeDatos } from '../../firebase/configuracion';
import ListaProductos from './ListaProductos';
import { conCargador } from '../../hoc/conCargador';


// Decoramos el componente de presentación con nuestro HOC de carga
const ListaProductosConCargador = conCargador(ListaProductos);

export default function ContListaProductos({ saludo }) {
  // Estado para guardar la lista de productos
  const [productos, setProductos] = useState([]);
  // Estado para controlar si la petición asíncrona está en curso
  const [cargando, setCargando] = useState(true);

  // Capturamos el parámetro dinámico de la URL (si estamos filtrando por categoría)
  const { idCategoria } = useParams();

  // useEffect se ejecuta cuando el componente se monta o cuando cambia la categoría
  useEffect(() => {
    setCargando(true);

    // Referencia a la colección 'productos' en Firestore
    const referenciaProductos = collection(baseDeDatos, 'productos');

    // Si existe una categoría en la URL, creamos una consulta filtrada (query)
    // ⚠️ ATENCIÓN: Usamos 'Categoria' o 'categoria' según como lo tengas guardado en Firebase
    const consulta = idCategoria
      ? query(referenciaProductos, where('Categoria', '==', idCategoria))
      : referenciaProductos;

    // Ejecutamos la promesa para obtener los documentos
    getDocs(consulta)
      .then((respuesta) => {
        // Mapeamos los documentos devueltos por Firestore a un formato de objeto JS
        const listaObtenida = respuesta.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));
        setProductos(listaObtenida);
      })
      .catch((error) => {
        console.error("Error al obtener los productos:", error);
      })
      .finally(() => {
        // Finally se ejecuta independientemente de si la promesa tuvo éxito o falló
        setCargando(false);
      });
  }, [idCategoria]);

  // TODO EL JSX DEBE IR ADENTRO DEL RETURN
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      
      {/* 1. Banner de Bienvenida (Solo visible en la página principal, cuando no hay categoría seleccionada) */}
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

      {/* 2. Botones de Filtrado Rápido por Categoría */}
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
          to="/category/ropa"
          className={({ isActive }) =>
            `px-5 py-2 rounded-full font-medium text-sm transition ${
              isActive
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`
          }
        >
          Ropa
        </NavLink>
      </div>

      <h1 className="text-3xl font-extrabold text-slate-800 mb-6 text-center">
        {saludo} {idCategoria && `- ${idCategoria.toUpperCase()}`}
      </h1>

      {/* 3. Pasamos el estado de carga y la lista obtenida al componente envuelto */}
      <ListaProductosConCargador estaCargando={cargando} productos={productos} />
    </section>
  );
}