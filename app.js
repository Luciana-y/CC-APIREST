const express = require('express');
const app = express();
const routes = require('./routes');
const PORT = process.env.PORT || 3000;

// Middleware para parsear el cuerpo de las solicitudes JSON
app.use(express.json());

// Montar las rutas
app.use('/api', routes);

// Mensaje de bienvenida
app.get('/', (req, res) => {
    res.send('Bienvenido a la API REST de prueba.');
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor de API REST escuchando en http://localhost:${PORT}`);
});