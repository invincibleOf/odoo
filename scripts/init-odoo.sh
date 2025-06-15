#!/bin/bash

# Script de inicialización para Odoo
# Verifica si la base de datos ya existe antes de instalar módulos

DB_NAME="odoo"
DB_HOST="db"
DB_USER="odoo"
DB_PASSWORD="odoo"

# Función para verificar si la base de datos existe y tiene datos
check_db_exists() {
    PGPASSWORD=$DB_PASSWORD psql -h $DB_HOST -U $DB_USER -d $DB_NAME -c "SELECT 1 FROM information_schema.tables WHERE table_name = 'res_company' LIMIT 1;" 2>/dev/null | grep -q "1 row"
}

# Esperar a que la base de datos esté lista
echo "Esperando a que la base de datos esté lista..."
while ! PGPASSWORD=$DB_PASSWORD psql -h $DB_HOST -U $DB_USER -d postgres -c "SELECT 1" >/dev/null 2>&1; do
    sleep 1
done

echo "Base de datos conectada."

# Verificar si Odoo ya está inicializado
if check_db_exists; then
    echo "Base de datos de Odoo ya existe. Iniciando en modo normal..."
    exec python odoo/odoo-bin -c odoo.conf --without-demo=all --dev=all
else
    echo "Base de datos nueva detectada. Inicializando Odoo..."
    exec python odoo/odoo-bin -c odoo.conf -i base --without-demo=all --dev=all --stop-after-init
    echo "Inicialización completada. Iniciando Odoo..."
    exec python odoo/odoo-bin -c odoo.conf --without-demo=all --dev=all
fi 