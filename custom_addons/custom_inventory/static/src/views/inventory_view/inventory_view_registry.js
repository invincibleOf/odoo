/** @odoo-module **/

import { registry } from "@web/core/registry";
import { InventoryView } from "./inventory_view";

// Definición estándar para una acción cliente de Odoo
const tecnoInventoryAction = {
    type: "ir.actions.client",
    tag: "custom_inventory.sidebar_view",
    name: "Tecno Inventario",
    component: InventoryView
};

// Registramos la acción del cliente con un formato más estándar
registry.category("actions").add("custom_inventory.sidebar_view", tecnoInventoryAction); 