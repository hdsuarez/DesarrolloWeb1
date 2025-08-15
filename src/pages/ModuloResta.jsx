// src/pages/ModuloResta.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

const ModuloResta = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);
  const [progreso, setProgreso] = useState(0);
  const [aciertos, setAciertos] = useState(0);
  const [ejercicios, setEjercicios] = useState(() => generarEjercicios(5));
  const [respuestas, setRespuestas] = useState(() => Array(5).fill(""));

  function generarEjercicios(n = 5) {
    return Array.from({ length: n }, () => {
      const a = Math.floor(Math.random() * 50) + 1;
      const b = Math.floor(Math.random() * a);
      return { a, b, respuesta: a - b };
    });
  }

  const calcularResta = () => {
    if (num1 === "" || num2 === "") return;
    setResultado(Number(num1) - Number(num2));
  };

  const verificarRespuestas = () => {
    let correctas = ejercicios.filter(
      (ej, i) => Number(respuestas[i]) === ej.respuesta
    ).length;
    setAciertos(correctas);
    setProgreso(Math.round((correctas / ejercicios.length) * 100));
  };

  const nuevaRonda = () => {
    const nuevos = generarEjercicios(5);
    setEjercicios(nuevos);
    setRespuestas(Array(5).fill(""));
    setAciertos(0);
    setProgreso(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6">
      {/* Título */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h1 className="text-3xl font-bold text-blue-600 mb-2">➖ Módulo: Resta</h1>
        <p className="text-gray-700">
          La <strong>resta</strong> es una operación matemática que consiste en
          quitar una cantidad de otra.
        </p>
      </div>

      {/* Ejemplos */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-blue-500 mb-4">📘 Ejemplos</h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-1">
          <li>5 - 3 = 2</li>
          <li>15 - 10 = 5</li>
          <li>20 - 7 = 13</li>
          <li>50 - 25 = 25</li>
          <li>100 - 30 = 70</li>
        </ul>
      </div>

      {/* Calculadora */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-blue-500 mb-4">🖩 Calculadora de Resta</h2>
        <div className="flex flex-wrap gap-3 mb-4">
          <input
            type="number"
            className="border p-2 rounded w-28"
            placeholder="Número 1"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
          />
          <input
            type="number"
            className="border p-2 rounded w-28"
            placeholder="Número 2"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />
          <button
            onClick={calcularResta}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
          >
            Calcular
          </button>
        </div>
        {resultado !== null && (
          <p className="text-lg font-semibold text-gray-800">
            Resultado: <span className="text-green-600">{resultado}</span>
          </p>
        )}
      </div>

      {/* Ejercicios prácticos */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-blue-500">✏️ Ejercicios Prácticos</h2>
          <button
            onClick={nuevaRonda}
            className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded"
          >
            🔄 Nueva ronda
          </button>
        </div>

        {ejercicios.map((ej, i) => (
          <div key={i} className="mb-2 flex items-center gap-2">
            <span className="font-medium">{ej.a} - {ej.b} =</span>
            <input
              type="number"
              className="border p-1 rounded w-20"
              value={respuestas[i]}
              onChange={(e) => {
                const nuevas = [...respuestas];
                nuevas[i] = e.target.value;
                setRespuestas(nuevas);
              }}
            />
          </div>
        ))}

        <button
          onClick={verificarRespuestas}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded mt-3"
        >
          Verificar
        </button>
      </div>

      {/* Progreso */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <p className="mb-2 font-medium text-gray-700">📊 Progreso del módulo</p>
        <div className="w-full bg-gray-200 rounded h-4 overflow-hidden">
          <div
            className="bg-green-500 h-4 transition-all duration-500"
            style={{ width: `${progreso}%` }}
          />
        </div>
        <p className="mt-2 text-gray-700">
          Aciertos: <strong>{aciertos}</strong> de {ejercicios.length} —{" "}
          <strong>{progreso}%</strong>
        </p>
      </div>

      {/* Volver */}
      <Link
        to="/DashboardEstudiantes"
        className="inline-block bg-blue-100 hover:bg-blue-200 text-blue-600 px-4 py-2 rounded"
      >
        ⬅ Volver al dashboard
      </Link>
    </div>
  );
};

export default ModuloResta;
