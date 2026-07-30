import React from 'react';
import Cargador from '../components/Comun/Cargador';

// Higher-Order Component (HOC): Función que recibe un componente y devuelve uno nuevo mejorado
export const conCargador = (Componente) => {
  return function ComponenteConCargador({ estaCargando, ...propiedades }) {
    // Si la propiedad estaCargando es verdadera, renderiza el componente del spinner
    if (estaCargando) {
      return <Cargador />;
    }
    // Si ya terminó de cargar, renderiza el componente original pasándole sus propiedades (props)
    return <Componente {...propiedades} />;
  };
};