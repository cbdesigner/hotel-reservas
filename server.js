require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const reservasRoutes = require('./routes/reservas.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos (Frontend)
app.use(express.static(path.join(__dirname, 'public')));

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Bienvenido a la API de Reservas Hoteleras',
    version: '1.0.0',
    endpoints: {
      crear_reserva: 'POST /api/reservas',
      obtener_reservas: 'GET /api/reservas',
      obtener_reserva: 'GET /api/reservas/:id',
      actualizar_reserva: 'PUT /api/reservas/:id',
      eliminar_reserva: 'DELETE /api/reservas/:id',
    },
    filtros: {
      por_hotel: 'GET /api/reservas?hotel=NOMBRE_HOTEL',
      por_fechas: 'GET /api/reservas?fecha_inicio=YYYY-MM-DD&fecha_fin=YYYY-MM-DD',
      por_tipo_habitacion: 'GET /api/reservas?tipo_habitacion=TIPO',
      por_estado: 'GET /api/reservas?estado=ESTADO',
      por_num_huespedes: 'GET /api/reservas?num_huespedes=NUM',
    },
  });
});

// Rutas de la API
app.use('/api/reservas', reservasRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    ruta: req.originalUrl,
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Error interno del servidor',
    mensaje: err.message,
  });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📖 Documentación: http://localhost:${PORT}/`);
});

module.exports = app;
