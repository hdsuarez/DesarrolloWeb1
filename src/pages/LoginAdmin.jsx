import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/*
 Simple Admin login (mock): stores role='admin' then navigates to dashboard.
*/
export default function LoginAdmin() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handle = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify({ email }));
    localStorage.setItem("role", "admin");
    navigate("/dashboard-estudiantes");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50 p-6">
      <form onSubmit={handle} className="bg-white p-6 rounded-lg shadow w-full max-w-sm">
        <h3 className="text-xl font-semibold mb-4">Login — Admin (mock)</h3>
        <label className="block mb-1">Correo</label>
        <input type="email" className="w-full p-2 border rounded mb-3" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <button type="submit" className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700">Entrar</button>
      </form>
    </div>
  );
}
