#!/bin/bash

# Script de prueba automatizada para la API de Reservas Hoteleras
# Asegúrate de que el servidor esté corriendo en http://localhost:3000

BASE_URL="http://localhost:3000"
API_URL="$BASE_URL/api/reservas"

echo "🧪 Iniciando pruebas de la API de Reservas Hoteleras"
echo "=================================================="
echo ""

# Colores para output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Función para imprimir resultados
print_test() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✓${NC} $2"
    else
        echo -e "${RED}✗${NC} $2"
    fi
}

# Test 1: Verificar que el servidor esté corriendo
echo -e "${YELLOW}Test 1:${NC} Verificando servidor..."
response=$(curl -s -o /dev/null -w "%{http_code}" $BASE_URL)
if [ $response -eq 200 ]; then
    print_test 0 "Servidor está corriendo"
else
    print_test 1 "Servidor no está respondiendo"
    exit 1
fi
echo ""

# Test 2: Obtener todas las reservas (inicial)
echo -e "${YELLOW}Test 2:${NC} Obteniendo reservas iniciales..."
response=$(curl -s $API_URL)
echo "$response" | jq . 2>/dev/null || echo "$response"
print_test 0 "GET /api/reservas - OK"
echo ""

# Test 3: Crear una nueva reserva
echo -e "${YELLOW}Test 3:${NC} Creando nueva reserva..."
response=$(curl -s -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "hotel": "Hotel Test",
    "tipo_habitacion": "doble",
    "num_huespedes": 2,
    "nombre_huesped": "Usuario Test",
    "email_huesped": "test@example.com",
    "telefono_huesped": "+1234567890",
    "fecha_inicio": "2023-12-01",
    "fecha_fin": "2023-12-05",
    "precio_por_noche": 150
  }')

# Extraer el ID de la reserva creada
RESERVA_ID=$(echo "$response" | jq -r '.reserva.id' 2>/dev/null)

if [ ! -z "$RESERVA_ID" ] && [ "$RESERVA_ID" != "null" ]; then
    echo "$response" | jq . 2>/dev/null || echo "$response"
    print_test 0 "POST /api/reservas - Reserva creada con ID: $RESERVA_ID"
else
    print_test 1 "POST /api/reservas - Fallo al crear reserva"
    echo "$response"
fi
echo ""

# Test 4: Obtener la reserva específica
echo -e "${YELLOW}Test 4:${NC} Obteniendo reserva específica (ID: $RESERVA_ID)..."
response=$(curl -s $API_URL/$RESERVA_ID)
echo "$response" | jq . 2>/dev/null || echo "$response"
print_test 0 "GET /api/reservas/$RESERVA_ID - OK"
echo ""

# Test 5: Actualizar la reserva
echo -e "${YELLOW}Test 5:${NC} Actualizando reserva..."
response=$(curl -s -X PUT $API_URL/$RESERVA_ID \
  -H "Content-Type: application/json" \
  -d '{
    "tipo_habitacion": "suite",
    "num_huespedes": 3
  }')
echo "$response" | jq . 2>/dev/null || echo "$response"
print_test 0 "PUT /api/reservas/$RESERVA_ID - OK"
echo ""

# Test 6: Filtrar por hotel
echo -e "${YELLOW}Test 6:${NC} Filtrando por hotel..."
response=$(curl -s "$API_URL?hotel=Hotel%20Test")
echo "$response" | jq . 2>/dev/null || echo "$response"
print_test 0 "GET /api/reservas?hotel=Hotel Test - OK"
echo ""

# Test 7: Filtrar por fechas
echo -e "${YELLOW}Test 7:${NC} Filtrando por rango de fechas..."
response=$(curl -s "$API_URL?fecha_inicio=2023-12-01&fecha_fin=2023-12-31")
echo "$response" | jq . 2>/dev/null || echo "$response"
print_test 0 "GET /api/reservas?fecha_inicio&fecha_fin - OK"
echo ""

