FROM python:3.11-slim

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
    libjpeg-dev \
    libffi-dev \
    libssl-dev \
    libjpeg-dev \
    libjpeg62-turbo-dev \
    liblcms2-dev \
    libblas-dev \
    libatlas-base-dev \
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

# Copia solo el requirements.txt para cachear mejor
COPY ./odoo/requirements.txt ./requirements.txt

# Instala dependencias de Python
RUN pip install --upgrade pip && pip install -r requirements.txt

# Instala inotify para el autoreload
RUN pip install inotify

# Copia todo el proyecto (core de Odoo y custom_addons)
COPY ./odoo ./odoo
COPY ./custom_addons ./custom_addons
COPY ./odoo.conf ./odoo.conf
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
