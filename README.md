# 🏨 API de Reservas Hoteleras

API REST para la gestión de reservas en hoteles con **interfaz web moderna y atractiva**. Proyecto desarrollado con Node.js y Express que implementa operaciones CRUD y filtros de búsqueda.

## 📋 Descripción

Este proyecto es una aplicación fullstack para la industria hotelera:
- **Backend:** API REST con Node.js y Express
- **Frontend:** Interfaz web moderna con HTML, CSS y JavaScript vanilla
- **Funcionalidades:** CRUD completo, filtros avanzados, estadísticas en tiempo real

## ✨ Características Principales

### Backend
- ✅ API RESTful con 10 endpoints
- ✅ Operaciones CRUD completas
- ✅ 6 filtros de búsqueda diferentes
- ✅ Validación de datos
- ✅ Cálculo automático de noches y precios
- ✅ Manejo robusto de errores

### Frontend (NEW! 🎉)
- 🎨 **Interfaz moderna y atractiva** con gradientes
- 📊 **Dashboard de estadísticas** en tiempo real
- 📋 **Dos vistas:** Tarjetas (Cards) y Tabla
- 🔍 **Filtros interactivos** de búsqueda
- 📱 **Diseño responsive** (móvil, tablet, desktop)
- ⚡ **Notificaciones toast** para feedback
- 🎯 **Formularios intuitivos** con validación
- 🌈 **Animaciones suaves** y efectos hover

## 🚀 Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **dotenv** - Gestión de variables de entorno
- **cors** - Manejo de CORS
- **Prettier** - Formateo de código

## 📁 Estructura del Proyecto

```
hotel-reservas/
├─ public/                  # Frontend (interfaz web)
│  ├─ css/
│  │  └─ styles.css        # Estilos modernos
│  ├─ js/
│  │  └─ app.js           # Lógica del frontend
│  └─ index.html          # Página principal
├─ controllers/
│  └─ reservas.controller.js
├─ routes/
│  └─ reservas.routes.js
├─ .env
├─ .prettierrc
├─ .gitignore
├─ README.md
├─ GUIA_UI.md             # Guía de la interfaz
├─ EJEMPLOS.md
├─ DESPLIEGUE.md
├─ MEJORAS.md
├─ package.json
├─ package-lock.json
├─ Postman_Collection.json
└─ server.js
```

## ⚙️ Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd hotel-reservas
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno:
Crea un archivo `.env` en la raíz del proyecto:
```
PORT=3000
```

4. Inicia el servidor:
```bash
# Modo producción
npm start

# Modo desarrollo (con nodemon)
npm run dev
```

5. Accede a la aplicación:
```
🌐 Interfaz Web: http://localhost:3000
📡 API REST: http://localhost:3000/api/reservas
```

## 🎨 Usando la Interfaz Web

### Acceso Rápido
Una vez iniciado el servidor, abre tu navegador en `http://localhost:3000` para acceder a la interfaz gráfica.

### Funcionalidades de la UI

1. **Dashboard de Estadísticas**
   - Total de reservas
   - Reservas confirmadas y pendientes
   - Ingresos totales

2. **Crear Nueva Reserva**
   - Clic en el botón "Nueva Reserva"
   - Completa el formulario
   - Guardado automático

3. **Ver Reservas**
   - **Vista de Tarjetas:** Diseño visual con cards
   - **Vista de Tabla:** Formato compacto de tabla
   - Cambio de vista con un clic

4. **Filtrar Reservas**
   - Por hotel, tipo de habitación, estado
   - Por rango de fechas
   - Filtros combinables

5. **Editar/Eliminar**
   - Botones de acción en cada reserva
   - Modal de edición rápida
   - Confirmación antes de eliminar

📖 **Guía Completa:** Lee `GUIA_UI.md` para detalles sobre todas las funcionalidades de la interfaz.



## 📡 Endpoints de la API

### Base URL
```
http://localhost:3000/api/reservas
```

### 1. Crear una Reserva
**POST** `/api/reservas`

**Body (JSON):**
```json
{
  "hotel": "Hotel Paraíso",
  "tipo_habitacion": "doble",
  "num_huespedes": 3,
  "nombre_huesped": "Juan Pérez",
  "email_huesped": "juan@example.com",
  "telefono_huesped": "+1234567890",
  "fecha_inicio": "2023-05-15",
  "fecha_fin": "2023-05-20",
  "precio_por_noche": 100
}
```

