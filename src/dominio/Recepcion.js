const Cola = require("../estructuras/Cola");
class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    // Registrar una mascota según el tipo de atención
    registrarLlegada(turno) {
        if (turno.tipo === "Urgencia") {
            this.urgencias.encolar(turno);
        } else if (turno.tipo === "General") {
            this.generales.encolar(turno);
        } else {
            throw new Error("Tipo de atención no válido");
        }
    }

    
llamarSiguiente() {
    if (!this.urgencias.estaVacia()) {
        return this.urgencias.desencolar();
    }

    if (!this.generales.estaVacia()) {
        return this.generales.desencolar();
    }

    console.log("Sala vacía: no hay mascotas esperando.");
    return null;
}
}

module.exports = Recepcion;
