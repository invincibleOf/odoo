/** @odoo-module **/

import { Component, useState, onMounted } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
// Importamos con la ruta estándar de Odoo
import { Sidebar } from "@custom_sidebar/components/sidebar/sidebar";

/**
 * Controlador de Vista para Tecno Inventario
 * Implementa una vista personalizada con barra lateral
 */
export class InventoryView extends Component {
    static template = "custom_inventory.InventoryView";
    static components = { Sidebar };
    
    // Props adaptadas para el controlador de vista
    static props = {
        "*": { optional: true }
    };
    
    /**
     * Método setup para inicializar el componente
     */
    setup() {
        console.log("InventoryView setup llamado");
        
        // Servicios de Odoo
        this.orm = useService("orm");
        this.actionService = useService("action");
        this.notification = useService("notification");
        
        // Estado del componente
        this.state = useState({
            selectedItemId: null,
            sidebarItems: [
                {
                    id: 1,
                    name: 'Dashboard',
                    icon: 'fa-tachometer-alt',
                    children: [
                        {
                            id: 11,
                            name: 'Tablero',
                            icon: 'fa-dashboard'
                        },
                        {
                            id: 12,
                            name: 'Análisis',
                            icon: 'fa-chart-bar'
                        }
                    ]
                },
                {
                    id: 2,
                    name: 'Inventario',
                    icon: 'fa-boxes',
                    children: [
                        {
                            id: 21,
                            name: 'Existencias',
                            icon: 'fa-cubes',
                            action_id: 'custom_inventory.action_custom_inventory_quants'
                        },
                        {
                            id: 22,
                            name: 'Movimientos',
                            icon: 'fa-exchange-alt',
                            action_id: 'stock.action_stock_moves_report'
                        }
                    ]
                },
                {
                    id: 3,
                    name: 'Productos',
                    icon: 'fa-tag',
                    action_id: 'stock.product_template_action_product'
                },
                {
                    id: 4,
                    name: 'Configuración',
                    icon: 'fa-cogs',
                    children: [
                        {
                            id: 41,
                            name: 'Ubicaciones',
                            icon: 'fa-map-marker-alt',
                            action_id: 'custom_inventory.action_custom_inventory_locations'
                        },
                        {
                            id: 42,
                            name: 'Almacenes',
                            icon: 'fa-warehouse',
                            action_id: 'stock.action_warehouse_form'
                        }
                    ]
                }
            ]
        });
        
        onMounted(() => {
            // Activar primer elemento con contenido
            const firstItem = this.findFirstSelectableItem(this.state.sidebarItems);
            if (firstItem) {
                this.state.selectedItemId = firstItem.id;
            }
            console.log("InventoryView montado correctamente");
        });
    }
    
    /**
     * Encuentra el primer elemento seleccionable (que no sea solo categoría)
     */
    findFirstSelectableItem(items) {
        if (!items || !items.length) return null;
        
        for (const item of items) {
            if (item.children && item.children.length > 0) {
                const childItem = this.findFirstSelectableItem(item.children);
                if (childItem) return childItem;
            } else {
                return item;
            }
        }
        return items[0]; // Fallback
    }
    
    /**
     * Maneja el clic en un elemento del sidebar
     */
    handleSidebarItemClick(item) {
        console.log("handleSidebarItemClick llamado con:", item);
        try {
            if (!item) {
                console.warn("Se hizo clic en un elemento undefined");
                return;
            }
            
            if (this.state.selectedItemId === item.id) {
                console.log("Elemento ya seleccionado, no se actualiza el estado.");
                return;
            }
            
            this.state.selectedItemId = item.id;
            
            // Mostrar notificación
            this.notification.add(
                `Sección seleccionada: ${item.name}`,
                { type: "info", sticky: false, title: "Tecno Inventario" }
            );
            
            // Ejecutar acción si existe
            if (item.action_id) {
                console.log("Ejecutando acción:", item.action_id);
                try {
                    if (typeof item.action_id === 'string' && item.action_id.includes('.')) {
                        this.actionService.doAction(item.action_id);
                    } else {
                        this.actionService.doAction(Number(item.action_id));
                    }
                } catch (actionError) {
                    console.error("Error al ejecutar acción:", actionError);
                    this.notification.add(
                        "No se pudo ejecutar la acción solicitada",
                        { type: "warning", sticky: false }
                    );
                }
            }
        } catch (error) {
            console.error("Error al procesar el clic en el sidebar:", error);
            this.notification.add(
                "Error al procesar la selección del sidebar",
                { type: "danger", sticky: false }
            );
        }
    }
    
    /**
     * Obtiene el elemento seleccionado actual
     */
    get selectedItem() {
        if (!this.state.selectedItemId) return null;
        
        // Buscar el elemento en la estructura jerárquica
        const findItem = (items) => {
            for (const item of items) {
                if (item.id === this.state.selectedItemId) {
                    return item;
                }
                if (item.children) {
                    const found = findItem(item.children);
                    if (found) return found;
                }
            }
            return null;
        };
        
        return findItem(this.state.sidebarItems);
    }
    
    /**
     * Método requerido para controladores de vista
     */
    get title() {
        return "Tecno Inventario";
    }
}
