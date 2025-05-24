# -*- coding: utf-8 -*-

from odoo import models, fields, api

class CustomStockLocation(models.Model):
    _inherit = 'stock.location'
    
    # Añadir campos personalizados
    is_priority = fields.Boolean('Ubicación Prioritaria', default=False)
    custom_barcode = fields.Char('Código de Barras Personalizado')
    
    # Añadir un método personalizado
    def action_generate_custom_barcode(self):
        for location in self:
            if not location.custom_barcode:
                location.custom_barcode = f"LOC-{location.id}-{location.name.replace(' ', '-')}"
