# Documentación para Odoo con Docker - TecnoParts

## Requisitos previos
- Docker instalado en tu sistema
- Docker Compose instalado en tu sistema
- Git (para clonar el repositorio)

## Estructura del proyecto

```
tecno-parts/
├── custom_addons/     # Directorio para módulos personalizados
├── odoo/              # Código fuente de Odoo (submodule de Git)
├── odoo.conf          # Archivo de configuración de Odoo
├── Dockerfile         # Instrucciones para construir la imagen de Odoo
├── docker-compose.yml # Configuración de los servicios Docker
└── README.md          # Este archivo de documentación
```

## Configuración inicial
1. Clona el repositorio:
    ``` 
    git clone https://github.com/tu-usuario/tecno-parts.git
    cd tecno-parts
    ```
2. Inicializa y actualiza el submódulo de Odoo:
   ```bash
   git submodule update --init --recursive
   ```
3. Crea el directorio para módulos personalizados si no existe:
   ```bash
   mkdir -p custom_addons
   ```
4. Asegúrate de que el archivo `odoo.conf` tenga el siguiente contenido:
   ```ini
   [options]
   addons_path = odoo/addons,custom_addons
   admin_passwd = admin
   db_host = db
   db_port = 5432
   db_user = odoo
   db_password = odoo
   db_name = odoo
   log_level = info
   ```


## Iniciar Odoo
1. Construye e inicia los contenedores:
   ```bash
   docker compose up
   ```
   Para ejecutar en segundo plano:
   ```bash
   docker compose up -d
   ```
2. Accede a Odoo a través de tu navegador:
   ```
   http://localhost:8069
   ```
3. En el primer inicio, se te pedirá crear una base de datos. Usa las siguientes credenciales:
   - Email: admin
   - Contraseña: admin (o la que hayas configurado en odoo.conf)


## Detener Odoo
Para detener los contenedores:
   ```
   docker compose down
   ```

## Reiniciar Odoo
Para reiniciar los contenedores:
   ```
   docker compose restart odoo
   ```

## Solución de problemas comunes
### Error: "Database odoo not initialized"
Si encuentras este error, necesitas inicializar la base de datos con el módulo base:
1. Modifica el archivo `docker-compose.yml` para incluir la opción `-i base`:
   ```yaml
   command: ["python", "odoo/odoo-bin", "-c", "odoo.conf", "-i", "base"]
   ```
2. Reinicia los contenedores:
   ```bash
   docker compose down
   docker compose up
   ```
3. Una vez inicializada la base de datos, puedes volver al comando normal:
   ```yaml
   command: ["python", "odoo/odoo-bin", "-c", "odoo.conf"]
   ```
### Error: "could not translate host name 'db' to address"
Este error indica que el contenedor de Odoo no puede conectarse al contenedor de PostgreSQL. Asegúrate de que:
1. El servicio de base de datos se llama `db` en el archivo `docker-compose.yml`
2. La configuración en `odoo.conf` tiene `db_host = db`
3. Los contenedores están en la misma red de Docker
### Error: "database files are incompatible with server"
Este error ocurre cuando intentas usar una versión diferente de PostgreSQL con datos existentes. Solución:
1. Elimina el volumen de la base de datos:
   ```bash
   docker compose down
   docker volume rm tecno-parts_odoo-db-data
   docker compose up
   ```

## Agregar módulos personalizados
1. Coloca tus módulos personalizados en el directorio `custom_addons/`
2. Reinicia los contenedores:
   ```bash
   docker compose restart
   ```
3. Actualiza la lista de aplicaciones en Odoo desde Aplicaciones > Actualizar lista de aplicaciones
4. Instala tus módulos personalizados desde el menú Aplicaciones

## Respaldo y restauración
### Crear un respaldo

```bash
docker exec -t tecno-parts-db-1 pg_dump -U odoo odoo > backup.sql
```
### Restaurar un respaldo

```bash
cat backup.sql | docker exec -i tecno-parts-db-1 psql -U odoo -d odoo
```

## Despliegue económico en Lightsail (preproducción)
Para un entorno de pruebas con pocos recursos, puedes usar la misma BD del docker-compose y configuración más austera:

1) Copia el archivo de ejemplo de variables y ajústalo:
   ```bash
   cp .env.sample .env
   # edita .env y coloca una ODOO_ADMIN_PASSWORD fuerte
   ```
2) Usa el compose standalone de preproducción (limita recursos y no expone Postgres públicamente):
   ```bash
   docker compose -f docker-compose.preprod.yml up -d --build
   ```
3) Accede por el puerto 8069. Para Internet público, pon Nginx/Certbot delante o un Load Balancer de Lightsail con HTTPS.

Notas:
- En preprod, `DEV_MODE=0` por defecto (menos consumo). Puedes activarlo temporalmente cambiando `.env`.
- El script `scripts/init-odoo.sh` inicializa `base` si la BD está vacía y luego arranca normal.
- Postgres no expone el puerto fuera del host en preprod; administra la BD desde el contenedor si lo necesitas.