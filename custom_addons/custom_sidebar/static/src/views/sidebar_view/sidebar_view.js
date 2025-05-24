/** @odoo-module **/

import { registry } from "@web/core/registry";
import { Component, useState, onWillStart } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
import { Sidebar } from "../../components/sidebar/sidebar";

/**
 * Componente de vista que utiliza el sidebar
 */
class SidebarView extends Component {
    static template = "custom_sidebar.SidebarView";
    static components = { Sidebar };
    
    setup() {
        this.orm = useService("orm");
        this.actionService = useService("action");
        this.notification = useService("notification");
        
        // Contador para identificar eventos de clic
        this.clickCounter = 0;
        
        // Datos de ejemplo para el sidebar (en caso de que falle la carga desde el servidor)
        this.staticItems = [
            {
                id: 100,
                name: "Inicio",
                icon: "fa-home",
                children: [
                    { id: 101, name: "Dashboard", icon: "fa-tachometer-alt" },
                    { id: 102, name: "Configuración", icon: "fa-cog" }
                ]
            },
            {
                id: 200,
                name: "Ventas",
                icon: "fa-chart-line"
            },
            {
                id: 300,
                name: "Inventario",
                icon: "fa-warehouse"
            }
        ];
        
        // Estado del componente
        this.state = useState({
            sidebarItems: this.staticItems,
            selectedItemId: null,
            loading: true,
            error: null
        });
        
        onWillStart(async () => {
            await this.loadSidebarItems();
            this.selectFirstItemIfNeeded();
        });
    }
    
    /**
     * Carga los elementos del sidebar desde el servidor
     */
    async loadSidebarItems() {
        try {
            this.state.loading = true;
            
            const items = await this.orm.call(
                'custom.sidebar.item',
                'get_sidebar_items',
                []
            );
            
            console.log("[DEBUG] Elementos recibidos del servidor:", items);
            
            if (items && items.length) {
                this.state.sidebarItems = items;
            }
            
            this.state.loading = false;
        } catch (error) {
            console.error("Error loading sidebar items:", error);
            this.state.error = "Error al cargar los elementos del sidebar: " + (error.message || String(error));
            this.state.loading = false;
        }
    }
    
    /**
     * Selecciona el primer elemento solo una vez
     */
    selectFirstItemIfNeeded() {
        if (!this.state.selectedItemId && this.state.sidebarItems.length > 0) {
            const firstItem = this.findFirstNonCategoryItem(this.state.sidebarItems);
            if (firstItem) {
                this.state.selectedItemId = firstItem.id;
                console.log("Elemento seleccionado inicialmente:", firstItem.name);
            }
        }
    }
    
    /**
     * Encuentra el primer elemento que no es una categoría
     */
    findFirstNonCategoryItem(items) {
        for (const item of items) {
            if (item.children && item.children.length > 0) {
                return item.children[0];
            } else if (!item.children) {
                return item;
            }
        }
        return null;
    }
    
    /**
     * Encuentra un elemento por su ID
     */
    findItemById(itemId) {
        const findInItems = (items) => {
            for (const item of items) {
                if (item.id === itemId) {
                    return item;
                }
                if (item.children && item.children.length > 0) {
                    const found = findInItems(item.children);
                    if (found) return found;
                }
            }
            return null;
        };
        
        return findInItems(this.state.sidebarItems);
    }
    
    /**
     * Maneja el clic en un elemento del sidebar
     */
    handleItemClick(item) {
        if (!item) return;
        
        // Guardamos solo el ID del elemento seleccionado
        this.state.selectedItemId = item.id;
        
        // Mostramos una notificación
        this.notification.add(
            `Elemento seleccionado: ${item.name}`,
            { type: "info", sticky: false, title: "Sidebar" }
        );
        
        // Log para depuración
        console.log(`[Clic #${++this.clickCounter}] Elemento seleccionado: ${item.name} (ID: ${item.id})`);
    }
    
    /**
     * Obtiene el elemento seleccionado actual
     */
    get selectedItem() {
        if (!this.state.selectedItemId) return null;
        return this.findItemById(this.state.selectedItemId);
    }
}

// Registrar el componente como una acción del cliente
registry.category("actions").add("custom_sidebar.sidebar_view", SidebarView); 