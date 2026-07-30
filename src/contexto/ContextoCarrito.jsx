import { createContext, useState } from 'react';

// Creamos el Contexto que servirá como canal global de datos
export const ContextoCarrito = createContext();

// Proveedor del contexto que envolverá a toda la aplicación
export const ProveedorCarrito = ({ children }) => {
  // Estado que almacena la lista de productos agregados al carrito
  const [carrito, setCarrito] = useState([]);

  // Función para agregar un producto al carrito
  const agregarProducto = (producto, cantidad) => {
    if (estaEnCarrito(producto.id)) {
      // Si el producto ya existe, actualizamos su cantidad sumando la nueva
      setCarrito(
        carrito.map((prod) =>
          prod.id === producto.id
            ? { ...prod, cantidad: prod.cantidad + cantidad }
            : prod
        )
      );
    } else {
      // Si es un producto nuevo, lo agregamos al arreglo conservando sus datos y añadiendo la cantidad
      setCarrito([...carrito, { ...producto, cantidad }]);
    }
  };

  // Elimina un producto individual del carrito según su ID
  const eliminarProducto = (idProducto) => {
    setCarrito(carrito.filter((prod) => prod.id !== idProducto));
  };

  // Vacía el carrito por completo reinstaurando un arreglo vacío
  const vaciarCarrito = () => {
    setCarrito([]);
  };

  // Comprueba si un producto ya se encuentra en el carrito (retorna true o false)
  const estaEnCarrito = (idProducto) => {
    return carrito.some((prod) => prod.id === idProducto);
  };

  // Calcula la cantidad total de unidades sumadas de todos los productos
  const cantidadTotal = () => {
    return carrito.reduce((acumulador, prod) => acumulador + prod.cantidad, 0);
  };

  // Calcula el precio total acumulado de la compra
  const precioTotal = () => {
    return carrito.reduce((acumulador, prod) => acumulador + prod.precio * prod.cantidad, 0);
  };

  return (
    // Proveemos los datos y funciones a través del valor del Contexto
    <ContextoCarrito.Provider
      value={{
        carrito,
        agregarProducto,
        eliminarProducto,
        vaciarCarrito,
        cantidadTotal,
        precioTotal
      }}
    >
      {children}
    </ContextoCarrito.Provider>
  );
};