FROM python:3.11-slim-bookworm

# Instala dependencias de sistema
RUN apt-get update && apt-get install -y \
    git \
    gcc \
    g++ \
    libxml2-dev \
    libxslt-dev \
    libpq-dev \
    libsasl2-dev \
    libldap2-dev \
    libffi-dev \
    libssl-dev \
    libjpeg62-turbo-dev \
    liblcms2-dev \
    libevent-dev \
    libtiff-dev \
    libwebp-dev \
    zlib1g-dev \
    curl \
    sudo \
    # Cliente PostgreSQL para el script de inicialización
    postgresql-client \
    # Dependencias para wkhtmltopdf
    xfonts-75dpi \
    xfonts-base \
    fontconfig \
    libx11-6 \
    libxext6 \
    libxrender1 \
    xfonts-encodings \
    # Instala wkhtmltopdf directamente desde los repositorios
    wkhtmltopdf \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Verifica la instalación de wkhtmltopdf
RUN wkhtmltopdf --version

# Crea el usuario odoo
RUN useradd -m -d /opt/odoo -U -r -s /bin/bash odoo

# Setea el directorio de trabajo
WORKDIR /opt/odoo

# Copia el core de Odoo primero y luego instala dependencias
COPY ./odoo ./odoo
## Verifica que el código de Odoo esté presente (submódulo inicializado)
RUN test -f odoo/odoo-bin || (echo "ERROR: No se encontró odoo/odoo-bin. ¿Inicializaste el submódulo 'odoo'? Ejecuta 'git submodule update --init --recursive' y reconstruye." && exit 1)

# Instala dependencias de Python desde el requirements del core de Odoo
RUN pip install --upgrade pip \
    && if [ -f odoo/requirements.txt ]; then pip install -r odoo/requirements.txt; else echo "No se encontró odoo/requirements.txt, continuando..."; fi \
    && pip install inotify

# Copia custom_addons, config y scripts
COPY ./custom_addons ./custom_addons
COPY ./odoo.conf ./odoo.conf
COPY ./odoo.preprod.conf ./odoo.preprod.conf
COPY ./scripts ./scripts

# Crea directorios necesarios y asigna permisos
RUN mkdir -p /opt/odoo/.local/share/Odoo/filestore \
    && mkdir -p /opt/odoo/.local/share/Odoo/sessions \
    && chmod +x ./scripts/init-odoo.sh \
    && chown -R odoo:odoo /opt/odoo

# Expone el puerto de Odoo
EXPOSE 8069

# Cambia a usuario odoo
USER odoo

# Comando por defecto para iniciar Odoo con el script de inicialización
CMD ["./scripts/init-odoo.sh"]
