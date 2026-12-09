const mysql = require("mysql2");

const conexion = mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "calculadoras_ambientales",
    port: Number(process.env.DB_PORT) || 3311
});

conexion.connect(err => {
    if (err) {
        console.error("Error al conectar con la base de datos:", err);
        process.exit(1);
    }

    console.log("Base de datos conectada");
});

module.exports = conexion;