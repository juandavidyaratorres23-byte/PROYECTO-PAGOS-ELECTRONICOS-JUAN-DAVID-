const express = require('express');
const app = express();
const usuarioRoutes = require('./routes/usuario.routes');
const servicioRoutes = require('./routes/servicio.routes');
const pagoRoutes = require('./routes/pago.routes');

app.use(express.json());

// Rutas principales
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/servicios', servicioRoutes);
app.use('/api/pagos', pagoRoutes);

module.exports = app;
