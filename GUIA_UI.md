# 🎨 Guía de la Interfaz UI

## 🌟 Características de la Interfaz

La interfaz web moderna incluye:

- ✨ **Diseño atractivo y profesional** con gradientes y animaciones
- 📊 **Dashboard de estadísticas** en tiempo real
- 📋 **Dos vistas**: Tarjetas (Cards) y Tabla
- 🔍 **Filtros avanzados** de búsqueda
- 📱 **Diseño responsive** para móviles y tablets
- ⚡ **Notificaciones toast** para feedback inmediato
- 🎯 **Formularios intuitivos** con validación

## 🚀 Cómo Usar la Interfaz

### 1. Acceder a la Aplicación

Una vez que el servidor esté corriendo (`npm start`), abre tu navegador en:

```
http://localhost:3000
```

### 2. Pantalla Principal

Al abrir la aplicación verás:

#### **Hero Section**
- Banner principal con el título y botón para crear nueva reserva

#### **Estadísticas**
4 tarjetas con información en tiempo real:
- 📊 Total de Reservas
- ✅ Reservas Confirmadas
- ⏰ Reservas Pendientes
- 💰 Ingresos Totales

### 3. Crear una Nueva Reserva

**Opción 1:** Haz clic en el botón azul grande "Nueva Reserva" en el hero section

**Opción 2:** Haz clic en "Nueva Reserva" en el menú de navegación

Se desplegará un formulario con los siguientes campos:
- 🏨 **Hotel** - Nombre del hotel
- 🛏️ **Tipo de Habitación** - Individual, Doble, Suite, etc.
- 👥 **Número de Huéspedes** - Cantidad de personas
- 👤 **Nombre del Huésped** - Nombre completo
- ✉️ **Email** - Correo electrónico
- 📞 **Teléfono** - Número de contacto (opcional)
- 📅 **Fecha de Entrada** - Check-in
- 📅 **Fecha de Salida** - Check-out
- 💵 **Precio por Noche** - Tarifa diaria

Haz clic en **"Crear Reserva"** para guardar.

### 4. Visualizar Reservas

Las reservas se muestran en dos vistas diferentes:

#### **Vista de Tarjetas (Cards)** 📇
- Diseño visual atractivo con tarjetas
- Toda la información visible de un vistazo
- Ideal para visualización general
- Botones de acción en cada tarjeta

#### **Vista de Tabla** 📊
- Formato compacto en tabla
- Fácil de escanear múltiples reservas
- Ideal para análisis detallado
- Headers fijos al hacer scroll

**Cambiar entre vistas:**
Usa los botones en la esquina superior derecha de la sección de reservas:
- 🔲 Ícono de cuadrícula = Vista de Cards
- 📋 Ícono de tabla = Vista de Tabla

### 5. Filtrar Reservas

Usa la sección de **"Filtrar Reservas"** para buscar:

**Filtros disponibles:**
- 🏨 **Hotel** - Buscar por nombre de hotel
- 🛏️ **Tipo de Habitación** - Filtrar por tipo
- ℹ️ **Estado** - Confirmada, Pendiente, Cancelada
- 📅 **Rango de Fechas** - Desde / Hasta

**Cómo usar:**
1. Completa uno o varios filtros
2. Haz clic en el botón **"🔍 Buscar"**
3. Para ver todas las reservas de nuevo, haz clic en **"🔄 Limpiar Filtros"**

### 6. Editar una Reserva

**Método 1 - Desde Cards:**
1. Encuentra la tarjeta de la reserva
2. Haz clic en el botón **"✏️ Editar"**

**Método 2 - Desde Tabla:**
1. Encuentra la fila de la reserva
2. Haz clic en el botón azul de editar

Se abrirá un **modal** (ventana emergente) con el formulario de edición:
- Puedes modificar: hotel, tipo de habitación, número de huéspedes, estado, fechas
- Haz clic en **"💾 Guardar Cambios"** para aplicar
- Haz clic en **"❌ Cancelar"** o en la X para cerrar sin guardar

### 7. Eliminar una Reserva

**⚠️ Acción Irreversible**

1. Encuentra la reserva (en cards o tabla)
2. Haz clic en el botón rojo **"🗑️ Eliminar"**
3. Confirma la acción en el diálogo que aparece
4. La reserva se eliminará permanentemente

### 8. Notificaciones

