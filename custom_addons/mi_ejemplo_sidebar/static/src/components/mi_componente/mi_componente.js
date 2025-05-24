/** @odoo-module **/

import { registry } from "@web/core/registry";
import { Component, useState } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
import { Sidebar } from "@custom_sidebar/components/sidebar/index";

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
        console.log("setup llamado =================================");
        this.orm = useService("orm");
        this.actionService = useService("action");
        
        this.state = useState({
            sidebarItems: SIDEBAR_ITEMS,
            contentTitle: "Bienvenido a Mi Componente con Sidebar",
            contentText: "Selecciona una opción del sidebar para comenzar",
            selectedItem: null,
        });
        
        console.log("Componente inicializado correctamente");
        
        this.sidebarCallbacks = {
            onItemClick: (item) => this.procesarItemClick(item)
        };
    }
    
    /**
     * Procesa el clic en un elemento del sidebar
     */
    procesarItemClick(item) {
        console.log("setup llamado #########################################");
        console.log("procesarItemClick llamado con:", item);
        try {
            if (!item) {
                console.warn("Se hizo clic en un elemento undefined");
                return;
            }

            if (this.state.selectedItem && this.state.selectedItem.id === item.id) {
                console.log("Elemento ya seleccionado, no se actualiza el estado.");
                return;
            }

            const name = item.name || "Sin nombre";
            
            this.state.selectedItem = item;
            this.state.contentTitle = `Has seleccionado: ${name}`;
            this.state.contentText = `Este es el contenido para el elemento ${name}. Aquí podrías mostrar diferentes vistas o contenido según el elemento seleccionado.`;
            
            if (item.action_id) {
                console.log("Ejecutando acción:", item.action_id);
                if (typeof item.action_id === 'string' && item.action_id.includes('.')) {
                    this.actionService.doAction(item.action_id);
                } else {
                    this.actionService.doAction(Number(item.action_id));
                }
            } else if (item.url) {
                console.log("[TEST] Se haría window.open a:", item.url);
                // window.open(item.url, '_blank');
            }
        } catch (error) {
            console.error("Error al procesar el clic en el sidebar:", error);
        }
    }
}

registry.category("actions").add("mi_ejemplo_sidebar.mi_componente", MiComponente); 