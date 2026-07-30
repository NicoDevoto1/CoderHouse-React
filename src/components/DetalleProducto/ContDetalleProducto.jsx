import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { baseDeDatos } from '../../firebase/configuracion';
import DetalleProducto from './DetalleProducto';
import Cargador from '../Comun/Cargador';

export default function ContenedorDetalleProducto() {
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Leemos el parámetro 'idItem' que proviene de la ruta
  const { idItem } = useParams();

  useEffect(() => {
    setCargando(true);

    // Creamos una referencia a un documento específico dentro de la colección 'productos'
    const referenciaDocumento = doc(baseDeDatos, 'productos', idItem);

    // Petición asíncrona para traer solo ese documento
    getDoc(referenciaDocumento)
      .then((snapshot) => {
        if (snapshot.exists()) {
          // Si el documento existe en Firebase, guardamos sus datos
          setProducto({ id: snapshot.id, ...snapshot.data() });
        } else {
          setProducto(null);
        }
      })
      .catch((error) => console.error("Error al obtener detalle:", error))
      .finally(() => setCargando(false));
  }, [idItem]);

  if (cargando) return <Cargador />;
  if (!producto) return <p className="text-center text-red-500 py-10">Producto no encontrado.</p>;

  return <DetalleProducto producto={producto} />;
}