La aplicación muestra **notificaciones toast** en la esquina superior derecha:

- ✅ **Verde** - Acción exitosa (crear, editar, eliminar)
- ❌ **Rojo** - Error en la operación
- ℹ️ **Azul** - Información general

Las notificaciones desaparecen automáticamente después de 3 segundos.

## 🎨 Código de Colores

### Estados de Reserva:
- 🟢 **Verde claro** - Confirmada
- 🟡 **Amarillo** - Pendiente
- 🔴 **Rojo claro** - Cancelada

### Botones:
- 🔵 **Azul/Morado** - Acción principal (crear, editar, buscar)
- ⚪ **Gris** - Acción secundaria (cancelar, limpiar)
- 🔴 **Rojo** - Acción destructiva (eliminar)
- 🟢 **Verde** - Acción positiva (confirmar)

## 📱 Diseño Responsive

La interfaz se adapta automáticamente a diferentes tamaños de pantalla:

### 💻 Desktop (> 768px)
- Tarjetas en cuadrícula de 3-4 columnas
- Filtros en línea
- Navegación horizontal

### 📱 Tablet (481-768px)
- Tarjetas en 2 columnas
- Filtros apilados
- Navegación adaptada

### 📱 Móvil (< 480px)
- Tarjetas en 1 columna
- Filtros verticales
- Botones de ancho completo
- Menú vertical

## 🎯 Tips y Trucos

### Para una mejor experiencia:

1. **Usa filtros combinados** - Puedes combinar múltiples filtros para búsquedas específicas

2. **Cambia de vista** - Usa la vista de cards para visualización y la vista de tabla para análisis

3. **Aprovecha las animaciones** - Los elementos tienen hover effects para mejor feedback visual

4. **Observa las estadísticas** - Se actualizan automáticamente al crear/editar/eliminar reservas

5. **Revisa las notificaciones** - Te confirman que cada acción se completó exitosamente

## 🐛 Solución de Problemas

### La interfaz no carga
- ✅ Verifica que el servidor esté corriendo (`npm start`)
- ✅ Abre http://localhost:3000 en tu navegador
- ✅ Revisa la consola del navegador (F12) para errores

### No veo las reservas
- ✅ Verifica que el backend esté funcionando
- ✅ Comprueba la consola del navegador
- ✅ Intenta crear una nueva reserva

### Los estilos no se ven bien
- ✅ Asegúrate de que la carpeta `public` tenga los archivos CSS y JS
- ✅ Limpia la caché del navegador (Ctrl + F5)
- ✅ Verifica que Font Awesome esté cargando correctamente

### Los filtros no funcionan
- ✅ Verifica que el backend esté respondiendo
- ✅ Asegúrate de hacer clic en el botón "Buscar"
- ✅ Revisa la consola del navegador para errores de API

## 🛠️ Personalización

### Cambiar colores
Edita las variables CSS en `public/css/styles.css`:

```css
:root {
    --primary-color: #667eea;  /* Color principal */
    --secondary-color: #764ba2; /* Color secundario */
    --success-color: #43e97b;   /* Color de éxito */
    /* ... más colores */
}
```

### Cambiar textos
Los textos están en `public/index.html` y pueden editarse directamente.

### Modificar comportamiento
La lógica está en `public/js/app.js` y puede ser personalizada.

## 📸 Capturas de Pantalla

### Vista Desktop
- Hero section con banner atractivo
- Estadísticas en 4 columnas
- Formularios en grid de 3 columnas
- Tarjetas de reservas en cuadrícula

### Vista Móvil
- Todo apilado verticalmente
- Botones de ancho completo
- Navegación vertical
- Optimizada para touch

## 🎓 Mejoras Futuras

Ideas para expandir la UI:

1. **Calendario visual** - Ver reservas en un calendario mensual
2. **Gráficas** - Charts.js para visualizar estadísticas
3. **Modo oscuro** - Toggle para dark mode
4. **Búsqueda en tiempo real** - Filtros que se apliquen al escribir
5. **Exportar datos** - Descargar reservas en PDF o Excel
6. **Multiidioma** - Soporte para español e inglés
7. **Drag & drop** - Reorganizar reservas arrastrando
8. **Notificaciones push** - Alertas del navegador

---

¡Disfruta usando la interfaz! 🎉

Si tienes sugerencias o encuentras errores, no dudes en reportarlos.
