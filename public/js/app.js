// Configuración de la API
const API_URL = 'http://localhost:3000/api/reservas';

// Estado de la aplicación
let reservas = [];
let currentView = 'cards';

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    cargarReservas();
    inicializarFormularios();
    configurarFiltros();
});

// ===== Funciones de API =====

async function cargarReservas(filtros = {}) {
    try {
        let url = API_URL;
        const params = new URLSearchParams();
        
        if (filtros.hotel) params.append('hotel', filtros.hotel);
        if (filtros.tipo_habitacion) params.append('tipo_habitacion', filtros.tipo_habitacion);
        if (filtros.estado) params.append('estado', filtros.estado);
        if (filtros.fecha_inicio) params.append('fecha_inicio', filtros.fecha_inicio);
        if (filtros.fecha_fin) params.append('fecha_fin', filtros.fecha_fin);
        
        if (params.toString()) {
            url += '?' + params.toString();
        }
        
        const response = await fetch(url);
        const data = await response.json();
        
        reservas = data.reservas || [];
        renderizarReservas();
        actualizarEstadisticas();
    } catch (error) {
        console.error('Error al cargar reservas:', error);
        mostrarToast('Error al cargar las reservas', 'error');
    }
}

async function crearReserva(datos) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datos),
        });
        
        const data = await response.json();
        
        if (response.ok) {
            mostrarToast('Reserva creada exitosamente', 'success');
            cargarReservas();
            hideNewReservationForm();
            document.getElementById('nueva-reserva-form').reset();
        } else {
            mostrarToast(data.error || 'Error al crear la reserva', 'error');
        }
    } catch (error) {
        console.error('Error al crear reserva:', error);
        mostrarToast('Error al crear la reserva', 'error');
    }
}

async function actualizarReserva(id, datos) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datos),
        });
        
        const data = await response.json();
        
        if (response.ok) {
            mostrarToast('Reserva actualizada exitosamente', 'success');
            cargarReservas();
            closeEditModal();
        } else {
            mostrarToast(data.error || 'Error al actualizar la reserva', 'error');
        }
    } catch (error) {
        console.error('Error al actualizar reserva:', error);
        mostrarToast('Error al actualizar la reserva', 'error');
    }
}

