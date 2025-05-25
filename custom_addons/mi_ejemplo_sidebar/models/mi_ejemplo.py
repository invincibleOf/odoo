# -*- coding: utf-8 -*-

from odoo import models, fields, api, _

class MiEjemplo(models.Model):
    _name = 'mi.ejemplo'
    _description = 'Modelo de ejemplo para sidebar'
    
    name = fields.Char('Nombre', required=True)
    description = fields.Text('Descripción')
    date = fields.Date('Fecha', default=fields.Date.today)
    state = fields.Selection([
        ('draft', 'Borrador'),
        ('confirmed', 'Confirmado'),
        ('done', 'Realizado'),
    ], string='Estado', default='draft')
    
    def action_confirm(self):
        for record in self:
            record.state = 'confirmed'
            
    def action_done(self):
        for record in self:
            record.state = 'done'
            
    def action_draft(self):
        for record in self:
            record.state = 'draft' 