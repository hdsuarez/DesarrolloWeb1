// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/*
 ProtectedRoute: checks either Firebase user (for students) or localStorage role.
 - allowedRoles: array of roles that are allowed to access the route (e.g. ['student'])
 - If Firebase user exists and allowedRoles includes 'student', allow access.
 - Otherwise, check localStorage role (set by Prof/Admin login or student login as backup).
*/

export default function ProtectedRoute({ children, allowedRoles = ['student'] }) {
  const { user, loading } = useAuth();

  if (loading) {
    // while auth status is resolving, render a loader or nothing
    return <div className="min-h-screen flex items-center justify-center">Cargando sesión...</div>;
  }

  // If Firebase user exists and 'student' is allowed, allow access
  if (user && allowedRoles.includes('student')) {
    return children;
  }

  // fallback: check role stored in localStorage (for prof/admin or simple sessions)
  const role = localStorage.getItem('role'); // 'student' | 'prof' | 'admin' or null
  if (role && allowedRoles.includes(role)) {
    return children;
  }

  // not authorized
  return <Navigate to="/login-estudiantes" replace />;
}
