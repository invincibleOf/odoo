/** @odoo-module **/

import { registry } from "@web/core/registry";
import { InventoryView } from "./inventory_view";

// Registramos la acción del cliente de forma directa
registry.category("actions").add("custom_inventory.sidebar_view", InventoryView); 