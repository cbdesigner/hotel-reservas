// Base de datos en memoria (estructura de datos)
let reservas = [
  {
    id: 1,
    hotel: 'Hotel Paraíso',
    tipo_habitacion: 'doble',
    num_huespedes: 3,
    nombre_huesped: 'Juan Pérez',
    email_huesped: 'juan@example.com',
    telefono_huesped: '+1234567890',
    fecha_inicio: '2023-05-15',
    fecha_fin: '2023-05-20',
    estado: 'confirmada',
    noches: 5,
    precio_por_noche: 100,
    precio_total: 500,
    fecha_creacion: new Date().toISOString(),
  },
  {
    id: 2,
    hotel: 'Hotel Mar Azul',
    tipo_habitacion: 'suite',
    num_huespedes: 2,
    nombre_huesped: 'María García',
    email_huesped: 'maria@example.com',
    telefono_huesped: '+0987654321',
    fecha_inicio: '2023-12-24',
    fecha_fin: '2023-12-31',
    estado: 'confirmada',
    noches: 7,
    precio_por_noche: 250,
    precio_total: 1750,
    fecha_creacion: new Date().toISOString(),
  },
  {
    id: 3,
    hotel: 'Hotel Paraíso',
    tipo_habitacion: 'suite de lujo',
    num_huespedes: 4,
    nombre_huesped: 'Carlos López',
    email_huesped: 'carlos@example.com',
    telefono_huesped: '+1122334455',
    fecha_inicio: '2023-06-10',
    fecha_fin: '2023-06-15',
    estado: 'pendiente',
    noches: 5,
    precio_por_noche: 350,
    precio_total: 1750,
    fecha_creacion: new Date().toISOString(),
  },
];

let nextId = 4;

// Función auxiliar para calcular noches
const calcularNoches = (fechaInicio, fechaFin) => {
  const inicio = new Date(fechaInicio);
  const fin = new Date(fechaFin);
  const diferencia = fin - inicio;
  return Math.ceil(diferencia / (1000 * 60 * 60 * 24));
};

// Función auxiliar para validar fechas
const validarFechas = (fechaInicio, fechaFin) => {
  const inicio = new Date(fechaInicio);
  const fin = new Date(fechaFin);
  return inicio < fin;
};

// Crear una nueva reserva
const crearReserva = (req, res) => {
  try {
    const {
      hotel,
      tipo_habitacion,
      num_huespedes,
      nombre_huesped,
      email_huesped,
      telefono_huesped,
      fecha_inicio,
      fecha_fin,
      precio_por_noche,
    } = req.body;

    // Validaciones
    if (
      !hotel ||
      !tipo_habitacion ||
      !num_huespedes ||
      !nombre_huesped ||
      !email_huesped ||
      !fecha_inicio ||
      !fecha_fin
    ) {
      return res.status(400).json({
        error: 'Faltan campos obligatorios',
        campos_requeridos: [
          'hotel',
          'tipo_habitacion',
          'num_huespedes',
          'nombre_huesped',
          'email_huesped',
          'fecha_inicio',
          'fecha_fin',
        ],
      });
    }

    if (!validarFechas(fecha_inicio, fecha_fin)) {
      return res.status(400).json({
        error: 'La fecha de inicio debe ser anterior a la fecha de fin',
      });
    }

    // Calcular noches y precio total
    const noches = calcularNoches(fecha_inicio, fecha_fin);
    const precioNoche = precio_por_noche || 100; // Precio por defecto
    const precio_total = noches * precioNoche;

    const nuevaReserva = {
      id: nextId++,
      hotel,
      tipo_habitacion,
      num_huespedes: parseInt(num_huespedes),
      nombre_huesped,
      email_huesped,
      telefono_huesped: telefono_huesped || '',
      fecha_inicio,
      fecha_fin,
      estado: 'confirmada',
      noches,
      precio_por_noche: precioNoche,
      precio_total,
      fecha_creacion: new Date().toISOString(),
    };

    reservas.push(nuevaReserva);

    res.status(201).json({
      mensaje: 'Reserva creada exitosamente',
      reserva: nuevaReserva,
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al crear la reserva',
      detalle: error.message,
    });
  }
};

