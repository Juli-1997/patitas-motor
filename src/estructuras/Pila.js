const Nodo = require("./Nodo");

class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    // Agregar un elemento a la cima de la pila
    apilar(dato) {
        const nuevoNodo = new Nodo(dato);

        nuevoNodo.siguiente = this.tope;
        this.tope = nuevoNodo;

        this.cantidad++;
    }

    // Retirar y devolver el elemento de la cima
    desapilar() {
        if (this.estaVacia()) {
            return null;
        }

        const dato = this.tope.dato;

        this.tope = this.tope.siguiente;
        this.cantidad--;

        return dato;
    }

    // Consultar el elemento de la cima sin retirarlo
    verTope() {
        if (this.estaVacia()) {
            return null;
        }

        return this.tope.dato;
    }

    // Comprobar si la pila está vacía
    estaVacia() {
        return this.cantidad === 0;
    }

    // Consultar la cantidad de elementos
    tamanio() {
        return this.cantidad;
    }
}

module.exports = Pila;
