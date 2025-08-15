import { Link } from "react-router-dom";

export default function Roles() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h2 className="text-3xl font-bold mb-6">Selecciona tu rol</h2>
      <div className="flex flex-col gap-4">
        <Link to="/login-estudiantes" className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-center">Estudiantes</Link>
        <Link to="/login-profesores" className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 text-center">Profesores</Link>
        <Link to="/login-admin" className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 text-center">Admin</Link>
      </div>
    </div>
  );
}
