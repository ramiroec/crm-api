// app.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

// Importar rutas
const cursosRoutes = require('./routes/cursos');
const alumnosRoutes = require('./routes/alumnos');
const mensajesRoutes = require('./routes/mensajes');
const { router: whatsappQRRouter } = require('./whatsappClient');

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Usar rutas
app.use('/api/cursos', cursosRoutes);
app.use('/api/alumnos', alumnosRoutes);
app.use('/api/mensajes', mensajesRoutes);
app.use('/api/whatsapp', whatsappQRRouter);

// Manejo de errores
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
