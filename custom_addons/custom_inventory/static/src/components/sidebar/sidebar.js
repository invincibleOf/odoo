import { Component, useState } from "@odoo/owl";

/**
 * Componente de barra lateral super simplificado
 * Implementación mínima para mostrar la lista de opciones
 */
export class Sidebar extends Component {
    static template = "custom_inventory.Sidebar";
    
    static props = {
        items: { type: Array },
        onItemClick: { type: Function },
    };
    
    setup() {
        console.log("[Tecno Inventory] Sidebar.setup() - items:", this.props.items.length);
        
        // Estado mínimo
        this.state = useState({
            compact: false,
        });
    }
    
    /**
     * Gestionar clic en un ítem
     */
    handleItemClick(item) {
        console.log("[Tecno Inventory] Sidebar.handleItemClick:", item.name);
        if (this.props.onItemClick) {
            this.props.onItemClick(item);
        }
    }
    
    /**
     * Alternar modo compacto de la barra lateral
     */
    toggleCompact() {
        this.state.compact = !this.state.compact;
    }
    
    /**
     * Comprobar si un ítem está activo
     */
    isItemActive(itemId) {
        return this.props.items.some(item => item.id === itemId && item.active);
    }
}
