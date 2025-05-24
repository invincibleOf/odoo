/** @odoo-module **/

import { registry } from "@web/core/registry";
import { Component, useState } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
import { Sidebar } from "@custom_sidebar/components/sidebar/sidebar";

// Definir los items del sidebar como constante fuera de la clase
const SIDEBAR_ITEMS = [
    {
        id: 1,
        name: "Panel Principal",
        icon: "fa-home",
    },
    {
        id: 2,
        name: "Registros",
        icon: "fa-list",
        action_id: 'mi_ejemplo_sidebar.action_mi_ejemplo',
    },
    {
        id: 3,
        name: "Categoría",
        icon: "fa-folder",
        children: [
            {
                id: 31,
                name: "Elemento 1",
                icon: "fa-file",
            },
            {
                id: 32,
                name: "Elemento 2",
                icon: "fa-file-alt",
            }
        ]
    },
    {
        id: 4,
        name: "Ayuda",
        icon: "fa-question-circle",
        url: "https://www.odoo.com/es_ES/",
    }
];

/**
 * Componente de ejemplo que utiliza el sidebar
 */
class MiComponente extends Component {
    static template = "mi_ejemplo_sidebar.MiComponente";
    static components = { Sidebar };
    
    setup() {
        console.log("MiComponente setup llamado");
        this.orm = useService("orm");
        this.actionService = useService("action");
        this.notification = useService("notification");
        
        this.state = useState({
            sidebarItems: SIDEBAR_ITEMS,
            contentTitle: "Bienvenido a Mi Componente con Sidebar",
            contentText: "Selecciona una opción del sidebar para comenzar",
            selectedItemId: null,
        });
        
        console.log("MiComponente inicializado correctamente con", this.state.sidebarItems.length, "elementos");
    }
    
    /**
     * Procesa el clic en un elemento del sidebar
     */
    procesarItemClick(item) {
        console.log("procesarItemClick llamado con:", item);
        try {
            if (!item) {
                console.warn("Se hizo clic en un elemento undefined");
                return;
            }

            if (this.state.selectedItemId === item.id) {
                console.log("Elemento ya seleccionado, no se actualiza el estado.");
                return;
            }

            const name = item.name || "Sin nombre";
            
            // Solo guardamos el ID del elemento seleccionado
            this.state.selectedItemId = item.id;
            this.state.contentTitle = `Has seleccionado: ${name}`;
            this.state.contentText = `Este es el contenido para el elemento ${name}. Aquí podrías mostrar diferentes vistas o contenido según el elemento seleccionado.`;
            
            // Mostrar notificación
            this.notification.add(
                `Elemento seleccionado: ${name}`,
                { type: "info", sticky: false, title: "Mi Ejemplo Sidebar" }
            );
            
            if (item.action_id) {
                console.log("Ejecutando acción:", item.action_id);
                if (typeof item.action_id === 'string' && item.action_id.includes('.')) {
                    this.actionService.doAction(item.action_id);
                } else {
                    this.actionService.doAction(Number(item.action_id));
                }
            } else if (item.url) {
                console.log("Abriendo URL en nueva pestaña:", item.url);
                window.open(item.url, '_blank');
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
}

registry.category("actions").add("mi_ejemplo_sidebar.mi_componente", MiComponente); 