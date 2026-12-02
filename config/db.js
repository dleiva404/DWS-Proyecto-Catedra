const mysql = require('mysql2');
require('dotenv').config();

// pool: si una conexion se cae, abre otra sola
const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    // las fechas se manejan en hora de El Salvador
    timezone: '-06:00'
});

// cada conexion nueva usa la hora de El Salvador
db.on('connection', (conexion) => {
    conexion.query("SET time_zone = '-06:00'");
});

// prueba de conexion al iniciar
db.getConnection((error, conexion) => {
    if (error) {
        console.log('error conectando a la base de datos:', error);
        return;
    }
    console.log('conectado a mysql exitosamente');
    conexion.release();
});

module.exports = db;