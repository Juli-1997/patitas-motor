const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
    constructor() {
        // Aquí se guardará una lista enlazada por cada mascota
        this.historiales = {};
    }

    // Registrar una atención para una mascota
    registrarAtencion(mascota, atencion) {
        // Si la mascota todavía no tiene historial, crear uno
        if (!this.historiales[mascota]) {
            this.historiales[mascota] = new ListaEnlazada();
        }

        // Agregar la atención al final de su historial
        this.historiales[mascota].agregarAlFinal(atencion);
    }

    // Obtener el historial de una mascota
    obtenerHistorial(mascota) {
        return this.historiales[mascota] || null;
    }

    // Obtener los nombres de todas las mascotas registradas
    obtenerMascotas() {
        return Object.keys(this.historiales);
    }
}

module.exports = RegistroClinico;
