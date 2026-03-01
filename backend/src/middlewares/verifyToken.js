const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    // Leer header correctamente
    const authHeader = req.get("Authorization");

    if (!authHeader) {
      return res.status(401).json({ message: "Token no proporcionado" });
    }

    // Validar formato Bearer
    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Formato de token inválido" });
    }

    const token = authHeader.substring(7); // Quita "Bearer "

    const decoded = jwt.verify(token, "secreto_super_seguro");

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
};

module.exports = verifyToken;