async function eliminarReserva(id) {
    if (!confirm('¿Estás seguro de que quieres eliminar esta reserva?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        });
        
        if (response.ok) {
            mostrarToast('Reserva eliminada exitosamente', 'success');
            cargarReservas();
        } else {
            mostrarToast('Error al eliminar la reserva', 'error');
        }
    } catch (error) {
        console.error('Error al eliminar reserva:', error);
        mostrarToast('Error al eliminar la reserva', 'error');
    }
}

// ===== Funciones de Renderizado =====

function renderizarReservas() {
    if (currentView === 'cards') {
        renderizarCards();
    } else {
        renderizarTabla();
    }
    
    // Mostrar mensaje si no hay reservas
    const noReservations = document.getElementById('no-reservations');
    if (reservas.length === 0) {
        noReservations.style.display = 'block';
        document.getElementById('cards-view').style.display = 'none';
        document.getElementById('table-view').style.display = 'none';
    } else {
        noReservations.style.display = 'none';
    }
}

function renderizarCards() {
    const container = document.getElementById('cards-view');
    container.innerHTML = '';
    
    reservas.forEach(reserva => {
        const card = crearTarjetaReserva(reserva);
        container.appendChild(card);
    });
}

function renderizarTabla() {
    const tbody = document.getElementById('table-body');
    tbody.innerHTML = '';
    
    reservas.forEach(reserva => {
        const row = crearFilaTabla(reserva);
        tbody.appendChild(row);
    });
}

function crearTarjetaReserva(reserva) {
    const card = document.createElement('div');
    card.className = 'reservation-card';
    
    card.innerHTML = `
        <div class="card-header">
            <h3 class="card-title">${reserva.hotel}</h3>
            <span class="card-id">#${reserva.id}</span>
        </div>
        <div class="card-body">
            <div class="card-detail">
                <i class="fas fa-user"></i>
                <span><strong>${reserva.nombre_huesped}</strong></span>
            </div>
            <div class="card-detail">
                <i class="fas fa-envelope"></i>
                <span>${reserva.email_huesped}</span>
            </div>
            <div class="card-detail">
                <i class="fas fa-bed"></i>
                <span>${capitalizar(reserva.tipo_habitacion)}</span>
            </div>
            <div class="card-detail">
                <i class="fas fa-users"></i>
                <span>${reserva.num_huespedes} huésped(es)</span>
            </div>
            <div class="card-detail">
                <i class="fas fa-calendar"></i>
                <span>${formatearFecha(reserva.fecha_inicio)} - ${formatearFecha(reserva.fecha_fin)}</span>
            </div>
            <div class="card-detail">
                <i class="fas fa-moon"></i>
                <span>${reserva.noches} noche(s)</span>
            </div>
            <div class="card-detail">
                <i class="fas fa-info-circle"></i>
                <span class="status-badge status-${reserva.estado}">${capitalizar(reserva.estado)}</span>
            </div>
            <div class="card-price">
                $${reserva.precio_total.toLocaleString()}
            </div>
        </div>
        <div class="card-footer">
            <button class="btn btn-primary btn-small" onclick="editarReserva(${reserva.id})">
                <i class="fas fa-edit"></i> Editar
            </button>
            <button class="btn btn-danger btn-small" onclick="eliminarReserva(${reserva.id})">
                <i class="fas fa-trash"></i> Eliminar
            </button>
        </div>
    `;
    
    return card;
}

function crearFilaTabla(reserva) {
    const tr = document.createElement('tr');
    
    tr.innerHTML = `
        <td>#${reserva.id}</td>
        <td>${reserva.hotel}</td>
        <td>${reserva.nombre_huesped}</td>
        <td>${capitalizar(reserva.tipo_habitacion)}</td>
        <td>${formatearFecha(reserva.fecha_inicio)}</td>
        <td>${formatearFecha(reserva.fecha_fin)}</td>
        <td>${reserva.num_huespedes}</td>
        <td><span class="status-badge status-${reserva.estado}">${capitalizar(reserva.estado)}</span></td>
        <td><strong>$${reserva.precio_total.toLocaleString()}</strong></td>
        <td class="table-actions">
            <button class="btn btn-primary btn-small" onclick="editarReserva(${reserva.id})">
                <i class="fas fa-edit"></i>
            </button>
            <button class="btn btn-danger btn-small" onclick="eliminarReserva(${reserva.id})">
                <i class="fas fa-trash"></i>
            </button>
        </td>
    `;
    
    return tr;
}

function actualizarEstadisticas() {
    const total = reservas.length;
    const confirmadas = reservas.filter(r => r.estado === 'confirmada').length;
    const pendientes = reservas.filter(r => r.estado === 'pendiente').length;
    const ingresos = reservas.reduce((sum, r) => sum + r.precio_total, 0);
    
    document.getElementById('total-reservas').textContent = total;
    document.getElementById('reservas-confirmadas').textContent = confirmadas;
    document.getElementById('reservas-pendientes').textContent = pendientes;
    document.getElementById('ingresos-totales').textContent = `$${ingresos.toLocaleString()}`;
}

// ===== Funciones de Formularios =====

function inicializarFormularios() {
    // Formulario de nueva reserva
    document.getElementById('nueva-reserva-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const datos = Object.fromEntries(formData.entries());
        
        // Convertir num_huespedes a número
        datos.num_huespedes = parseInt(datos.num_huespedes);
        datos.precio_por_noche = parseFloat(datos.precio_por_noche);
        
        await crearReserva(datos);
    });
    
    // Formulario de edición
    document.getElementById('edit-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const id = document.getElementById('edit-id').value;
        const datos = {
            hotel: document.getElementById('edit-hotel').value,
            tipo_habitacion: document.getElementById('edit-tipo_habitacion').value,
            num_huespedes: parseInt(document.getElementById('edit-num_huespedes').value),
            estado: document.getElementById('edit-estado').value,
            fecha_inicio: document.getElementById('edit-fecha_inicio').value,
            fecha_fin: document.getElementById('edit-fecha_fin').value,
        };
        
        await actualizarReserva(id, datos);
    });
    
    // Configurar fecha mínima para los inputs de fecha
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('fecha_inicio').setAttribute('min', today);
    document.getElementById('fecha_fin').setAttribute('min', today);
}