// Obtener todas las reservas con filtros opcionales
const obtenerReservas = (req, res) => {
  try {
    const { hotel, fecha_inicio, fecha_fin, tipo_habitacion, estado, num_huespedes } = req.query;

    let reservasFiltradas = [...reservas];

    // Filtro por hotel
    if (hotel) {
      reservasFiltradas = reservasFiltradas.filter(
        (r) => r.hotel.toLowerCase().includes(hotel.toLowerCase())
      );
    }

    // Filtro por rango de fechas
    if (fecha_inicio && fecha_fin) {
      reservasFiltradas = reservasFiltradas.filter((r) => {
        const reservaInicio = new Date(r.fecha_inicio);
        const reservaFin = new Date(r.fecha_fin);
        const filtroInicio = new Date(fecha_inicio);
        const filtroFin = new Date(fecha_fin);

        return (
          (reservaInicio >= filtroInicio && reservaInicio <= filtroFin) ||
          (reservaFin >= filtroInicio && reservaFin <= filtroFin) ||
          (reservaInicio <= filtroInicio && reservaFin >= filtroFin)
        );
      });
    }

    // Filtro por tipo de habitación
    if (tipo_habitacion) {
      reservasFiltradas = reservasFiltradas.filter(
        (r) => r.tipo_habitacion.toLowerCase() === tipo_habitacion.toLowerCase()
      );
    }

    // Filtro por estado
    if (estado) {
      reservasFiltradas = reservasFiltradas.filter(
        (r) => r.estado.toLowerCase() === estado.toLowerCase()
      );
    }

    // Filtro por número de huéspedes
    if (num_huespedes) {
      reservasFiltradas = reservasFiltradas.filter(
        (r) => r.num_huespedes >= parseInt(num_huespedes)
      );
    }

    res.json({
      total: reservasFiltradas.length,
      reservas: reservasFiltradas,
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al obtener las reservas',
      detalle: error.message,
    });
  }
};

// Obtener una reserva por ID
const obtenerReservaPorId = (req, res) => {
  try {
    const { id } = req.params;
    const reserva = reservas.find((r) => r.id === parseInt(id));

    if (!reserva) {
      return res.status(404).json({
        error: 'Reserva no encontrada',
        id: parseInt(id),
      });
    }

    res.json({
      reserva,
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al obtener la reserva',
      detalle: error.message,
    });
  }
};

// Actualizar una reserva
const actualizarReserva = (req, res) => {
  try {
    const { id } = req.params;
    const datosActualizados = req.body;

    const indice = reservas.findIndex((r) => r.id === parseInt(id));

    if (indice === -1) {
      return res.status(404).json({
        error: 'Reserva no encontrada',
        id: parseInt(id),
      });
    }

    // Validar fechas si se están actualizando
    if (datosActualizados.fecha_inicio && datosActualizados.fecha_fin) {
      if (!validarFechas(datosActualizados.fecha_inicio, datosActualizados.fecha_fin)) {
        return res.status(400).json({
          error: 'La fecha de inicio debe ser anterior a la fecha de fin',
        });
      }
    }

    // Recalcular noches y precio total si cambian las fechas o el precio
    const fechaInicio = datosActualizados.fecha_inicio || reservas[indice].fecha_inicio;
    const fechaFin = datosActualizados.fecha_fin || reservas[indice].fecha_fin;
    const precioNoche = datosActualizados.precio_por_noche || reservas[indice].precio_por_noche;

    const noches = calcularNoches(fechaInicio, fechaFin);
    const precio_total = noches * precioNoche;

    // Actualizar la reserva
    reservas[indice] = {
      ...reservas[indice],
      ...datosActualizados,
      id: parseInt(id), // Mantener el ID original
      noches,
      precio_total,
      fecha_actualizacion: new Date().toISOString(),
    };

    res.json({
      mensaje: 'Reserva actualizada exitosamente',
      reserva: reservas[indice],
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al actualizar la reserva',
      detalle: error.message,
    });
  }
};

// Eliminar una reserva
const eliminarReserva = (req, res) => {
  try {
    const { id } = req.params;
    const indice = reservas.findIndex((r) => r.id === parseInt(id));

    if (indice === -1) {
      return res.status(404).json({
        error: 'Reserva no encontrada',
        id: parseInt(id),
      });
    }

    const reservaEliminada = reservas.splice(indice, 1)[0];

    res.json({
      mensaje: 'Reserva eliminada exitosamente',
      reserva: reservaEliminada,
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al eliminar la reserva',
      detalle: error.message,
    });
  }
};

module.exports = {
  crearReserva,
  obtenerReservas,
  obtenerReservaPorId,
  actualizarReserva,
  eliminarReserva,
};