**Respuesta (201):**
```json
{
  "mensaje": "Reserva creada exitosamente",
  "reserva": {
    "id": 1,
    "hotel": "Hotel Paraíso",
    "tipo_habitacion": "doble",
    "num_huespedes": 3,
    "nombre_huesped": "Juan Pérez",
    "email_huesped": "juan@example.com",
    "telefono_huesped": "+1234567890",
    "fecha_inicio": "2023-05-15",
    "fecha_fin": "2023-05-20",
    "estado": "confirmada",
    "noches": 5,
    "precio_por_noche": 100,
    "precio_total": 500,
    "fecha_creacion": "2023-05-10T10:30:00.000Z"
  }
}
```

### 2. Obtener Todas las Reservas
**GET** `/api/reservas`

**Respuesta (200):**
```json
{
  "total": 3,
  "reservas": [...]
}
```

### 3. Obtener una Reserva Específica
**GET** `/api/reservas/:id`

**Ejemplo:** `/api/reservas/1`

**Respuesta (200):**
```json
{
  "reserva": {
    "id": 1,
    "hotel": "Hotel Paraíso",
    ...
  }
}
```

### 4. Actualizar una Reserva
**PUT** `/api/reservas/:id`

**Body (JSON):**
```json
{
  "tipo_habitacion": "suite familiar",
  "num_huespedes": 4
}
```

**Respuesta (200):**
```json
{
  "mensaje": "Reserva actualizada exitosamente",
  "reserva": {...}
}
```

### 5. Eliminar una Reserva
**DELETE** `/api/reservas/:id`

**Respuesta (200):**
```json
{
  "mensaje": "Reserva eliminada exitosamente",
  "reserva": {...}
}
```

## 🔍 Filtros de Búsqueda

### Filtrar por Hotel
**GET** `/api/reservas?hotel=Hotel Paraíso`

### Filtrar por Rango de Fechas
**GET** `/api/reservas?fecha_inicio=2023-12-24&fecha_fin=2023-12-31`

### Filtrar por Tipo de Habitación
**GET** `/api/reservas?tipo_habitacion=suite`

### Filtrar por Estado
**GET** `/api/reservas?estado=confirmada`

Valores posibles: `confirmada`, `pendiente`, `cancelada`

### Filtrar por Número de Huéspedes
**GET** `/api/reservas?num_huespedes=5`

Retorna reservas con el número especificado o más huéspedes.

### Combinación de Filtros
Los filtros pueden combinarse:
**GET** `/api/reservas?hotel=Hotel Paraíso&estado=confirmada&num_huespedes=2`

## 📊 Modelo de Datos

```javascript
{
  id: Number,                    // Generado automáticamente
  hotel: String,                 // Requerido
  tipo_habitacion: String,       // Requerido
  num_huespedes: Number,         // Requerido
  nombre_huesped: String,        // Requerido
  email_huesped: String,         // Requerido
  telefono_huesped: String,      // Opcional
  fecha_inicio: String,          // Requerido (formato: YYYY-MM-DD)
  fecha_fin: String,             // Requerido (formato: YYYY-MM-DD)
  estado: String,                // Auto: "confirmada"
  noches: Number,                // Calculado automáticamente
  precio_por_noche: Number,      // Opcional (default: 100)
  precio_total: Number,          // Calculado automáticamente
  fecha_creacion: String,        // Generado automáticamente
  fecha_actualizacion: String    // Generado al actualizar
}
```

## 🧪 Pruebas con Postman/Thunder Client

Puedes importar la siguiente colección para probar todos los endpoints:

1. **Crear Reserva:** POST http://localhost:3000/api/reservas
2. **Listar Todas:** GET http://localhost:3000/api/reservas
3. **Obtener por ID:** GET http://localhost:3000/api/reservas/1
4. **Actualizar:** PUT http://localhost:3000/api/reservas/1
5. **Eliminar:** DELETE http://localhost:3000/api/reservas/1
6. **Filtros:** GET http://localhost:3000/api/reservas?hotel=Hotel%20Paraíso

## 🎯 Características Implementadas

✅ Operaciones CRUD completas  
✅ 6 filtros de búsqueda diferentes  
✅ Validación de datos  
✅ Cálculo automático de noches y precios  
✅ Manejo de errores  
✅ Arquitectura MVC  
✅ Código limpio y documentado  
✅ Variables de entorno  

## 🤝 Contribución

Este es un proyecto educativo. Si deseas contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Notas

- Los datos se almacenan en memoria (se pierden al reiniciar el servidor)
- Para producción, considera implementar una base de datos (MongoDB, PostgreSQL, etc.)
- El ID se genera de forma secuencial automáticamente

## 👨‍💻 Autor

Proyecto desarrollado como parte del programa de aprendizaje fullstack.

## 📄 Licencia

ISC
