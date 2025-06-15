#!/bin/bash

# Script para hacer backup de la configuración de la empresa
# Útil para preservar configuraciones importantes

DB_NAME="odoo"
DB_HOST="db"
DB_USER="odoo"
DB_PASSWORD="odoo"
BACKUP_DIR="/opt/odoo/.local/share/Odoo/backups"

# Crear directorio de backup si no existe
mkdir -p $BACKUP_DIR

# Hacer backup de la configuración de la empresa
echo "Haciendo backup de la configuración de la empresa..."
PGPASSWORD=$DB_PASSWORD pg_dump -h $DB_HOST -U $DB_USER -d $DB_NAME \
    --table=res_company \
    --table=res_partner \
    --table=ir_attachment \
    --data-only \
    --inserts > $BACKUP_DIR/company_config_$(date +%Y%m%d_%H%M%S).sql

echo "Backup completado en $BACKUP_DIR" 