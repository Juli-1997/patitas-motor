const Nodo = require("./Nodo");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    // Agregar un elemento al final de la cola
    encolar(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.frente = nuevoNodo;
            this.final = nuevoNodo;
        } else {
            this.final.siguiente = nuevoNodo;
            this.final = nuevoNodo;
        }

        this.cantidad++;
    }

    // Retirar el primer elemento de la cola
    desencolar() {
        if (this.estaVacia()) {
            return null;
        }

        const datoEliminado = this.frente.dato;

        this.frente = this.frente.siguiente;
        this.cantidad--;

        if (this.cantidad === 0) {
            this.frente = null;
            this.final = null;
        }

        return datoEliminado;
    }

    // Consultar el primer elemento sin retirarlo
    verFrente() {
        if (this.estaVacia()) {
            return null;
        }

        return this.frente.dato;
    }

    // Comprobar si la cola está vacía
    estaVacia() {
        return this.cantidad === 0;
    }

    // Consultar la cantidad de elementos
    tamanio() {
        return this.cantidad;
    }
}

module.exports = Cola;
