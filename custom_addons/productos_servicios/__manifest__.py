# -*- coding: utf-8 -*-
{
    'name': 'Productos y Servicios',
    'version': '1.0',
    'category': 'Inventory',
    'summary': 'Gestión de productos y servicios con categorías personalizadas',
    'description': """
        Módulo para gestionar productos, servicios y sus categorías.
    """,
    'author': 'TecnoParts',
    'website': 'https://www.tecnoparts.com',
    'depends': ['base', 'product'],
    'data': [
        'security/ir.model.access.csv',
        'views/product_template_views.xml',
        'views/menu_views.xml',
    ],
    'installable': True,
    'application': True,
    'auto_install': False,
    'license': 'LGPL-3',
    'icon': 'static/description/icon.png',
} 