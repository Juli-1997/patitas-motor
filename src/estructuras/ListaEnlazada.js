const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    // Agregar al final - O(1)
    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }

        this.tamanio++;
    }

    // Agregar al inicio - O(1)
    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            nuevoNodo.siguiente = this.cabeza;
            this.cabeza = nuevoNodo;
        }

        this.tamanio++;
    }

    // Recorrer - O(n)
    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    // Convertir a arreglo - O(n)
    aArreglo() {
        const arreglo = [];

        this.recorrer((dato) => {
            arreglo.push(dato);
        });

        return arreglo;
    }

    // Buscar un dato que cumpla una condición - O(n)
    buscar(condicion) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }

            actual = actual.siguiente;
        }

        return null;
    }

    // Insertar después del primer nodo que cumpla la condición - O(n)
    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevoNodo = new Nodo(dato);

                nuevoNodo.siguiente = actual.siguiente;
                actual.siguiente = nuevoNodo;

                if (actual === this.cola) {
                    this.cola = nuevoNodo;
                }

                this.tamanio++;

                return true;
            }

            actual = actual.siguiente;
        }

        return false;
    }

    // Insertar un elemento en una posición específica - O(n)
    insertarEnPosicion(indice, dato) {
        if (indice < 0 || indice > this.tamanio) {
            return false;
        }

        if (indice === 0) {
            this.agregarAlInicio(dato);
            return true;
        }

        if (indice === this.tamanio) {
            this.agregarAlFinal(dato);
            return true;
        }

        let actual = this.cabeza;
        let posicion = 0;

        while (posicion < indice - 1) {
            actual = actual.siguiente;
            posicion++;
        }

        const nuevoNodo = new Nodo(dato);

        nuevoNodo.siguiente = actual.siguiente;
        actual.siguiente = nuevoNodo;

        this.tamanio++;

        return true;
    }


    // Eliminar el primer nodo que cumpla una condición - O(n)
    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                // Caso 1: eliminar la cabeza
                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                } else {
                    // Caso 2 y 3: eliminar un nodo intermedio o la cola
                    anterior.siguiente = actual.siguiente;
                }

                // Si se eliminó la cola, actualizarla
                if (actual === this.cola) {
                    this.cola = anterior;
                }

                this.tamanio--;

                // Si la lista quedó vacía
                if (this.tamanio === 0) {
                    this.cabeza = null;
                    this.cola = null;
                }

                return actual.dato;
            }

            anterior = actual;
            actual = actual.siguiente;
        }

        return null;
    }


    // =========================================
    // OPERACIONES RECURSIVAS
    // =========================================

    // Obtener tamaño de forma recursiva
    tamanioRecursivo() {
        return this._contarNodos(this.cabeza);
    }

    _contarNodos(nodo) {
        // Caso base
        if (nodo === null) {
            return 0;
        }

        // Caso recursivo
        return 1 + this._contarNodos(nodo.siguiente);
    }

    // Calcular costo total de forma recursiva
    costoTotalRecursivo() {
        return this._sumarCostos(this.cabeza);
    }

    _sumarCostos(nodo) {
        // Caso base
        if (nodo === null) {
            return 0;
        }

        // Caso recursivo
        return nodo.dato.costo + this._sumarCostos(nodo.siguiente);
    }

    // Buscar un dato de forma recursiva
    buscarRecursivo(condicion) {
        return this._buscarNodo(this.cabeza, condicion);
    }

    _buscarNodo(nodo, condicion) {
        // Caso base: llegamos al final
        if (nodo === null) {
            return null;
        }

        // Comprobar si el dato cumple la condición
        if (condicion(nodo.dato)) {
            return nodo.dato;
        }

        // Continuar con el siguiente nodo
        return this._buscarNodo(nodo.siguiente, condicion);
    }


    // Imprimir la lista desde el último nodo hasta el primero
    imprimirAlReves() {
        this._imprimirInverso(this.cabeza);
    }

    _imprimirInverso(nodo) {
        // Caso base: llegamos al final
        if (nodo === null) {
            return;
        }

        // Primero avanzar hasta el último nodo
        this._imprimirInverso(nodo.siguiente);

        // Después imprimir al regresar de las llamadas
        console.log(nodo.dato);
    }


    // Verificar si está vacía - O(1)
    estaVacia() {
        return this.tamanio === 0;
    }

    // Obtener tamaño - O(1)
    obtenerTamanio() {
        return this.tamanio;
    }
}

module.exports = ListaEnlazada;
