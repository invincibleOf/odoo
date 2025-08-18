{
    'name': 'Tecno Compras',
    'summary': 'Personalizaciones de compras para Tecno Parts',
    'version': '1.0.0',
    'category': 'Purchases',
    'author': 'TecnoParts',
    'website': 'https://www.tecnoparts.com',
    'license': 'LGPL-3',
    'depends': ['base', 'purchase', 'account'],
    'data': [
        'security/ir.model.access.csv',
        'views/menu_views.xml',
    ],
    'installable': True,
    'application': True,
    'auto_install': False,
}


