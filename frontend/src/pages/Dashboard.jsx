import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [vehiculos, setVehiculos] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetch("http://localhost:3000/api/vehiculos", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setVehiculos(data))
      .catch(err => console.error(err));

  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-purple-300 p-10">
      
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard 🚗</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Cerrar sesión
        </button>
      </div>

      <button
        onClick={() => navigate("/agregar-vehiculo")}
        className="bg-blue-500 text-white px-6 py-3 rounded-xl mb-6 hover:scale-105 transition"
      >
        ➕ Agregar Vehículo
      </button>

      <div className="bg-white p-6 rounded-2xl shadow-xl">
        <h2 className="text-xl font-semibold mb-4">Mis Vehículos</h2>

        {vehiculos.length === 0 ? (
          <p>No tienes vehículos registrados</p>
        ) : (
          vehiculos.map((v) => (
            <div
              key={v.id}
              className="border p-4 mb-3 rounded-lg flex justify-between"
            >
              <div>
                <p><strong>{v.tipo}</strong> - {v.placas}</p>
                <p>{v.modelo} - {v.color}</p>
                <p>Estado: {v.estado}</p>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}