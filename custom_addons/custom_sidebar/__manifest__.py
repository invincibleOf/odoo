# -*- coding: utf-8 -*-
{
    'name': 'Sidebar Personalizado',
    'version': '1.0',
    'category': 'Extra Tools',
    'summary': 'Implementación de un sidebar personalizado y reutilizable',
    'description': """
        Este módulo proporciona un componente de sidebar reutilizable
        que puede utilizarse en diferentes vistas de Odoo.
    """,
    'author': 'TecnoParts',
    'website': 'https://www.tecnoparts.com',
    'depends': ['base', 'web'],
    'data': [
        'security/ir.model.access.csv',
        'views/sidebar_views.xml',
        'views/sidebar_menu.xml',
    ],
    'assets': {
        'web.assets_backend': [
            # Primero cargamos los archivos JS del componente base
            'custom_sidebar/static/src/components/sidebar/sidebar.js',
            
            # Luego cargamos las plantillas XML
            'custom_sidebar/static/src/components/sidebar/sidebar.xml',
            
            # Después los estilos
            'custom_sidebar/static/src/components/sidebar/sidebar.scss',
            
            # Por último, cargamos el componente que usa el sidebar
            'custom_sidebar/static/src/views/sidebar_view/sidebar_view.js',
            'custom_sidebar/static/src/views/sidebar_view/sidebar_view.xml',
            'custom_sidebar/static/src/views/sidebar_view/sidebar_view.scss',
        ],
    },
    'installable': True,
    'application': True,
    'auto_install': False,
    'license': 'LGPL-3',
} 