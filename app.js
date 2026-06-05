// app.js

// Importamos las funciones desde nuestro módulo
import { registrarDestino, obtenerItinerario } from './viajes.js';

const mostrarItinerario = () => {
    const viajes = obtenerItinerario();
    
    console.log("=== Tu Itinerario de Viaje ===");
    
    if (viajes.length === 0) {
        console.log("No hay viajes registrados.");
        return;
    }

    // Usamos forEach en lugar del for tradicional
    viajes.forEach((viaje, index) => {
        // Usamos Template Literals (ES6) para interpolar variables fácilmente
        console.log(`Viaje ${index + 1}:`);
        console.log(`- Destino: ${viaje.destino}`);
        console.log(`- Fecha: ${viaje.fecha}`);
        console.log(`- Transporte: ${viaje.transporte}`);
        console.log(`- Personas: ${viaje.numPersonas}`);
        console.log(`- Costo Total Estimado: $${viaje.costo}`);
        console.log("---------------------------------");
    });
};

// === Pruebas de la Aplicación ===

// Registramos viajes usando nuestra funcionalidad extendida
registrarDestino('Paris', '2026-08-15', 'Avion', 2);
registrarDestino('Tokio', '2026-11-01', 'Tren', 4); 
registrarDestino('Cancun', '2027-01-10', 'Autobus', 1);

// Mostramos los resultados
mostrarItinerario();