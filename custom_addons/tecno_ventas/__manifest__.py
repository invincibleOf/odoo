# -*- coding: utf-8 -*-
{
    'name': 'Tecno Ventas',
    'version': '1.0',
    'category': 'Sales',
    'summary': 'Personalizaciones y extensiones para el módulo de Ventas',
    'description': """
        Módulo que extiende y personaliza las funcionalidades estándar de Ventas.
    """,
    'author': 'TecnoParts',
    'website': 'https://www.tecnoparts.com',
    'depends': ['base', 'sale', 'account'],
    'data': [
        'security/ir.model.access.csv',
        'views/menu_views.xml',
        # Agrega aquí más vistas o datos si los necesitas
    ],
    'installable': True,
    'application': True,
    'auto_install': False,
    'license': 'LGPL-3',
    'icon': 'static/description/icon.png',
}
