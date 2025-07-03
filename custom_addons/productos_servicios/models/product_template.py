# -*- coding: utf-8 -*-

from odoo import models, fields

class ProductTemplate(models.Model):
    _inherit = 'product.template'

    stock_minimo = fields.Float(
        string='Stock Mínimo',
        default=0.0
    )