# -*- coding: utf-8 -*-

from odoo import models, fields, api, _
from odoo.exceptions import UserError

class CustomStockQuant(models.Model):
    _inherit = 'stock.quant'
    
    # Añadir campos personalizados
    custom_reference = fields.Char('Referencia Personalizada')
    last_inventory_date = fields.Date('Última fecha de inventario')
    
    # Sobreescribir método existente
    @api.model
    def _get_inventory_fields_create(self):
        """ Devuelve los campos que se usarán para crear un quant al hacer inventario """
        res = super(CustomStockQuant, self)._get_inventory_fields_create()
        res.append('custom_reference')
        res.append('last_inventory_date')
        return res
    
    # Añadir un método personalizado
    def update_custom_reference(self):
        for quant in self:
            if not quant.custom_reference:
                quant.custom_reference = f"TP-{quant.product_id.default_code or ''}-{quant.location_id.id}"