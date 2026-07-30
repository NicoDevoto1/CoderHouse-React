import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { baseDeDatos } from '../../firebase/configuracion';
import ListaProductos from './ListaProductos';
import { conCargador } from '../../hoc/conCargador';

// Decoramos el componente de presentación con nuestro HOC de carga
const ListaProductosConCargador = conCargador(ListaProductos);

export default function ContenedorListaProductos({ saludo }) {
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
    const consulta = idCategoria
      ? query(referenciaProductos, where('categoria', '==', idCategoria))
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

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold text-slate-800 mb-6 text-center">
        {saludo} {idCategoria && `- ${idCategoria.toUpperCase()}`}
      </h1>
      {/* Pasamos el estado de carga y la lista obtenida al componente envuelto */}
      <ListaProductosConCargador estaCargando={cargando} productos={productos} />
    </section>
  );
}