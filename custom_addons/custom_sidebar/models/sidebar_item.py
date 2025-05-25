# -*- coding: utf-8 -*-

from odoo import api, fields, models, _
from odoo.exceptions import ValidationError

class SidebarItem(models.Model):
    _name = 'custom.sidebar.item'
    _description = 'Elemento del Sidebar'
    _order = 'sequence, id'
    
    name = fields.Char('Nombre', required=True, translate=True)
    active = fields.Boolean('Activo', default=True)
    sequence = fields.Integer('Secuencia', default=10)
    icon = fields.Char('Icono FontAwesome', help="Nombre del icono FontAwesome, ej: 'fa-home'")
    action_id = fields.Many2one('ir.actions.act_window', string='Acción asociada')
    url = fields.Char('URL', help="URL personalizada si no se usa una acción")
    parent_id = fields.Many2one('custom.sidebar.item', string='Categoría Padre', 
                               domain="[('is_category', '=', True)]")
    is_category = fields.Boolean('Es Categoría', 
                               help="Si es verdadero, este elemento actuará como categoría y podrá contener otros elementos")
    child_ids = fields.One2many('custom.sidebar.item', 'parent_id', string='Elementos Hijos')
    user_ids = fields.Many2many('res.users', string='Usuarios Permitidos',
                              help="Si se especifica, solo estos usuarios podrán ver este elemento")
    group_ids = fields.Many2many('res.groups', string='Grupos Permitidos',
                               help="Si se especifica, solo los usuarios de estos grupos podrán ver este elemento")
    
    @api.constrains('parent_id')
    def _check_parent_id(self):
        for item in self:
            if item.parent_id and not item.parent_id.is_category:
                raise ValidationError(_("El elemento padre debe ser una categoría"))
            if item.parent_id and item.is_category:
                if item.parent_id.parent_id:
                    raise ValidationError(_("No se permiten categorías anidadas a más de un nivel"))
    
    @api.model
    def get_sidebar_items(self, user=None):
        """
        Obtiene los elementos del sidebar para el usuario actual o especificado
        Devuelve una estructura jerárquica para su uso en el cliente
        """
        try:
            user = user or self.env.user
            domain = [('active', '=', True)]
            
            # Filtrar por usuario o grupo si es necesario
            items = self.search(domain)
            allowed_items = self.env['custom.sidebar.item']
            
            for item in items:
                if item.user_ids and user not in item.user_ids:
                    continue
                if item.group_ids and not any(group in item.group_ids for group in user.groups_id):
                    continue
                allowed_items += item
                
            # Construir jerarquía
            result = []
            categories = allowed_items.filtered(lambda i: i.is_category and not i.parent_id)
            
            for category in categories:
                category_dict = {
                    'id': category.id,
                    'name': category.name,
                    'icon': category.icon,
                    'children': []
                }
                
                for child in allowed_items.filtered(lambda i: i.parent_id.id == category.id):
                    child_dict = {
                        'id': child.id,
                        'name': child.name,
                        'icon': child.icon,
                        'action_id': child.action_id.id if child.action_id else False,
                        'url': child.url
                    }
                    category_dict['children'].append(child_dict)
                    
                result.append(category_dict)
                
            # Elementos sin categoría
            standalone_items = allowed_items.filtered(lambda i: not i.is_category and not i.parent_id)
            
            for item in standalone_items:
                item_dict = {
                    'id': item.id,
                    'name': item.name,
                    'icon': item.icon,
                    'action_id': item.action_id.id if item.action_id else False,
                    'url': item.url
                }
                result.append(item_dict)
                
            return result
        except Exception as e:
            # Log the error
            import logging
            _logger = logging.getLogger(__name__)
            _logger.exception("Error en get_sidebar_items: %s", str(e))
            # Devolver una lista vacía en caso de error
            return [] 