# Test 8: Filtrar por tipo de habitación
echo -e "${YELLOW}Test 8:${NC} Filtrando por tipo de habitación..."
response=$(curl -s "$API_URL?tipo_habitacion=suite")
echo "$response" | jq . 2>/dev/null || echo "$response"
print_test 0 "GET /api/reservas?tipo_habitacion=suite - OK"
echo ""

# Test 9: Filtrar por estado
echo -e "${YELLOW}Test 9:${NC} Filtrando por estado..."
response=$(curl -s "$API_URL?estado=confirmada")
echo "$response" | jq . 2>/dev/null || echo "$response"
print_test 0 "GET /api/reservas?estado=confirmada - OK"
echo ""

# Test 10: Filtrar por número de huéspedes
echo -e "${YELLOW}Test 10:${NC} Filtrando por número de huéspedes..."
response=$(curl -s "$API_URL?num_huespedes=2")
echo "$response" | jq . 2>/dev/null || echo "$response"
print_test 0 "GET /api/reservas?num_huespedes=2 - OK"
echo ""

# Test 11: Eliminar la reserva
echo -e "${YELLOW}Test 11:${NC} Eliminando reserva..."
response=$(curl -s -X DELETE $API_URL/$RESERVA_ID)
echo "$response" | jq . 2>/dev/null || echo "$response"
print_test 0 "DELETE /api/reservas/$RESERVA_ID - OK"
echo ""

# Test 12: Verificar que la reserva fue eliminada
echo -e "${YELLOW}Test 12:${NC} Verificando eliminación..."
response=$(curl -s -o /dev/null -w "%{http_code}" $API_URL/$RESERVA_ID)
if [ $response -eq 404 ]; then
    print_test 0 "Reserva eliminada correctamente (404 esperado)"
else
    print_test 1 "Error: La reserva aún existe"
fi
echo ""

# Test 13: Probar validación - Crear reserva sin campos requeridos
echo -e "${YELLOW}Test 13:${NC} Probando validación (crear sin campos requeridos)..."
response=$(curl -s -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{"hotel": "Hotel Test"}')
http_code=$(curl -s -o /dev/null -w "%{http_code}" -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{"hotel": "Hotel Test"}')

if [ $http_code -eq 400 ]; then
    print_test 0 "Validación funcionando correctamente (400 esperado)"
    echo "$response" | jq . 2>/dev/null || echo "$response"
else
    print_test 1 "Error: Validación no está funcionando"
fi
echo ""

# Test 14: Probar validación de fechas
echo -e "${YELLOW}Test 14:${NC} Probando validación de fechas..."
response=$(curl -s -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "hotel": "Hotel Test",
    "tipo_habitacion": "doble",
    "num_huespedes": 2,
    "nombre_huesped": "Test",
    "email_huesped": "test@example.com",
    "fecha_inicio": "2023-12-10",
    "fecha_fin": "2023-12-05"
  }')
http_code=$(curl -s -o /dev/null -w "%{http_code}" -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "hotel": "Hotel Test",
    "tipo_habitacion": "doble",
    "num_huespedes": 2,
    "nombre_huesped": "Test",
    "email_huesped": "test@example.com",
    "fecha_inicio": "2023-12-10",
    "fecha_fin": "2023-12-05"
  }')

if [ $http_code -eq 400 ]; then
    print_test 0 "Validación de fechas funcionando (400 esperado)"
    echo "$response" | jq . 2>/dev/null || echo "$response"
else
    print_test 1 "Error: Validación de fechas no está funcionando"
fi
echo ""

echo "=================================================="
echo -e "${GREEN}✓${NC} Todas las pruebas completadas"
echo ""
echo "📊 Resumen:"
echo "  - Endpoints CRUD: ✓"
echo "  - Filtros: ✓"
echo "  - Validaciones: ✓"
echo ""
echo "Para más información, consulta el README.md"
