// ==========================================
// 1. IMPORTACIONES
// ==========================================
// Traemos React y los Hooks necesarios de la librería core
import React, { useState, useEffect, useRef } from 'react';

// Importamos nuestros componentes reutilizables desde sus archivos individuales
import Card from "./components/Card";
import ListItem from "./components/ListItem";

function App() {
  // ==========================================
  // 2. ESTADOS LOCALES (useState)
  // ==========================================
  
  // 'users': Almacena la lista de usuarios. Inicia como un array vacío [].
  // 'setUsers': Función para actualizar la lista y provocar un re-render de la vista.
  const [users, setUsers] = useState([]);

  // 'loading': Controla si los datos todavía se están "descargando".
  // Inicia en 'true' para mostrar el spinner apenas abre la app.
  const [loading, setLoading] = useState(true);

  // ==========================================
  // 3. REFERENCIAS AL DOM (useRef)
  // ==========================================
  
  // 'inputRef': Guarda un enlace directo al nodo del <input> en el DOM real.
  // Permite ejecutar funciones nativas del navegador (como .focus()) sin re-renderizar todo.
  const inputRef = useRef(null);

  // ==========================================
  // 4. EFECTOS Y CARGA ASÍNCRONA (useEffect)
  // ==========================================
  
  useEffect(() => {
    // Simulamos una petición HTTP / API asíncrona mediante una Promesa
    const fetchUsers = new Promise((resolve) => {
      setTimeout(() => {
        // 'resolve' entrega el array de datos simulados tras 2 segundos (2000 ms)
        resolve([
          { id: 1, name: 'Ana Pérez', email: 'ana.perez@example.com' },
          { id: 2, name: 'Luis Gómez', email: 'luis.gomez@example.com' },
          { id: 3, name: 'María López', email: 'maria.lopez@example.com' },
        ]);
      }, 2000);
    });

    // Consumimos la promesa una vez que se resuelve
    fetchUsers.then((data) => {
      setUsers(data);      // Guardamos el array recibido en el estado
      setLoading(false);   // Ocultamos el mensaje/spinner de carga

      // MANIPULACIÓN DEL DOM CON useRef:
      // Verificamos que el input exista y le colocamos el foco (cursor) automáticamente
      if (inputRef.current) {
        inputRef.current.focus();
      }
    });
  }, []); // <-- [] vacío: Asegura que useEffect se ejecute SOLO UNA VEZ al montar el componente.

  // ==========================================
  // 5. ESTRUCTURA VISUAL Y RENDERIZADO (JSX)
  // ==========================================
  
  return (
    // Contenedor principal estilizado con Tailwind CSS (pantalla completa, fondo oscuro y centrado)
    <div className="min-h-screen bg-slate-900 p-6 flex items-center justify-center">
      
      {/* Usamos el componente Card importado pasándole la prop 'title' */}
      <Card title="Lista de Usuarios">
        
        {/* Input de búsqueda vinculado a la referencia inputRef */}
        <input
          ref={inputRef}
          type="text"
          placeholder="Buscar usuario..."
          className="w-full px-4 py-2 mb-4 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-slate-400"
        />

        {/* 
          RENDERIZADO CONDICIONAL (Operador Ternario):
          Sintaxis: condición ? (si es true) : (si es false)
        */}
        {loading ? (
          // SI 'loading' ES TRUE: Muestra el spinner de carga animado
          <div className="flex items-center justify-center py-6 text-slate-500 gap-2">
            <svg className="animate-spin h-5 w-5 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Cargando usuarios...</span>
          </div>
        ) : (
          // SI 'loading' ES FALSE: Muestra la lista cargada
          <ul className="divide-y divide-slate-100">
            {/* 
              RENDERIZADO DE LISTAS DINÁMICAS:
              .map() recorre el array 'users' y transforma cada objeto JS en JSX.
            */}
            {users.map((user) => (
              // Prop 'key': Clave única indispensable para que React identifique cada ítem.
              // Prop 'user': Le pasa el objeto completo al componente hijo ListItem.
              <ListItem key={user.id} user={user} />
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

// Exportamos App para que index.js / main.jsx pueda renderizarlo en el DOM principal
export default App;