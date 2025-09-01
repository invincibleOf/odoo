{
    'name': 'Control de visibilidad por grupos',
    'version': '1.0',
    'category': 'Hidden',
    'depends': ['base', 'stock', 'sale', 'sale_management', 'account', 'utm', 'purchase'],
    'data': [
        'security/groups.xml',
        'data/hide_inventory_with_groups.xml',
        'data/hide_packet_sniffer_with_groups.xml',
        'data/hide_purchase_with_groups.xml',
        'data/hide_menus.xml',
        'data/show_menus_admin_groups.xml',
    ],
    'installable': True,
    'auto_install': False,
}
