# -*- coding: utf-8 -*-
{
    'name': 'Ejemplo de Uso de Custom Sidebar',
    'version': '1.0',
    'category': 'Extra Tools',
    'summary': 'Ejemplo básico de implementación del sidebar personalizado',
    'description': """
        Este módulo muestra cómo implementar el componente custom_sidebar
        en una vista básica de Odoo.
    """,
    'author': 'TecnoParts',
    'website': 'https://www.tecnoparts.com',
    'depends': ['base', 'web', 'custom_sidebar'],
    'data': [
        'security/ir.model.access.csv',
        'views/mi_ejemplo_views.xml',
    ],
    'assets': {
        'web.assets_backend': [
            # Componente de ejemplo
            'mi_ejemplo_sidebar/static/src/components/mi_componente/mi_componente.js',
            'mi_ejemplo_sidebar/static/src/components/mi_componente/mi_componente.xml',
            'mi_ejemplo_sidebar/static/src/components/mi_componente/mi_componente.scss',
        ],
    },
    'installable': True,
    'application': True,
    'auto_install': False,
    'license': 'LGPL-3',
} 