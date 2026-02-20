# 📝 Ejemplos de Uso de la API

## Comandos cURL para probar la API

### 1. Crear una nueva reserva

```bash
curl -X POST http://localhost:3000/api/reservas \
  -H "Content-Type: application/json" \
  -d '{
    "hotel": "Hotel Paraíso",
    "tipo_habitacion": "doble",
    "num_huespedes": 3,
    "nombre_huesped": "Juan Pérez",
    "email_huesped": "juan@example.com",
    "telefono_huesped": "+1234567890",
    "fecha_inicio": "2023-05-15",
    "fecha_fin": "2023-05-20",
    "precio_por_noche": 100
  }'
```

### 2. Obtener todas las reservas

```bash
curl http://localhost:3000/api/reservas
```

### 3. Obtener una reserva específica

```bash
curl http://localhost:3000/api/reservas/1
```

### 4. Actualizar una reserva

```bash
curl -X PUT http://localhost:3000/api/reservas/1 \
  -H "Content-Type: application/json" \
  -d '{
    "tipo_habitacion": "suite familiar",
    "num_huespedes": 4
  }'
```

### 5. Eliminar una reserva

```bash
curl -X DELETE http://localhost:3000/api/reservas/1
```

## Ejemplos de Filtros

### Filtrar por hotel

```bash
curl "http://localhost:3000/api/reservas?hotel=Hotel%20Paraíso"
```

### Filtrar por rango de fechas

```bash
curl "http://localhost:3000/api/reservas?fecha_inicio=2023-12-24&fecha_fin=2023-12-31"
```

### Filtrar por tipo de habitación

```bash
curl "http://localhost:3000/api/reservas?tipo_habitacion=suite"
```

### Filtrar por estado

```bash
curl "http://localhost:3000/api/reservas?estado=confirmada"
```

### Filtrar por número de huéspedes

```bash
curl "http://localhost:3000/api/reservas?num_huespedes=5"
```

### Combinación de filtros

```bash
curl "http://localhost:3000/api/reservas?hotel=Hotel%20Paraíso&estado=confirmada&num_huespedes=2"
```

## Casos de Uso Detallados

### Caso 1: Reserva familiar para vacaciones

**Escenario:** Una familia de 4 personas quiere reservar una suite en el Hotel Mar Azul del 1 al 7 de agosto.

```bash
curl -X POST http://localhost:3000/api/reservas \
  -H "Content-Type: application/json" \
  -d '{
    "hotel": "Hotel Mar Azul",
    "tipo_habitacion": "suite familiar",
    "num_huespedes": 4,
    "nombre_huesped": "Ana Martínez",
    "email_huesped": "ana.martinez@example.com",
    "telefono_huesped": "+1555123456",
    "fecha_inicio": "2023-08-01",
    "fecha_fin": "2023-08-07",
    "precio_por_noche": 200
  }'
```

### Caso 2: Reserva de negocios individual

**Escenario:** Un ejecutivo necesita una habitación simple por 2 noches.

```bash
curl -X POST http://localhost:3000/api/reservas \
  -H "Content-Type: application/json" \
  -d '{
    "hotel": "Hotel Business Center",
    "tipo_habitacion": "individual",
    "num_huespedes": 1,
    "nombre_huesped": "Roberto Sánchez",
    "email_huesped": "roberto.s@company.com",
    "telefono_huesped": "+1555987654",
    "fecha_inicio": "2023-06-15",
    "fecha_fin": "2023-06-17",
    "precio_por_noche": 120
  }'
```

### Caso 3: Buscar disponibilidad para evento

**Escenario:** El gerente del hotel necesita ver todas las reservas confirmadas para la semana de Navidad.

```bash
curl "http://localhost:3000/api/reservas?fecha_inicio=2023-12-24&fecha_fin=2023-12-31&estado=confirmada"
```

### Caso 4: Actualizar reserva por cambio de planes

**Escenario:** Un huésped necesita extender su estadía 2 días más.

```bash
curl -X PUT http://localhost:3000/api/reservas/1 \
  -H "Content-Type: application/json" \
  -d '{
    "fecha_fin": "2023-05-22"
  }'
```

### Caso 5: Cancelar reserva

**Escenario:** Un cliente cancela su reserva debido a un imprevisto.

```bash
curl -X DELETE http://localhost:3000/api/reservas/2
```

## Datos de Prueba

### Reservas de ejemplo para poblar la base de datos

```bash
# Reserva 1: Familia en vacaciones
curl -X POST http://localhost:3000/api/reservas \
  -H "Content-Type: application/json" \
  -d '{
    "hotel": "Hotel Playa del Sol",
    "tipo_habitacion": "suite",
    "num_huespedes": 5,
    "nombre_huesped": "Pedro Ramírez",
    "email_huesped": "pedro@example.com",
    "fecha_inicio": "2023-07-15",
    "fecha_fin": "2023-07-22",
    "precio_por_noche": 180
  }'

# Reserva 2: Pareja en luna de miel
curl -X POST http://localhost:3000/api/reservas \
  -H "Content-Type: application/json" \
  -d '{
    "hotel": "Hotel Romántico",
    "tipo_habitacion": "suite de lujo",
    "num_huespedes": 2,
    "nombre_huesped": "Laura y Diego",
    "email_huesped": "laura.diego@example.com",
    "fecha_inicio": "2023-09-01",
    "fecha_fin": "2023-09-08",
    "precio_por_noche": 350
  }'

# Reserva 3: Grupo de amigos
curl -X POST http://localhost:3000/api/reservas \
  -H "Content-Type: application/json" \
  -d '{
    "hotel": "Hotel Aventura",
    "tipo_habitacion": "doble",
    "num_huespedes": 6,
    "nombre_huesped": "Grupo Los Aventureros",
    "email_huesped": "aventureros@example.com",
    "fecha_inicio": "2023-10-10",
    "fecha_fin": "2023-10-13",
    "precio_por_noche": 90
  }'
```

## Códigos de Estado HTTP

- **200 OK**: Operación exitosa (GET, PUT, DELETE)
- **201 Created**: Reserva creada exitosamente (POST)
- **400 Bad Request**: Datos inválidos o faltantes
- **404 Not Found**: Reserva no encontrada
- **500 Internal Server Error**: Error del servidor

## Tips para Pruebas

1. **Usa variables de entorno en Postman**: Crea una variable `baseUrl` con valor `http://localhost:3000`

2. **Guarda los IDs**: Después de crear una reserva, guarda el ID para usarlo en las operaciones UPDATE y DELETE

3. **Prueba validaciones**: Intenta crear una reserva sin campos requeridos para ver el manejo de errores

4. **Prueba filtros combinados**: Experimenta combinando múltiples filtros para ver cómo trabajan juntos

5. **Verifica cálculos automáticos**: Observa cómo se calculan automáticamente las noches y el precio total
