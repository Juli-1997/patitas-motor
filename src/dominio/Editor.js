const RegistroClinico = require("./RegistroClinico");
const Pila = require("../estructuras/Pila");

class Editor {
    constructor() {
        this.registro = new RegistroClinico();
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    // Vaciar la pila de rehacer cuando aparece una acción nueva
    limpiarRehacer() {
        while (!this.pilaRehacer.estaVacia()) {
            this.pilaRehacer.desapilar();
        }
    }

    // Agregar una atención
    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);

        this.limpiarRehacer();

        this.pilaDeshacer.apilar({
            tipo: "agregar",
            mascota,
            atencion
        });
    }

    // Eliminar una atención
    eliminar(mascota, condicion) {
        const lista = this.registro.obtenerHistorial(mascota);

        if (!lista) {
            return null;
        }

        const elementos = lista.aArreglo();
        const indice = elementos.findIndex(condicion);

        if (indice === -1) {
            return null;
        }

        const eliminada = lista.eliminar(condicion);

        this.limpiarRehacer();

        this.pilaDeshacer.apilar({
            tipo: "eliminar",
            mascota,
            atencion: eliminada,
            indice
        });

        return eliminada;
    }

    // Deshacer la última acción
    deshacer() {
        const accion = this.pilaDeshacer.desapilar();

        if (!accion) {
            return false;
        }

        const lista = this.registro.obtenerHistorial(accion.mascota);

        if (accion.tipo === "agregar") {
            lista.eliminar(atencion => atencion === accion.atencion);
        }

        if (accion.tipo === "eliminar") {
            lista.insertarEnPosicion(accion.indice, accion.atencion);
        }

        this.pilaRehacer.apilar(accion);

        return true;
    }

    // Rehacer la última acción deshecha
    rehacer() {
        const accion = this.pilaRehacer.desapilar();

        if (!accion) {
            return false;
        }

        const lista = this.registro.obtenerHistorial(accion.mascota);

        if (accion.tipo === "agregar") {
            this.registro.registrarAtencion(
                accion.mascota,
                accion.atencion
            );
        }

        if (accion.tipo === "eliminar") {
            lista.eliminar(atencion => atencion === accion.atencion);
        }

        this.pilaDeshacer.apilar(accion);

        return true;
    }

    obtenerHistorial(mascota) {
        const lista = this.registro.obtenerHistorial(mascota);
        return lista ? lista.aArreglo() : [];
    }
}

module.exports = Editor;
