const mysql = require("mysql2");

const conexion = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT || 3306),

    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 5,
    idleTimeout: 60000,
    queueLimit: 0
});

// Comprobar conexión inicial
conexion.getConnection((err, connection) => {
    if (err) {
        console.error("Error de conexión MySQL:", err);
        return;
    }

    console.log("Pool de conexiones MySQL funcionando correctamente");
    connection.release();
});

module.exports = conexion;