const mysql = require("mysql2");

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAMEE,
    port: Number(process.env.DB_PORT || 3006),
      ssl: { rejectUnauthorized: false }


    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 5,
    idleTimeout: 30000,
    queueLimit: 0
});

// Verificar conexión
db.getConnection((err, connection) => {
    if (err) {
        console.error("Error conectando a MySQL:", err);
        return;
    }

    console.log("Conexión MySQL establecida correctamente");
    connection.release();
});

module.exports = db;

