import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function ModuloRadicales() {
  // Estados para la calculadora
  const [numero, setNumero] = useState("");
  const [indice, setIndice] = useState("");
  const [resultado, setResultado] = useState(null);

  // Estados para ejercicios
  const [ejercicios, setEjercicios] = useState([]);
  const [respuestas, setRespuestas] = useState({});
  const [correctas, setCorrectas] = useState(0);

  // Generar ejercicios al cargar
  useEffect(() => {
    generarEjercicios();
  }, []);

  // Genera 5 radicales aleatorios
  const generarEjercicios = () => {
    let nuevos = [];
    for (let i = 0; i < 5; i++) {
      let indiceRandom = Math.floor(Math.random() * 2) + 2; // índice 2 o 3
      let numeroRandom;
      let resultadoEsperado;

      if (indiceRandom === 2) {
        // raíz cuadrada exacta
        let base = Math.floor(Math.random() * 10) + 2;
        numeroRandom = base * base;
        resultadoEsperado = base;
      } else {
        // raíz cúbica exacta
        let base = Math.floor(Math.random() * 5) + 2;
        numeroRandom = base * base * base;
        resultadoEsperado = base;
      }

      nuevos.push({ numero: numeroRandom, indice: indiceRandom, respuesta: resultadoEsperado });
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

  // Calcula radicales en la calculadora
  const calcular = () => {
    if (!isNaN(numero) && !isNaN(indice) && numero !== "" && indice !== "" && indice > 0) {
      setResultado(Math.pow(parseFloat(numero), 1 / parseFloat(indice)));
    } else {
      setResultado("Error: ingrese valores válidos");
    }
  };

  // Porcentaje para barra de progreso
  const progreso = (correctas / ejercicios.length) * 100;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Título */}
      <h1 className="text-3xl font-bold mb-4 text-indigo-700">
        Módulo de Radicales
      </h1>

      {/* Explicación */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">📚 Explicación</h2>
        <p className="text-gray-700">
          Un <strong>radical</strong> es una operación matemática que consiste en encontrar un número que,
          elevado a un <em>índice</em>, produce el número dado.  
          Ejemplo: √9 = 3 porque 3 × 3 = 9, y ∛8 = 2 porque 2 × 2 × 2 = 8.
        </p>
      </section>

      {/* Ejemplos */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">📝 Ejemplos</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>√4 = 2</li>
          <li>√9 = 3</li>
          <li>√16 = 4</li>
          <li>∛8 = 2</li>
          <li>∛27 = 3</li>
        </ul>
      </section>

      {/* Calculadora */}
      <section className="mb-6 bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">🧮 Calculadora de Radicales</h2>
        <div className="flex gap-2 mb-2 items-center">
          <input
            type="number"
            value={indice}
            onChange={(e) => setIndice(e.target.value)}
            placeholder="Índice (ej. 2)"
            className="border p-2 rounded w-32"
          />
          <span className="text-xl font-bold">√</span>
          <input
            type="number"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            placeholder="Número"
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
              {ej.indice === 2 ? "√" : `∛`} {ej.numero} =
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
