const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/verifyToken");

const {
  crearVehiculo,
  obtenerMisVehiculos,
  marcarSalida
} = require("../controllers/vehiculos.controller");

// Crear vehículo
router.post("/", verifyToken, crearVehiculo);

// Obtener mis vehículos
router.get("/", verifyToken, obtenerMisVehiculos);

// Marcar vehículo como salido
router.put("/:id/salida", verifyToken, marcarSalida);

module.exports = router;