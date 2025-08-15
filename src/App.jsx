import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// 📄 Páginas principales
import Portada from "./pages/Portada";
import Roles from "./pages/Roles";

// 📄 Login para cada tipo de usuario
import LoginEstudiantes from "./pages/LoginEstudiantes";
import LoginProfesores from "./pages/LoginProfesores";
import LoginAdmin from "./pages/LoginAdmin";

// 📄 Dashboard y módulos de estudiantes
import DashboardEstudiantes from "./pages/DashboardEstudiantes";
import ModuloSuma from "./pages/ModuloSuma";
import ModuloResta from "./pages/ModuloResta";
import ModuloMultiplicacion from "./pages/ModuloMultiplicacion"; // ⬅ Nuevo
import ModuloDivision from "./pages/ModuloDivision";             // ⬅ Nuevo
import ModuloExponenciales from "./pages/ModuloExponenciales";   // ⬅ Nuevo
import ModuloRadicales from "./pages/ModuloRadicales";           // ⬅ Nuevo

// 🔒 Componente para proteger rutas según roles
import ProtectedRoute from "./components/ProtectedRoute";

/*
  App.jsx
  ----------
  - Define todas las rutas de la aplicación.
  - Usa <ProtectedRoute> para restringir acceso según el rol.
  - Si un usuario no está autorizado, se le redirige automáticamente.
*/
export default function App() {
  return (
    <Routes>
      {/* Portada y selección de roles */}
      <Route path="/" element={<Portada />} />
      <Route path="/roles" element={<Roles />} />

      {/* Login para cada tipo de usuario */}
      <Route path="/login-estudiantes" element={<LoginEstudiantes />} />
      <Route path="/login-profesores" element={<LoginProfesores />} />
      <Route path="/login-admin" element={<LoginAdmin />} />

      {/* Dashboard protegido: accesible a cualquier usuario logueado */}
      <Route
        path="/dashboard-estudiantes"
        element={
          <ProtectedRoute allowedRoles={["student", "prof", "admin"]}>
            <DashboardEstudiantes />
          </ProtectedRoute>
        }
      />

      {/* Módulos para estudiantes */}
      <Route
        path="/modulo-suma"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <ModuloSuma />
          </ProtectedRoute>
        }
      />

      <Route
        path="/modulo-resta"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <ModuloResta />
          </ProtectedRoute>
        }
      />

      {/* 🔹 Nuevos módulos (asegúrate de crear estos componentes en /pages) */}
      <Route
        path="/modulo-multiplicacion"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <ModuloMultiplicacion />
          </ProtectedRoute>
        }
      />

      <Route
        path="/modulo-division"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <ModuloDivision />
          </ProtectedRoute>
        }
      />

      <Route
        path="/modulo-exponenciales"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <ModuloExponenciales />
          </ProtectedRoute>
        }
      />

      <Route
        path="/modulo-radicales"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <ModuloRadicales />
          </ProtectedRoute>
        }
      />

      {/* Cualquier ruta no reconocida redirige a la portada */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
