/** @odoo-module **/

/**
 * Punto de entrada principal para el módulo Tecno Inventory
 * Este archivo es importante para asegurar que las acciones se registren correctamente
 */

// Importar de forma explícita el registry para comprobar su existencia
import { registry } from "@web/core/registry";

// Importar el registro de componentes y acciones
import "../views/inventory_view/inventory_view_registry";

// Realizar una comprobación explícita del registro
const actionExists = registry.category("actions").contains("custom_inventory.inventory_view");
console.log("[Tecno Inventory] ¿Acción 'custom_inventory.inventory_view' registrada?", actionExists);

// Confirmar carga (solo en desarrollo)
console.log("Tecno Inventario: Módulo cargado correctamente");

// No exportamos nada, ya que los componentes están registrados directamente 

/**
 * Archivo de depuración para el módulo custom_inventory
 * Ayuda a identificar problemas con el sidebar y las acciones del cliente
 */

// Agregamos un manejador global de errores para detectar problemas
window.addEventListener('error', function(event) {
    console.error('[Tecno Inventory] Error detectado:', event.error);
    return false;
});

// Sobreescribimos temporalmente console.error para tener más información
const originalError = console.error;
console.error = function() {
    // Llamar a la función original
    originalError.apply(console, arguments);
    
    // Obtener el stack trace
    const stack = new Error().stack;
    console.log('[Tecno Inventory] Stack trace:', stack);
};

// Función para verificar que todo está cargado correctamente
function checkInventoryComponents() {
    console.log('[Tecno Inventory] Verificando componentes...');
    try {
        // Verificamos que estén disponibles los componentes principales
        const actionRegistry = odoo.__DEBUG__.services['action'].registry;
        console.log('[Tecno Inventory] Acción registrada:', 
                   actionRegistry.contains('custom_inventory.sidebar_view'));
        
        return true;
    } catch(e) {
        console.error('[Tecno Inventory] Error al verificar componentes:', e);
        return false;
    }
}

// Ejecutamos después de la carga
setTimeout(checkInventoryComponents, 2000); 