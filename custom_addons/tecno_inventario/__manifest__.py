# -*- coding: utf-8 -*-
{
    'name': 'Tecno Inventario',
    'version': '1.0',
    'category': 'Inventory',
    'summary': 'Gestión de almacenes',
    'description': """
        Módulo para gestionar almacenes y sus operaciones.
    """,
    'author': 'TecnoParts',
    'website': 'https://www.tecnoparts.com',
    'depends': ['base', 'stock', 'productos_servicios'],
    'data': [
        'views/menu_views.xml',
        'views/almacen_views.xml',
        'security/ir.model.access.csv',
    ],
    'installable': True,
    'application': True,
    'auto_install': False,
    'license': 'LGPL-3',
    'icon': 'static/description/icon.png',
} 