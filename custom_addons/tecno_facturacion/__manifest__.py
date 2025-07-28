{
    'name': 'Tecno Facturación',
    'version': '1.0.0',
    'category': 'Accounting',
    'summary': 'Personalización de facturación para Tecno Parts',
    'description': """
        Módulo que personaliza el módulo de facturación de Odoo
        para las necesidades específicas de Tecno Parts.
    """,
    'author': 'Tecno Parts',
    'website': 'https://www.tecnoparts.com',
    'depends': [
        'base',
        'account',
    ],
    'data': [
        'security/ir.model.access.csv',
        'views/menu_views.xml',
    ],
    'demo': [],
    'installable': True,
    'application': True,
    'auto_install': False,
    'license': 'LGPL-3',
} 