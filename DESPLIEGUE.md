# 🚀 Guía de Despliegue en Render.com

Esta guía te ayudará a desplegar tu API de Reservas Hoteleras en Render.com de forma gratuita.

## Preparación del Proyecto

### 1. Asegúrate de tener estos archivos

- ✅ `package.json` con el script de inicio
- ✅ `.gitignore` que excluya `node_modules` y `.env`
- ✅ Código funcionando localmente

### 2. Verifica tu package.json

Asegúrate de que tenga este script:

```json
{
  "scripts": {
    "start": "node server.js"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

### 3. Configura el puerto dinámico

En tu `server.js`, asegúrate de usar:

```javascript
const PORT = process.env.PORT || 3000;
```

## Pasos para Desplegar en Render

### Paso 1: Sube tu código a GitHub

```bash
# Inicializa git si no lo has hecho
git init

# Agrega todos los archivos
git add .

# Haz tu primer commit
git commit -m "Initial commit - Hotel Reservations API"

# Crea un repositorio en GitHub y conecta tu proyecto
git remote add origin https://github.com/TU-USUARIO/hotel-reservas-api.git

# Sube tu código
git push -u origin main
```

### Paso 2: Crear cuenta en Render

1. Ve a [https://render.com](https://render.com)
2. Regístrate con tu cuenta de GitHub
3. Autoriza a Render para acceder a tus repositorios

### Paso 3: Crear un nuevo Web Service

1. En el dashboard de Render, haz clic en **"New +"**
2. Selecciona **"Web Service"**
3. Conecta tu repositorio de GitHub
4. Busca y selecciona tu repositorio `hotel-reservas-api`

### Paso 4: Configurar el Web Service

Completa los siguientes campos:

**Name:** `hotel-reservas-api` (o el nombre que prefieras)

**Region:** Selecciona la región más cercana a ti

**Branch:** `main` (o tu rama principal)

**Root Directory:** Déjalo vacío (a menos que tu proyecto esté en una subcarpeta)

**Environment:** `Node`

**Build Command:** `npm install`

**Start Command:** `npm start`

**Plan:** Selecciona **"Free"**

### Paso 5: Variables de Entorno (Opcional)

Si necesitas agregar variables de entorno:

1. En la sección **"Environment Variables"**, haz clic en **"Add Environment Variable"**
2. Agrega las variables necesarias (por ejemplo, `PORT` ya está configurado automáticamente por Render)

### Paso 6: Desplegar

1. Haz clic en **"Create Web Service"**
2. Render comenzará a construir y desplegar tu aplicación
3. Este proceso puede tomar 2-5 minutos

### Paso 7: Verificar el Despliegue

Una vez completado el despliegue:

1. Render te proporcionará una URL como: `https://hotel-reservas-api.onrender.com`
2. Visita esa URL en tu navegador
3. Deberías ver el mensaje de bienvenida de tu API

## Probar tu API Desplegada

### Usando cURL

```bash
# Obtener información de la API
curl https://tu-app.onrender.com/

# Listar todas las reservas
curl https://tu-app.onrender.com/api/reservas

# Crear una nueva reserva
curl -X POST https://tu-app.onrender.com/api/reservas \
  -H "Content-Type: application/json" \
  -d '{
    "hotel": "Hotel Paraíso",
    "tipo_habitacion": "doble",
    "num_huespedes": 2,
    "nombre_huesped": "Test User",
    "email_huesped": "test@example.com",
    "fecha_inicio": "2023-12-01",
    "fecha_fin": "2023-12-05",
    "precio_por_noche": 100
  }'
```

### Usando Postman

1. Cambia la URL base de `http://localhost:3000` a `https://tu-app.onrender.com`
2. Prueba todos tus endpoints

## Actualizar tu Aplicación

Cada vez que hagas cambios:

```bash
# Haz tus cambios en el código
git add .
git commit -m "Descripción de los cambios"
git push origin main
```

Render detectará automáticamente los cambios y redesplegar tu aplicación.

## Monitoreo y Logs

### Ver los Logs

1. En el dashboard de Render, ve a tu servicio
2. Haz clic en la pestaña **"Logs"**
3. Aquí verás todos los logs de tu aplicación

### Verificar el Estado

- **Estado:** Muestra si tu servicio está activo o no
- **Deploy:** Muestra el historial de despliegues
- **Metrics:** Muestra uso de recursos (solo en planes pagos)

## Limitaciones del Plan Gratuito

⚠️ Ten en cuenta:

- **Spin Down:** Tu servicio se "dormirá" después de 15 minutos de inactividad
- **Primera Solicitud:** Puede tardar 30-60 segundos en "despertar"
- **Tiempo de Build:** Máximo 15 minutos
- **Rendimiento:** Recursos limitados (512 MB RAM)

## Mejores Prácticas

### 1. Agrega un Health Check

Agrega este endpoint en `server.js`:

```javascript
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});
```

### 2. Configura CORS apropiadamente

Para producción:

```javascript
const cors = require('cors');
const allowedOrigins = ['https://tu-frontend.com'];

app.use(cors({
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));
```

### 3. Agrega logging apropiado

```javascript
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});
```

## Solución de Problemas Comunes

### Error: Application failed to respond

**Solución:** Verifica que tu aplicación escuche en el puerto correcto:
```javascript
const PORT = process.env.PORT || 3000;
```

### Build Failed

**Solución:** 
- Verifica que todas las dependencias estén en `package.json`
- Revisa los logs de build en Render
- Asegúrate de que tu código compile localmente

### 502 Bad Gateway

**Solución:**
- Tu aplicación puede estar crasheando
- Revisa los logs en Render
- Verifica que no haya errores en el código

## Alternativas a Render

Si deseas explorar otras opciones de despliegue gratuito:

- **Railway.app** - Similar a Render, muy fácil de usar
- **Fly.io** - Buena opción con servidor más cercano
- **Cyclic.sh** - Específico para Node.js
- **Vercel** - Excelente para aplicaciones serverless

## Recursos Adicionales

- [Documentación de Render](https://render.com/docs)
- [Render Status](https://status.render.com/) - Verifica si hay problemas
- [Comunidad de Render](https://community.render.com/)

## Siguiente Paso: Base de Datos

Para hacer tu aplicación más robusta, considera:

1. Agregar una base de datos (MongoDB Atlas, PostgreSQL en Render)
2. Implementar autenticación
3. Agregar validación de datos más robusta
4. Implementar rate limiting

---

¡Felicidades! 🎉 Tu API ahora está disponible públicamente en Internet.
