import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Car from "../components/Car";
import CityBackground from "../components/CityBackground";

export default function Home() {
  const navigate = useNavigate();
  const [isNight, setIsNight] = useState(false);

  useEffect(() => {
    const hour = new Date().getHours();
    setIsNight(hour >= 19 || hour < 6);
  }, []);

  return (
    <div
      className={`relative min-h-screen flex flex-col items-center justify-center transition-all duration-1000 ${
        isNight
          ? "bg-gradient-to-br from-indigo-900 via-purple-900 to-black"
          : "bg-gradient-to-br from-blue-200 via-sky-300 to-yellow-200"
      }`}
    >
      {/* Ciudad fondo */}
      <CityBackground isNight={isNight} />

      {/* Panel central */}
      <div className="relative z-10 bg-blue-400 p-10 rounded-3xl shadow-2xl text-center w-96 transition-all duration-500">

        <h1 className="text-3xl font-bold text-white mb-6">
          Registro Vehicular 🚗
        </h1>

        {/* Robot placeholder (lo animamos después) */}
        <div className="text-6xl mb-6 animate-bounce">
          🤖
        </div>

        <button
          onClick={() => navigate("/login")}
          className="w-full bg-white py-3 rounded-full text-gray-700 font-semibold shadow-md hover:shadow-xl hover:scale-105 transition-all mb-4"
        >
          Iniciar Sesión
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="w-full bg-gray-100 py-3 rounded-full text-gray-700 font-semibold shadow-md hover:shadow-xl hover:scale-105 transition-all"
        >
          Entrar
        </button>
      </div>

      {/* Carros abajo */}
      <div className="absolute bottom-10 flex gap-10 z-10">
        <Car isNight={isNight} />
        <Car isNight={isNight} />
        <Car isNight={isNight} />
      </div>
    </div>
  );
}