function configurarFiltros() {
    // Los filtros se aplicarán cuando se haga clic en el botón de buscar
    // Ver función aplicarFiltros()
}

// ===== Funciones de UI =====

function showNewReservationForm() {
    document.getElementById('nueva-reserva-section').style.display = 'block';
    document.getElementById('nueva-reserva-section').scrollIntoView({ behavior: 'smooth' });
}

function hideNewReservationForm() {
    document.getElementById('nueva-reserva-section').style.display = 'none';
}

function editarReserva(id) {
    const reserva = reservas.find(r => r.id === id);
    if (!reserva) return;
    
    // Llenar el formulario de edición
    document.getElementById('edit-id').value = reserva.id;
    document.getElementById('edit-hotel').value = reserva.hotel;
    document.getElementById('edit-tipo_habitacion').value = reserva.tipo_habitacion;
    document.getElementById('edit-num_huespedes').value = reserva.num_huespedes;
    document.getElementById('edit-estado').value = reserva.estado;
    document.getElementById('edit-fecha_inicio').value = reserva.fecha_inicio;
    document.getElementById('edit-fecha_fin').value = reserva.fecha_fin;
    
    // Mostrar modal
    document.getElementById('edit-modal').style.display = 'block';
}

function closeEditModal() {
    document.getElementById('edit-modal').style.display = 'none';
}

function changeView(view) {
    currentView = view;
    
    // Actualizar botones activos
    document.querySelectorAll('.btn-toggle').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.btn-toggle').classList.add('active');
    
    // Cambiar vistas
    if (view === 'cards') {
        document.getElementById('cards-view').style.display = 'grid';
        document.getElementById('table-view').style.display = 'none';
    } else {
        document.getElementById('cards-view').style.display = 'none';
        document.getElementById('table-view').style.display = 'block';
    }
    
    renderizarReservas();
}

function aplicarFiltros() {
    const filtros = {
        hotel: document.getElementById('filtro-hotel').value,
        tipo_habitacion: document.getElementById('filtro-tipo').value,
        estado: document.getElementById('filtro-estado').value,
        fecha_inicio: document.getElementById('filtro-fecha-inicio').value,
        fecha_fin: document.getElementById('filtro-fecha-fin').value,
    };
    
    // Eliminar filtros vacíos
    Object.keys(filtros).forEach(key => {
        if (!filtros[key]) delete filtros[key];
    });
    
    cargarReservas(filtros);
}

function limpiarFiltros() {
    document.getElementById('filtro-hotel').value = '';
    document.getElementById('filtro-tipo').value = '';
    document.getElementById('filtro-estado').value = '';
    document.getElementById('filtro-fecha-inicio').value = '';
    document.getElementById('filtro-fecha-fin').value = '';
    
    cargarReservas();
}

function mostrarToast(mensaje, tipo = 'info') {
    const container = document.getElementById('toast-container');
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${tipo}`;
    
    const icon = tipo === 'success' ? 'check-circle' : tipo === 'error' ? 'exclamation-circle' : 'info-circle';
    
    toast.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${mensaje}</span>
    `;
    
    container.appendChild(toast);
    
    // Eliminar después de 3 segundos
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// ===== Funciones Auxiliares =====

function formatearFecha(fecha) {
    const date = new Date(fecha + 'T00:00:00');
    return date.toLocaleDateString('es-ES', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

function capitalizar(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Cerrar modal al hacer clic fuera de él
window.onclick = function(event) {
    const modal = document.getElementById('edit-modal');
    if (event.target === modal) {
        closeEditModal();
    }
}

// Agregar animación de fadeOut
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);
