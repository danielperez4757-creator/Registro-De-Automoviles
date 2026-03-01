const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root", // tu contraseña real
  database: "registro_vehicular",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

console.log("🔥 MySQL conectado correctamente");

module.exports = pool;