import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/*
 Simple Professors login (mock): stores role='prof' in localStorage then navigates to dashboard.
 This is intentionally simple for the prototype. You can replace with Firebase auth later.
*/
export default function LoginProfesores() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handle = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify({ email }));
    localStorage.setItem("role", "prof");
    navigate("/dashboard-estudiantes");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 p-6">
      <form onSubmit={handle} className="bg-white p-6 rounded-lg shadow w-full max-w-sm">
        <h3 className="text-xl font-semibold mb-4">Login — Profesores (mock)</h3>
        <label className="block mb-1">Correo</label>
        <input type="email" className="w-full p-2 border rounded mb-3" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">Entrar</button>
      </form>
    </div>
  );
}
