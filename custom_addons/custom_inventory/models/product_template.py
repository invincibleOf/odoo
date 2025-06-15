# -*- coding: utf-8 -*-

from odoo import models, fields, api


class ProductTemplate(models.Model):
    _inherit = 'product.template'

    # Campo personalizado para tipo de producto específico de tecnología
    tipo_producto_tecno = fields.Selection([
        ('producto_fisico', 'Producto Físico'),
        ('servicio_tecnico', 'Servicio Técnico'),
        ('paquete_kit', 'Paquete/Kit')
    ], string='Tipo de Producto Tecno Parts', default='producto_fisico',
        help='• Producto Físico: Hardware y componentes que se almacenan físicamente\n'
             '• Servicio Técnico: Reparaciones, instalaciones, soporte\n'
             '• Paquete/Kit: Combinación de productos (PC completa, kit gaming)')

    # Campos de precios personalizados
    precio_publico = fields.Float(
        string='Precio Público',
        digits='Product Price',
        help='Precio de venta al público general'
    )
    
    precio_mayor = fields.Float(
        string='Precio Mayor',
        digits='Product Price',
        help='Precio de venta al por mayor'
    )
    
    precio_gran_mayor = fields.Float(
        string='Precio Gran Mayor',
        digits='Product Price',
        help='Precio de venta para grandes volúmenes'
    )
    
    cantidad_gran_mayor = fields.Float(
        string='Cantidad Gran Mayor',
        default=1.0,
        help='Cantidad mínima para aplicar precio de gran mayor'
    )
    
    stock_minimo = fields.Float(
        string='Stock Mínimo',
        default=0.0,
        help='Cantidad mínima que debe mantenerse en inventario'
    )

    @api.onchange('tipo_producto_tecno')
    def _onchange_tipo_producto_tecno(self):
        """Sincronizar con el campo type de Odoo y proporcionar ayuda"""
        if self.tipo_producto_tecno == 'producto_fisico':
            self.type = 'consu'
        elif self.tipo_producto_tecno == 'servicio_tecnico':
            self.type = 'service'
        elif self.tipo_producto_tecno == 'paquete_kit':
            self.type = 'combo'

    @api.onchange('type')
    def _onchange_type_sync(self):
        """Sincronizar el campo personalizado cuando cambie el type original"""
        if self.type == 'consu':
            self.tipo_producto_tecno = 'producto_fisico'
        elif self.type == 'service':
            self.tipo_producto_tecno = 'servicio_tecnico'
        elif self.type == 'combo':
            self.tipo_producto_tecno = 'paquete_kit'

    @api.onchange('precio_publico')
    def _onchange_precio_publico(self):
        """Actualizar el precio de lista cuando cambie el precio público"""
        if self.precio_publico:
            self.list_price = self.precio_publico

    @api.onchange('list_price')
    def _onchange_list_price(self):
        """Sincronizar precio público con precio de lista"""
        if self.list_price and not self.precio_publico:
            self.precio_publico = self.list_price 

    @api.onchange('type')
    def _onchange_type_help(self):
        """Proporciona ayuda contextual según el tipo seleccionado"""
        if self.type == 'consu':
            return {
                'warning': {
                    'title': 'Producto Físico',
                    'message': 'Este tipo es para hardware y componentes que se almacenan físicamente (motherboards, RAM, etc.)'
                }
            }
        elif self.type == 'service':
            return {
                'warning': {
                    'title': 'Servicio Técnico',
                    'message': 'Este tipo es para servicios como reparaciones, instalaciones, soporte técnico'
                }
            }
        elif self.type == 'combo':
            return {
                'warning': {
                    'title': 'Paquete/Kit',
                    'message': 'Este tipo es para combinaciones de productos (ej: PC completa, kit de gaming)'
                }
            } 