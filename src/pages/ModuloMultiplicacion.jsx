import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function ModuloMultiplicacion() {
  // Estados para calculadora
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);

  // Estados para ejercicios
  const [ejercicios, setEjercicios] = useState([]);
  const [respuestas, setRespuestas] = useState({});
  const [correctas, setCorrectas] = useState(0);

  // Generar ejercicios al azar al montar el componente
  useEffect(() => {
    generarEjercicios();
  }, []);

  // Función para generar 5 ejercicios aleatorios
  const generarEjercicios = () => {
    let nuevos = [];
    for (let i = 0; i < 5; i++) {
      let a = Math.floor(Math.random() * 10) + 1;
      let b = Math.floor(Math.random() * 10) + 1;
      nuevos.push({ a, b, respuesta: a * b });
    }
    setEjercicios(nuevos);
    setRespuestas({});
    setCorrectas(0);
  };

  // Función para manejar respuestas
  const manejarRespuesta = (index, valor) => {
    setRespuestas({ ...respuestas, [index]: valor });
  };

  // Verificar cuántas respuestas son correctas
  const verificarRespuestas = () => {
    let aciertos = 0;
    ejercicios.forEach((ej, i) => {
      if (parseInt(respuestas[i]) === ej.respuesta) {
        aciertos++;
      }
    });
    setCorrectas(aciertos);
  };

  // Calcular multiplicación en la calculadora
  const calcular = () => {
    if (!isNaN(num1) && !isNaN(num2) && num1 !== "" && num2 !== "") {
      setResultado(parseFloat(num1) * parseFloat(num2));
    } else {
      setResultado("Error: ingrese números válidos");
    }
  };

  // Barra de progreso en porcentaje
  const progreso = (correctas / ejercicios.length) * 100;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Título */}
      <h1 className="text-3xl font-bold mb-4 text-blue-700">Módulo de Multiplicación</h1>

      {/* Explicación */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">📚 Explicación</h2>
        <p className="text-gray-700">
          La <strong>multiplicación</strong> es una operación matemática que consiste en sumar un número tantas veces como indique otro número.
          Por ejemplo, 3 × 4 significa sumar 3 cuatro veces: 3 + 3 + 3 + 3 = 12.
        </p>
      </section>

      {/* Ejemplos */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">📝 Ejemplos</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>2 × 3 = 6</li>
          <li>4 × 5 = 20</li>
          <li>6 × 7 = 42</li>
          <li>8 × 9 = 72</li>
          <li>10 × 10 = 100</li>
        </ul>
      </section>

      {/* Calculadora */}
      <section className="mb-6 bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">🧮 Calculadora de Multiplicación</h2>
        <div className="flex gap-2 mb-2">
          <input
            type="number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            placeholder="Número 1"
            className="border p-2 rounded w-24"
          />
          <span className="text-xl font-bold">×</span>
          <input
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            placeholder="Número 2"
            className="border p-2 rounded w-24"
          />
          <button
            onClick={calcular}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Calcular
          </button>
        </div>
        {resultado !== null && (
          <p className="mt-2 text-lg font-semibold">
            Resultado: {resultado}
          </p>
        )}
      </section>

      {/* Ejercicios */}
      <section className="mb-6 bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">🎯 Ejercicios Prácticos</h2>
        {ejercicios.map((ej, index) => (
          <div key={index} className="flex items-center gap-2 mb-2">
            <span className="w-24">{ej.a} × {ej.b} = </span>
            <input
              type="number"
              value={respuestas[index] || ""}
              onChange={(e) => manejarRespuesta(index, e.target.value)}
              className="border p-2 rounded w-24"
            />
          </div>
        ))}
        <button
          onClick={verificarRespuestas}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mt-2"
        >
          Verificar respuestas
        </button>
      </section>

      {/* Barra de progreso */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">📊 Progreso</h2>
        <div className="w-full bg-gray-300 rounded h-6">
          <div
            className="bg-green-500 h-6 rounded"
            style={{ width: `${progreso}%` }}
          ></div>
        </div>
        <p className="mt-1">{correctas} de {ejercicios.length} correctas</p>
      </section>

      {/* Botón para volver */}
      <Link
        to="/dashboard-estudiantes"
        className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
      >
        Volver al Dashboard
      </Link>
    </div>
  );
}
