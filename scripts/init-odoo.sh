#!/bin/bash

# Script de inicialización para Odoo
# - Espera DB
# - Inicializa (si es necesario)
# - Arranca Odoo con o sin modo DEV según variable de entorno

set -euo pipefail

# Variables con valores por defecto (pueden sobreescribirse por ENV)
DB_NAME=${DB_NAME:-odoo}
DB_HOST=${DB_HOST:-db}
DB_USER=${DB_USER:-odoo}
DB_PASSWORD=${DB_PASSWORD:-odoo}
DEV_MODE=${DEV_MODE:-0}
ODOO_CONF=${ODOO_CONF:-odoo.conf}
ODOO_ADMIN_PASSWORD=${ODOO_ADMIN_PASSWORD:-}

ODOO_BIN="odoo/odoo-bin"

# Función para verificar si la base de datos existe y tiene datos
check_db_initialized() {
    PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -U "$DB_USER" -d "$DB_NAME" -tAc \
        "SELECT 1 FROM information_schema.tables WHERE table_name = 'res_company' LIMIT 1;" \
        2>/dev/null | grep -q '^1$'
}

# Esperar a que la base de datos esté lista
echo "[init] Esperando a que la base de datos ($DB_HOST) esté lista..."
until PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -U "$DB_USER" -d postgres -c "SELECT 1" >/dev/null 2>&1; do
    sleep 1
done
echo "[init] Base de datos conectada."

# Preparar flags de ejecución
DEV_FLAGS=()
if [ "$DEV_MODE" = "1" ]; then
    DEV_FLAGS+=("--dev=all")
    echo "[init] DEV_MODE=1: ejecutando Odoo con flags de desarrollo (${DEV_FLAGS[*]})"
else
    echo "[init] DEV_MODE=0: ejecutando Odoo en modo normal"
fi

RUN_ARGS=("python" "$ODOO_BIN" -c "$ODOO_CONF" --without-demo=all "${DEV_FLAGS[@]}")
if [ -n "$ODOO_ADMIN_PASSWORD" ]; then
    RUN_ARGS+=("--admin-passwd" "$ODOO_ADMIN_PASSWORD")
fi

# Inicialización si no hay tablas
if check_db_initialized; then
    echo "[init] BD '$DB_NAME' ya inicializada. Iniciando Odoo..."
else
    echo "[init] BD '$DB_NAME' nueva. Inicializando módulos base..."
    # Importante: no usar exec aquí para poder continuar al arranque normal
    INIT_ARGS=("python" "$ODOO_BIN" -c "$ODOO_CONF" -i base --without-demo=all "${DEV_FLAGS[@]}" --stop-after-init)
    if [ -n "$ODOO_ADMIN_PASSWORD" ]; then
        INIT_ARGS+=("--admin-passwd" "$ODOO_ADMIN_PASSWORD")
    fi
    "${INIT_ARGS[@]}"
    echo "[init] Inicialización completada."
fi

echo "[init] Arrancando Odoo..."
exec "${RUN_ARGS[@]}"