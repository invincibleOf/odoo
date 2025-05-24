/** @odoo-module */

import { Component, useState, onWillUpdateProps } from "@odoo/owl";

/**
 * Componente Sidebar reutilizable para Odoo 18
 * 
 * Proporciona una barra lateral que puede utilizarse en diferentes vistas
 * con soporte para íconos, categorías y gestión de eventos.
 */
export class Sidebar extends Component {
    static template = "custom_sidebar.Sidebar";
    
    static props = {
        // Lista de elementos para mostrar en el sidebar
        items: { type: Array },
        // Callback que se llama cuando se hace clic en un elemento
        onItemClick: { type: Function, optional: true },
        // Título del sidebar (opcional)
        title: { type: String, optional: true },
        // Si el sidebar debe estar en modo compacto inicialmente
        initialCompact: { type: Boolean, optional: true },
        // NUEVO: ID del elemento activo controlado por el padre
        activeItemId: { type: Number, optional: true },
    };
    
    static defaultProps = {
        title: "Menú",
        initialCompact: false,
    };
    
    /**
     * Inicialización del componente
     */
    setup() {
        // Estado interno del componente
        this.state = useState({
            compact: this.props.initialCompact || false,
            activeItemId: this.props.activeItemId || null,
        });
        
        // Actualizamos el estado cuando cambian las props
        onWillUpdateProps(nextProps => {
            if (nextProps.activeItemId !== undefined) {
                this.state.activeItemId = nextProps.activeItemId;
            }
        });
    }
    
    // Verifica si un elemento es una categoría (tiene hijos)
    isCategory(item) {
        return item && item.children && item.children.length > 0;
    }
    
    // Determina si un elemento está activo
    isItemActive(itemId) {
        return (this.props.activeItemId !== undefined) 
            ? this.props.activeItemId === itemId
            : this.state.activeItemId === itemId;
            }
    
    // Alterna el modo compacto
    toggleCompact() {
        this.state.compact = !this.state.compact;
    }
    
    // Maneja el clic en un elemento del sidebar
    onItemClicked(item, event) {
        // Prevenir comportamiento por defecto
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        
        // Actualizar el estado local
        if (item && item.id) {
            this.state.activeItemId = item.id;
        }
        
        // Notificar al componente padre
        if (this.props.onItemClick && typeof this.props.onItemClick === "function") {
            this.props.onItemClick(item);
        }
    }
} 