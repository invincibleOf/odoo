/** @odoo-module **/

import { Component, useState, onMounted } from "@odoo/owl";
// Importamos desde el path relativo del módulo
import { Sidebar } from "../../../../../custom_sidebar/static/src/components/sidebar/index";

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
        // Estado simplificado
        this.state = useState({
            activeItem: null,
            sidebarItems: [
                {
                    id: 1,
                    name: 'Dashboard',
                    icon: 'fa-tachometer-alt',
                    active: true,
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
                            icon: 'fa-cubes'
                        },
                        {
                            id: 22,
                            name: 'Movimientos',
                            icon: 'fa-exchange-alt'
                        }
                    ]
                },
                {
                    id: 3,
                    name: 'Configuración',
                    icon: 'fa-cogs'
                }
            ]
        });
        
        onMounted(() => {
            // Activar primer elemento
            this.state.activeItem = this.findFirstItem(this.state.sidebarItems);
        });
    }
    
    /**
     * Encuentra el primer elemento no categoría (o el primer hijo de una categoría)
     */
    findFirstItem(items) {
        if (!items || !items.length) return null;
        
        for (const item of items) {
            if (item.children && item.children.length > 0) {
                return item.children[0];
            }
            return item;
        }
        return null;
    }
    
    /**
     * Maneja el clic en un elemento del sidebar
     */
    handleSidebarItemClick(item) {
        if (!item) return;
        this.state.activeItem = item;
    }
    
    /**
     * Método requerido para controladores de vista
     */
    get title() {
        return "Tecno Inventario";
    }
}
