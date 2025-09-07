const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Crea la base de datos en un archivo 'database.db'
const dbPath = path.resolve(__dirname, 'database.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("Error al abrir la base de datos: " + err.message);
    } else {
        console.log("Conexión a la base de datos SQLite3 exitosa.");
        // Crea la tabla 'items' si no existe
        db.run(`CREATE TABLE IF NOT EXISTS items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT
        )`, (err) => {
            if (err) {
                console.error("Error al crear la tabla: " + err.message);
            }
        });
    }
});

module.exports = db;