import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function ModuloDivision() {
  // Estados para la calculadora
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);

  // Estados para ejercicios
  const [ejercicios, setEjercicios] = useState([]);
  const [respuestas, setRespuestas] = useState({});
  const [correctas, setCorrectas] = useState(0);

  // Generar ejercicios al azar al cargar
  useEffect(() => {
    generarEjercicios();
  }, []);

  // Genera 5 divisiones aleatorias
  const generarEjercicios = () => {
    let nuevos = [];
    for (let i = 0; i < 5; i++) {
      let divisor = Math.floor(Math.random() * 9) + 1; // evita cero
      let resultadoEsperado = Math.floor(Math.random() * 10) + 1;
      let dividendo = divisor * resultadoEsperado; // asegura división exacta
      nuevos.push({ dividendo, divisor, respuesta: resultadoEsperado });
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

  // Calcula división en la calculadora
  const calcular = () => {
    if (!isNaN(num1) && !isNaN(num2) && num1 !== "" && num2 !== "") {
      if (parseFloat(num2) === 0) {
        setResultado("Error: no se puede dividir entre 0");
      } else {
        setResultado(parseFloat(num1) / parseFloat(num2));
      }
    } else {
      setResultado("Error: ingrese números válidos");
    }
  };

  // Porcentaje para barra de progreso
  const progreso = (correctas / ejercicios.length) * 100;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Título */}
      <h1 className="text-3xl font-bold mb-4 text-purple-700">
        Módulo de División
      </h1>

      {/* Explicación */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">📚 Explicación</h2>
        <p className="text-gray-700">
          La <strong>división</strong> es una operación matemática que consiste en
          repartir o distribuir un número (dividendo) en partes iguales según
          indique otro número (divisor).  
          Ejemplo: 12 ÷ 3 significa repartir 12 en 3 grupos iguales, lo que da 4 en cada grupo.
        </p>
      </section>

      {/* Ejemplos */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">📝 Ejemplos</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>6 ÷ 2 = 3</li>
          <li>12 ÷ 4 = 3</li>
          <li>20 ÷ 5 = 4</li>
          <li>45 ÷ 9 = 5</li>
          <li>100 ÷ 10 = 10</li>
        </ul>
      </section>

      {/* Calculadora */}
      <section className="mb-6 bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">🧮 Calculadora de División</h2>
        <div className="flex gap-2 mb-2">
          <input
            type="number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            placeholder="Dividendo"
            className="border p-2 rounded w-32"
          />
          <span className="text-xl font-bold">÷</span>
          <input
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            placeholder="Divisor"
            className="border p-2 rounded w-32"
          />
          <button
            onClick={calcular}
            className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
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
              {ej.dividendo} ÷ {ej.divisor} =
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
