# -*- coding: utf-8 -*-

from odoo import models, fields

class StockWarehouse(models.Model):
    _inherit = 'stock.warehouse'

    descripcion = fields.Text(string='Descripción adicional') 