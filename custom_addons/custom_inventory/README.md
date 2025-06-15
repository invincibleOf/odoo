# Módulo de Inventario Personalizado - Tecno Parts

## Descripción

Este módulo extiende las funcionalidades del inventario estándar de Odoo para adaptarlo a las necesidades específicas de Tecno Parts, agregando campos personalizados para el manejo de precios diferenciados y control de stock mínimo.

## Funcionalidades Principales

### Campos Personalizados en Productos

El módulo agrega los siguientes campos al modelo `product.template`:

1. **Precio Público** (`precio_publico`): Precio de venta al público general
2. **Precio Mayor** (`precio_mayor`): Precio de venta al por mayor
3. **Precio Gran Mayor** (`precio_gran_mayor`): Precio para grandes volúmenes
4. **Cantidad Gran Mayor** (`cantidad_gran_mayor`): Cantidad mínima para aplicar precio de gran mayor
5. **Stock Mínimo** (`stock_minimo`): Cantidad mínima que debe mantenerse en stock

### Vistas Personalizadas

- **Vista de Formulario**: Reorganizada para mostrar los nuevos campos de precios de manera clara y organizada
- **Vista de Lista**: Incluye columnas opcionales para los nuevos campos
- **Vista de Búsqueda**: Filtros adicionales para productos con stock bajo

### Características Técnicas

- Sincronización automática entre `precio_publico` y `list_price`
- Validaciones de campos con decoradores `@api.onchange`
- Soporte para múltiples monedas
- Integración completa con el sistema de unidades de medida de Odoo

## Instalación

1. Copiar el módulo en la carpeta `addons` de Odoo
2. Actualizar la lista de módulos
3. Instalar el módulo "Inventario Personalizado"

## Dependencias

- `base`: Módulo base de Odoo
- `stock`: Módulo de inventario
- `product`: Módulo de productos
- `web`: Interfaz web
- `custom_sidebar`: Módulo personalizado de sidebar

## Uso

### Crear un Nuevo Producto

1. Ir a **Inventario > Productos > Productos**
2. Hacer clic en **Crear**
3. Completar los campos básicos:
   - **Categoría**: Seleccionar la categoría del producto
   - **Nombre**: Nombre del producto
   - **Referencia**: Código interno del producto
   - **Stock Mínimo**: Cantidad mínima en stock

4. Configurar precios:
   - **Precio Público**: Para ventas al público
   - **Precio Mayor**: Para ventas al por mayor
   - **Precio Gran Mayor**: Para grandes volúmenes
   - **Cantidad Gran Mayor**: Cantidad mínima para precio de gran mayor

### Filtros Disponibles

- **Stock Bajo**: Muestra productos con stock por debajo del mínimo configurado

## Datos de Demostración

El módulo incluye productos de demostración que muestran cómo utilizar los nuevos campos:

- Motherboard ASUS ROG
- Procesador Intel i7
- Memoria RAM DDR4 16GB

## Versión

- **Versión**: 0.1
- **Compatibilidad**: Odoo 15.0+
- **Autor**: Tecno Parts
- **Licencia**: LGPL-3

## Soporte

Para soporte técnico o consultas, contactar al equipo de desarrollo de Tecno Parts. 