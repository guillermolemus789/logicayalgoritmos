// viajes.js


const itinerario = [];

// Función de flecha para calcular el costo.
export const calcularCosto = (destino, transporte, numPersonas = 1) => {
    let costoDestino = 0;
    let costoTransporte = 0;

    switch(destino.toLowerCase()) {
        case 'paris': costoDestino = 500; break;
        case 'tokio': costoDestino = 800; break;
        case 'cancun': costoDestino = 300; break;
        default: costoDestino = 200;
    }

    switch(transporte.toLowerCase()) {
        case 'avion': costoTransporte = 400; break;
        case 'tren': costoTransporte = 150; break;
        case 'autobus': costoTransporte = 50; break;
        default: costoTransporte = 0;
    }

    let costoTotal = (costoDestino + costoTransporte) * numPersonas;
    
    // Descuento del 10% si viajan más de 3 personas 
    if (numPersonas > 3) {
        costoTotal *= 0.9; 
    }
    
    return costoTotal;
};

// Función de flecha para registrar el destino
export const registrarDestino = (destino, fecha, transporte, numPersonas = 1) => {

    const costo = calcularCosto(destino, transporte, numPersonas);
    
    const nuevoViaje = {
        destino,
        fecha,
        transporte,
        numPersonas,
        costo
    };
    
    itinerario.push(nuevoViaje);
};

// Función para obtener los viajes
export const obtenerItinerario = () => itinerario;