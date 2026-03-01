const db = require("../config/db");

// ===============================
// Crear vehículo
// ===============================
const crearVehiculo = async (req, res) => {
  try {
    const { tipo, placas, modelo, color, espacio } = req.body;
    const usuario_id = req.user.id; // viene del token

    if (!tipo || !placas) {
      return res.status(400).json({ 
        message: "Tipo y placas son obligatorios" 
      });
    }

    const query = `
      INSERT INTO vehiculos 
      (tipo, placas, modelo, color, hora_entrada, espacio, usuario_id)
      VALUES (?, ?, ?, ?, NOW(), ?, ?)
    `;

    await db.execute(query, [
      tipo,
      placas,
      modelo,
      color,
      espacio,
      usuario_id
    ]);

    res.status(201).json({
      message: "Vehículo registrado correctamente 🚗"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      message: "Error al registrar vehículo" 
    });
  }
};

// ===============================
// Obtener vehículos del usuario logueado
// ===============================
const obtenerMisVehiculos = async (req, res) => {
  try {
    const usuario_id = req.user.id;

    const [rows] = await db.execute(
      "SELECT * FROM vehiculos WHERE usuario_id = ?",
      [usuario_id]
    );

    res.json(rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      message: "Error al obtener vehículos" 
    });
  }
};

// ===============================
// Marcar vehículo como salido
// ===============================
const marcarSalida = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario_id = req.user.id;

    // Verificar que el vehículo exista y pertenezca al usuario
    const [vehiculos] = await db.execute(
      "SELECT * FROM vehiculos WHERE id = ? AND usuario_id = ?",
      [id, usuario_id]
    );

    if (vehiculos.length === 0) {
      return res.status(404).json({ 
        message: "Vehículo no encontrado" 
      });
    }

    if (vehiculos[0].estado === "salio") {
      return res.status(400).json({ 
        message: "El vehículo ya salió" 
      });
    }

    // Actualizar estado y hora_salida
    await db.execute(
      "UPDATE vehiculos SET estado = 'salio', hora_salida = NOW() WHERE id = ?",
      [id]
    );

    res.json({ 
      message: "Vehículo marcado como salido 🚗" 
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      message: "Error del servidor" 
    });
  }
};

module.exports = {
  crearVehiculo,
  obtenerMisVehiculos,
  marcarSalida
};