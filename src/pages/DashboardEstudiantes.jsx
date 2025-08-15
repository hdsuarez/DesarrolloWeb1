import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/*
  DashboardEstudiantes:
  - Muestra el nombre/correo del usuario autenticado (de Firebase o localStorage).
  - Lista las tarjetas de los módulos con enlaces directos a cada ruta.
  - Incluye botón de "Cerrar sesión" que limpia sesión y redirige al login.
*/
export default function DashboardEstudiantes() {
  const navigate = useNavigate();
  const { user, logout } = useAuth(); // Usuario desde Firebase (o null si no hay sesión)

  // Intentamos obtener datos del usuario desde localStorage en caso de que no estén en Firebase
  const raw = localStorage.getItem("user");
  const localUser = raw ? JSON.parse(raw) : null;

  // Determinar qué email mostrar
  const displayEmail =
    (user && user.email) || (localUser && localUser.email) || "Usuario";

  // Función para cerrar sesión
  const handleLogout = () => {
    logout(); // Limpia la sesión de Firebase + datos de localStorage
    navigate("/login-estudiantes"); // Redirige al login
  };

  /*
    Lista de módulos:
    - nombre: Texto visible en la tarjeta
    - ruta: La ruta exacta que queremos abrir al hacer clic
    - color: Color de fondo de la tarjeta (Tailwind)
  */
  const modulos = [
    { nombre: "Suma", ruta: "/modulo-suma", color: "bg-green-200" },
    { nombre: "Resta", ruta: "/modulo-resta", color: "bg-red-200" },
    { nombre: "Multiplicación", ruta: "/modulo-multiplicacion", color: "bg-blue-200" },
    { nombre: "División", ruta: "/modulo-division", color: "bg-yellow-200" },
    { nombre: "Exponenciales", ruta: "/modulo-exponenciales", color: "bg-purple-200" },
    { nombre: "Radicales", ruta: "/modulo-radicales", color: "bg-pink-200" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Encabezado con bienvenida y botón de cierre de sesión */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Bienvenido, {displayEmail}</h1>
        <div className="flex items-center gap-4">
          {/* Link para ir al inicio */}
          <Link to="/" className="text-sm text-blue-600 hover:underline">
            Inicio
          </Link>
          {/* Botón de cierre de sesión */}
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      {/* Grid de tarjetas de módulos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {modulos.map((m) => (
          <Link
            key={m.ruta}
            to={m.ruta} // 👈 Aquí se asegura que la tarjeta lleve a su módulo específico
            className={`${m.color} p-6 rounded-xl shadow-md hover:scale-105 transition-transform`}
          >
            <h2 className="text-xl font-semibold">{m.nombre}</h2>
            <p className="text-gray-700 mt-2">
              Acceder al módulo de {m.nombre.toLowerCase()}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
