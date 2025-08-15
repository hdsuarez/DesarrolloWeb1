import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

/*
 LoginEstudiantes.jsx
 - Uses Firebase Auth (Email/Password)
 - On success saves a small 'user' object and role='student' in localStorage for simple usage
 - The AuthContext uses onAuthStateChanged to keep firebase session active
*/
export default function LoginEstudiantes() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      // store minimal info locally for UI (email + uid)
      localStorage.setItem("user", JSON.stringify({ email: userCredential.user.email, uid: userCredential.user.uid }));
      localStorage.setItem("role", "student"); // mark role
      setMsg("✅ Inicio de sesión correcto. Redirigiendo al Dashboard...");
      navigate("/dashboard-estudiantes");
    } catch (err) {
      setMsg(`❌ Error: ${err.message}`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow w-full max-w-sm">
        <h3 className="text-xl font-semibold mb-4">Login — Estudiantes</h3>
        {msg && <p className="mb-3">{msg}</p>}
        <label className="block mb-1">Correo</label>
        <input type="email" className="w-full p-2 border rounded mb-3" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <label className="block mb-1">Contraseña</label>
        <input type="password" className="w-full p-2 border rounded mb-4" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Iniciar sesión</button>
      </form>
    </div>
  );
}
