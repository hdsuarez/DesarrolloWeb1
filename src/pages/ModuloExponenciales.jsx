import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function ModuloExponenciales() {
  // Estados para la calculadora
  const [base, setBase] = useState("");
  const [exponente, setExponente] = useState("");
  const [resultado, setResultado] = useState(null);

  // Estados para ejercicios
  const [ejercicios, setEjercicios] = useState([]);
  const [respuestas, setRespuestas] = useState({});
  const [correctas, setCorrectas] = useState(0);

  // Generar ejercicios al azar al cargar
  useEffect(() => {
    generarEjercicios();
  }, []);

  // Genera 5 potencias aleatorias
  const generarEjercicios = () => {
    let nuevos = [];
    for (let i = 0; i < 5; i++) {
      let baseRandom = Math.floor(Math.random() * 5) + 2; // bases pequeñas
      let expRandom = Math.floor(Math.random() * 3) + 2; // exponentes pequeños
      let resultadoEsperado = Math.pow(baseRandom, expRandom);
      nuevos.push({ base: baseRandom, exponente: expRandom, respuesta: resultadoEsperado });
    }
    setEjercicios(nuevos);
    setRespuestas({});
    setCorrectas(0);
  };

  // Maneja cambios en las respuestas
  const manejarRespuesta = (index, valor) => {
    setRespuestas({ ...respuestas, [index]: valor });
  };

  // Verifica cuántas respuestas son correctas
  const verificarRespuestas = () => {
    let aciertos = 0;
    ejercicios.forEach((ej, i) => {
      if (parseInt(respuestas[i]) === ej.respuesta) {
        aciertos++;
      }
    });
    setCorrectas(aciertos);
  };

  // Calcula potencias en la calculadora
  const calcular = () => {
    if (!isNaN(base) && !isNaN(exponente) && base !== "" && exponente !== "") {
      setResultado(Math.pow(parseFloat(base), parseFloat(exponente)));
    } else {
      setResultado("Error: ingrese números válidos");
    }
  };

  // Porcentaje para barra de progreso
  const progreso = (correctas / ejercicios.length) * 100;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Título */}
      <h1 className="text-3xl font-bold mb-4 text-indigo-700">
        Módulo de Exponentes
      </h1>

      {/* Explicación */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">📚 Explicación</h2>
        <p className="text-gray-700">
          La <strong>potenciación</strong> es una operación matemática que consiste 
          en multiplicar un número (llamado <em>base</em>) por sí mismo tantas veces 
          como lo indique otro número (llamado <em>exponente</em>).  
          Ejemplo: 2<sup>3</sup> significa 2 × 2 × 2 = 8.
        </p>
      </section>

      {/* Ejemplos */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">📝 Ejemplos</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>2<sup>3</sup> = 8</li>
          <li>3<sup>2</sup> = 9</li>
          <li>5<sup>3</sup> = 125</li>
          <li>10<sup>2</sup> = 100</li>
          <li>4<sup>4</sup> = 256</li>
        </ul>
      </section>

      {/* Calculadora */}
      <section className="mb-6 bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">🧮 Calculadora de Potencias</h2>
        <div className="flex gap-2 mb-2 items-center">
          <input
            type="number"
            value={base}
            onChange={(e) => setBase(e.target.value)}
            placeholder="Base"
            className="border p-2 rounded w-32"
          />
          <span className="text-xl font-bold">^</span>
          <input
            type="number"
            value={exponente}
            onChange={(e) => setExponente(e.target.value)}
            placeholder="Exponente"
            className="border p-2 rounded w-32"
          />
          <button
            onClick={calcular}
            className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600"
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
            <span className="w-28">
              {ej.base}
              <sup>{ej.exponente}</sup> =
            </span>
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
        <p className="mt-1">
          {correctas} de {ejercicios.length} correctas
        </p>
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
