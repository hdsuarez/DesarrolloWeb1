import { Link } from "react-router-dom";

export default function Portada() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-400 to-purple-600 text-white p-6">
      <h1 className="text-4xl font-bold mb-4">Proyecto Final</h1>
      <p className="mb-8 max-w-xl text-center">Desarrollo Web con Enfasis en Inteligencia Artificial.</p>
      <Link to="/roles" className="bg-white text-blue-600 px-6 py-3 rounded-full shadow hover:scale-105 transition">
        Acceder
      </Link>
    </div>
  );
}
