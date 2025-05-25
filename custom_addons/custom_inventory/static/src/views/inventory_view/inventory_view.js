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
            currentView: null, // Nueva propiedad para trackear la vista actual
            sidebarItems: [
                {
                    id: 1,
                    name: 'Panel Principal',
                    icon: 'fa-home',
                    children: [
                        {
                            id: 11,
                            name: 'Tablero',
                            icon: 'fa-tachometer-alt',
                            action_id: 'custom_inventory.action_custom_inventory_dashboard'
                        },
                        {
                            id: 12,
                            name: 'Resumen Inventario',
                            icon: 'fa-chart-pie',
                            action_id: 'stock.action_stock_quant_pivot'
                        },
                        {
                            id: 13,
                            name: 'Alertas de Stock',
                            icon: 'fa-exclamation-triangle',
                            action_id: 'stock.action_orderpoint_tree'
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
                            name: 'Movimientos de Stock',
                            icon: 'fa-exchange-alt',
                            action_id: 'stock.action_stock_move_line'
                        },
                        {
                            id: 23,
                            name: 'Transferencias',
                            icon: 'fa-truck',
                            action_id: 'stock.action_picking_tree_all'
                        },
                        {
                            id: 24,
                            name: 'Ajustes de Inventario',
                            icon: 'fa-balance-scale',
                            action_id: 'stock.action_inventory_tree'
                        },
                        {
                            id: 25,
                            name: 'Histórico de Stock',
                            icon: 'fa-history',
                            action_id: 'stock.action_stock_move_tree'
                        }
                    ]
                },
                {
                    id: 3,
                    name: 'Productos',
                    icon: 'fa-tag',
                    children: [
                        {
                            id: 31,
                            name: 'Todos los Productos',
                            icon: 'fa-list',
                            action_id: 'stock.product_template_action_product'
                        },
                        {
                            id: 32,
                            name: 'Variantes de Producto',
                            icon: 'fa-clone',
                            action_id: 'product.product_normal_action_sell'
                        },
                        {
                            id: 33,
                            name: 'Categorías',
                            icon: 'fa-folder',
                            action_id: 'product.product_category_action_form'
                        },
                        {
                            id: 34,
                            name: 'Listas de Precios',
                            icon: 'fa-tags',
                            action_id: 'product.product_pricelist_action2'
                        }
                    ]
                },
                {
                    id: 4,
                    name: 'Operaciones',
                    icon: 'fa-cogs',
                    children: [
                        {
                            id: 41,
                            name: 'Recepciones',
                            icon: 'fa-download',
                            action_id: 'stock.action_picking_tree_incoming'
                        },
                        {
                            id: 42,
                            name: 'Entregas',
                            icon: 'fa-upload',
                            action_id: 'stock.action_picking_tree_outgoing'
                        },
                        {
                            id: 43,
                            name: 'Devoluciones',
                            icon: 'fa-undo',
                            action_id: 'stock.action_picking_tree_return'
                        },
                        {
                            id: 44,
                            name: 'Scrapping',
                            icon: 'fa-trash',
                            action_id: 'stock.action_stock_scrap'
                        }
                    ]
                },
                {
                    id: 5,
                    name: 'Configuración',
                    icon: 'fa-sliders-h',
                    children: [
                        {
                            id: 51,
                            name: 'Ubicaciones',
                            icon: 'fa-map-marker-alt',
                            action_id: 'custom_inventory.action_custom_inventory_locations'
                        },
                        {
                            id: 52,
                            name: 'Almacenes',
                            icon: 'fa-warehouse',
                            action_id: 'stock.action_warehouse_form'
                        },
                        {
                            id: 53,
                            name: 'Rutas',
                            icon: 'fa-route',
                            action_id: 'stock.action_stock_route_tree'
                        },
                        {
                            id: 54,
                            name: 'Reglas de Stock',
                            icon: 'fa-sitemap',
                            action_id: 'stock.action_stock_rule_tree'
                        },
                        {
                            id: 55,
                            name: 'Tipos de Operación',
                            icon: 'fa-tasks',
                            action_id: 'stock.action_picking_type_tree'
                        }
                    ]
                },
                {
                    id: 6,
                    name: 'Reportes',
                    icon: 'fa-chart-bar',
                    children: [
                        {
                            id: 61,
                            name: 'Valoración de Inventario',
                            icon: 'fa-dollar-sign',
                            action_id: 'stock_account.action_stock_valuation_layer'
                        },
                        {
                            id: 62,
                            name: 'Análisis de Productos',
                            icon: 'fa-analytics',
                            action_id: 'product.product_template_action'
                        },
                        {
                            id: 63,
                            name: 'Reporte de Movimientos',
                            icon: 'fa-chart-line',
                            action_id: 'stock.action_stock_move_report'
                        },
                        {
                            id: 64,
                            name: 'Pronóstico de Stock',
                            icon: 'fa-chart-area',
                            action_id: 'stock.action_report_stock_forecast'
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
            
            // Si el elemento tiene una acción, navegar directamente
            if (item.action_id) {
                this.notification.add(
                    `Abriendo ${item.name}...`,
                    { type: "info", sticky: false, title: "Tecno Inventario" }
                );
                
                // Navegación directa a la vista
                this.actionService.doAction(item.action_id);
                return;
            }
            
            // Si no tiene acción, solo actualizar la selección para mostrar información
            if (this.state.selectedItemId === item.id) {
                console.log("Elemento ya seleccionado, no se actualiza el estado.");
                return;
            }
            
            this.state.selectedItemId = item.id;
            this.state.currentView = {
                ...item,
                description: this.getItemDescription(item),
                hasAction: false
            };
            
            this.notification.add(
                `Información de: ${item.name}`,
                { type: "info", sticky: false, title: "Tecno Inventario" }
            );
            
        } catch (error) {
            console.error("Error al procesar el clic en el sidebar:", error);
            this.notification.add(
                "Error al procesar la selección del sidebar",
                { type: "danger", sticky: false }
            );
        }
    }
    
    /**
     * Abre la acción en una nueva pestaña manteniendo el sidebar
     */
    openActionInNewTab(item) {
        if (item && item.action_id) {
            try {
                // Abrir la acción en una nueva pestaña del navegador
                this.actionService.doAction(item.action_id, {
                    target: 'new'
                });
                
                this.notification.add(
                    `Abriendo ${item.name} en nueva pestaña`,
                    { type: "success", sticky: false }
                );
                
            } catch (error) {
                console.error("Error al abrir acción:", error);
                this.notification.add(
                    "No se pudo abrir la vista solicitada",
                    { type: "warning", sticky: false }
                );
            }
        }
    }
    
    /**
     * Obtiene una descripción detallada para cada elemento
     */
    getItemDescription(item) {
        const descriptions = {
            // Panel Principal
            11: "Visualiza un resumen completo de tu inventario con métricas clave, productos con stock bajo y estadísticas generales.",
            12: "Análisis detallado de existencias con gráficos dinámicos y reportes pivotantes para tomar decisiones informadas.",
            13: "Configura y visualiza alertas automáticas cuando los productos alcancen niveles mínimos de stock.",
            
            // Inventario
            21: "Consulta las existencias actuales de todos los productos con información de ubicaciones y cantidades disponibles.",
            22: "Revisa todos los movimientos de stock registrados en el sistema con detalles de origen y destino.",
            23: "Gestiona recepciones, entregas y transferencias internas entre ubicaciones y almacenes.",
            24: "Realiza ajustes de inventario para corregir discrepancias entre stock físico y del sistema.",
            25: "Consulta el historial completo de movimientos de stock para auditoría y seguimiento.",
            
            // Productos
            31: "Administra el catálogo completo de productos con información detallada, precios y configuraciones.",
            32: "Gestiona las variantes de productos (tallas, colores, etc.) y sus características específicas.",
            33: "Organiza los productos en categorías jerárquicas para una mejor gestión y búsqueda.",
            34: "Configura diferentes listas de precios para clientes, canales de venta o condiciones especiales.",
            
            // Operaciones
            41: "Procesa las recepciones de mercancía de proveedores y actualiza automáticamente el inventario.",
            42: "Gestiona las entregas a clientes con picking lists, empaquetado y seguimiento de envíos.",
            43: "Maneja devoluciones de clientes y ajustes de stock por productos defectuosos o cambios.",
            44: "Registra productos dados de baja, dañados o obsoletos para mantener el inventario actualizado.",
            
            // Configuración
            51: "Define y organiza las ubicaciones físicas de tu almacén para un control preciso del stock.",
            52: "Configura almacenes principales, rutas de distribución y políticas de stock por ubicación.",
            53: "Establece rutas automáticas para optimizar los flujos de productos entre ubicaciones.",
            54: "Define reglas de abastecimiento, reordenamiento y políticas de stock para cada producto.",
            55: "Configura tipos de operaciones (recepciones, entregas, transferencias) con sus flujos específicos.",
            
            // Reportes
            61: "Consulta la valoración monetaria de tu inventario con métodos de costeo FIFO, LIFO o promedio.",
            62: "Analiza el rendimiento de productos, rotación de inventario y tendencias de ventas.",
            63: "Genera reportes detallados de todos los movimientos de stock con filtros personalizables.",
            64: "Proyecta las necesidades futuras de stock basado en tendencias históricas y estacionalidad."
        };
        
        return descriptions[item.id] || `Funcionalidad relacionada con ${item.name}. Utiliza esta sección para gestionar aspectos específicos de tu inventario.`;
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
