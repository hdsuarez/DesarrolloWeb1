// src/pages/ModuloSuma.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

const ModuloSuma = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);

  const [progreso, setProgreso] = useState(0);
  const [aciertos, setAciertos] = useState(0);

  const [ejercicios, setEjercicios] = useState(() => generarEjercicios(5));
  const [respuestas, setRespuestas] = useState(() => Array(5).fill(""));

  function generarEjercicios(n = 5) {
    const lista = [];
    for (let i = 0; i < n; i++) {
      const a = Math.floor(Math.random() * 50) + 1;
      const b = Math.floor(Math.random() * 50) + 1;
      lista.push({ a, b, respuesta: a + b });
    }
    return lista;
  }

  const calcularSuma = () => {
    if (num1 === "" || num2 === "") return;
    setResultado(Number(num1) + Number(num2));
  };

  const verificarRespuestas = () => {
    let correctas = 0;
    ejercicios.forEach((ej, i) => {
      const valor = parseFloat(respuestas[i]);
      if (!Number.isNaN(valor) && valor === ej.respuesta) {
        correctas++;
      }
    });
    setAciertos(correctas);
    setProgreso(Math.round((correctas / ejercicios.length) * 100));
  };

  const nuevaRonda = () => {
    const nuevos = generarEjercicios(5);
    setEjercicios(nuevos);
    setRespuestas(Array(nuevos.length).fill(""));
    setAciertos(0);
    setProgreso(0);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Card contenedora */}
      <div className="bg-white shadow-lg rounded-2xl p-6">
        {/* Título */}
        <h1 className="text-3xl font-extrabold mb-3 text-green-700 flex items-center gap-2">
          🧮 Módulo: Suma
        </h1>
        <p className="mb-6 text-gray-700 leading-relaxed">
          La <strong>suma</strong> es una operación matemática que consiste en
          combinar o añadir dos o más números para obtener un total.
        </p>

        {/* Ejemplos */}
        <h2 className="text-xl font-semibold mb-3 text-gray-800">Ejemplos:</h2>
        <ul className="list-disc pl-6 mb-6 text-gray-600">
          <li>2 + 3 = 5</li>
          <li>10 + 15 = 25</li>
          <li>7 + 8 = 15</li>
          <li>25 + 30 = 55</li>
          <li>100 + 200 = 300</li>
        </ul>

        {/* Calculadora */}
        <h2 className="text-xl font-semibold mb-3 text-gray-800">Calculadora de Suma</h2>
        <div className="flex flex-wrap gap-3 mb-4">
          <input
            type="number"
            className="border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Número 1"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
          />
          <input
            type="number"
            className="border border-gray-300 p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Número 2"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />
          <button
            onClick={calcularSuma}
            className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg shadow"
          >
            Calcular
          </button>
        </div>
        {resultado !== null && (
          <p className="mb-6 text-lg font-medium text-gray-700">
            Resultado: <span className="font-bold text-green-700">{resultado}</span>
          </p>
        )}

        {/* Ejercicios */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold text-gray-800">Ejercicios Prácticos</h2>
          <button
            onClick={nuevaRonda}
            className="bg-gray-100 border px-3 py-1 rounded-lg hover:bg-gray-200"
          >
            🔄 Nueva ronda
          </button>
        </div>

        {ejercicios.map((ej, i) => (
          <div key={`ej-${i}`} className="mb-2 flex items-center gap-2">
            <span className="text-gray-700">{ej.a} + {ej.b} =</span>
            <input
              type="number"
              className="border border-gray-300 p-1 rounded-lg w-20 text-center focus:outline-none focus:ring-2 focus:ring-blue-300"
              value={respuestas[i]}
              onChange={(e) => {
                const nuevas = [...respuestas];
                nuevas[i] = e.target.value;
                setRespuestas(nuevas);
              }}
            />
          </div>
        ))}

        {/* Botón verificar */}
        <button
          onClick={verificarRespuestas}
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg mt-4 shadow"
        >
          Verificar
        </button>

        {/* Progreso */}
        <div className="mt-6">
          <p className="mb-1 text-gray-700">Progreso en el módulo de suma:</p>
          <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden">
            <div
              className="bg-green-500 h-5 transition-all duration-500"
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
          className="mt-6 inline-block text-blue-600 hover:text-blue-800 font-medium"
        >
          ⬅ Volver al dashboard
        </Link>
      </div>
    </div>
  );
};

export default ModuloSuma;
