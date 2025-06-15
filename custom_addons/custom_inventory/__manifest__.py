# -*- coding: utf-8 -*-
{
    'name': "Inventario Personalizado",

    'summary': "Extensión personalizada del módulo de inventario de Odoo",

    'description': """
Módulo personalizado que extiende las funcionalidades del inventario de Odoo
para adaptarlo a las necesidades específicas de Tecno Parts.
    """,

    'author': "Tecno Parts",
    'website': "https://www.tecnoparts.com",

    # Categories can be used to filter modules in modules listing
    # Check https://github.com/odoo/odoo/blob/15.0/odoo/addons/base/data/ir_module_category_data.xml
    # for the full list
    'category': 'Inventory/Inventory',
    'version': '0.1',

    # any module necessary for this one to work correctly
    'depends': ['base', 'stock', 'web', 'custom_sidebar', 'product'],

    # always loaded
    'data': [
        'security/ir.model.access.csv',
        'data/product_categories.xml',
        'views/views.xml',
        'views/menu_views.xml',
        'views/inventory_view.xml',
        'views/stock_quant_views.xml',
        'views/stock_location_views.xml',
        'views/product_template_views.xml',
    ],
    # only loaded in demonstration mode
    'demo': [
        'demo/demo.xml',
        'demo/product_demo.xml',
    ],
    
    'assets': {
        'web.assets_backend': [
            # Script de entrada primero
            'custom_inventory/static/src/js/custom_inventory.js',
            
            # Componente principal
            'custom_inventory/static/src/views/inventory_view/inventory_view.js',
            'custom_inventory/static/src/views/inventory_view/inventory_view.xml',
            
            # Registro de la acción del cliente
            'custom_inventory/static/src/views/inventory_view/inventory_view_registry.js',
            
            # Hojas de estilo al final
            'custom_inventory/static/src/views/inventory_view/inventory_view.scss',
        ],
    },
    'application': True,
    'installable': True,
    'auto_install': False,
}

