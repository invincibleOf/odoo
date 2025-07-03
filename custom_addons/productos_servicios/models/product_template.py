# -*- coding: utf-8 -*-

from odoo import models, fields

class ProductTemplate(models.Model):
    _inherit = 'product.template'

    stock_minimo = fields.Float(
        string='Stock Mínimo',
        default=0.0
    )
    precio_mayor = fields.Float(
        string='Precio al por mayor'
    )
    precio_gran_mayor = fields.Float(
        string='Precio gran por mayor'
    )
    cantidad_gran_mayor = fields.Float(
        string='Gran por mayor a partir de',
        default=1.0
    )