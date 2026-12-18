const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/ListaEnlazada");

// Comprobar cabeza, cola, tamaño y conexión final
function comprobarEstado(lista, cabeza, cola, tamanio, datos) {
    assert.equal(lista.cabeza?.dato ?? null, cabeza);
    assert.equal(lista.cola?.dato ?? null, cola);
    assert.equal(lista.obtenerTamanio(), tamanio);
    assert.deepEqual(lista.aArreglo(), datos);

    if (lista.cola !== null) {
        assert.equal(lista.cola.siguiente, null);
    }

    console.log("Cabeza:", cabeza);
    console.log("Cola:", cola);
    console.log("Tamaño:", tamanio);
    console.log("Lista:", lista.aArreglo());
    console.log("Cola.siguiente es null:", lista.cola === null || lista.cola.siguiente === null);
}

// ============================================
// PRUEBA 1: ELIMINAR EN UNA LISTA VACÍA
// ============================================

console.log("\nPRUEBA 1: Eliminar en una lista vacía");

const lista1 = new ListaEnlazada();

const eliminado1 = lista1.eliminar(dato => dato === "A");

assert.equal(eliminado1, null);
comprobarEstado(lista1, null, null, 0, []);

console.log("Resultado: correcto");

// ============================================
// PRUEBA 2: ELIMINAR EL ÚNICO NODO
// ============================================

console.log("\nPRUEBA 2: Eliminar el único nodo");

const lista2 = new ListaEnlazada();
lista2.agregarAlFinal("A");

const eliminado2 = lista2.eliminar(dato => dato === "A");

assert.equal(eliminado2, "A");
comprobarEstado(lista2, null, null, 0, []);

console.log("Resultado: correcto");

// ============================================
// PRUEBA 3: ELIMINAR LA CABEZA
// ============================================

console.log("\nPRUEBA 3: Eliminar la cabeza");

const lista3 = new ListaEnlazada();
lista3.agregarAlFinal("A");
lista3.agregarAlFinal("B");
lista3.agregarAlFinal("C");

const eliminado3 = lista3.eliminar(dato => dato === "A");

assert.equal(eliminado3, "A");
comprobarEstado(lista3, "B", "C", 2, ["B", "C"]);

console.log("Resultado: correcto");

// ============================================
// PRUEBA 4: ELIMINAR LA COLA
// ============================================

console.log("\nPRUEBA 4: Eliminar la cola");

const lista4 = new ListaEnlazada();
lista4.agregarAlFinal("A");
lista4.agregarAlFinal("B");
lista4.agregarAlFinal("C");

const eliminado4 = lista4.eliminar(dato => dato === "C");

assert.equal(eliminado4, "C");
comprobarEstado(lista4, "A", "B", 2, ["A", "B"]);

console.log("Resultado: correcto");

// ============================================
// PRUEBA 5: ELIMINAR UN DATO INEXISTENTE
// ============================================

console.log("\nPRUEBA 5: Eliminar un dato que no existe");

const lista5 = new ListaEnlazada();
lista5.agregarAlFinal("A");
lista5.agregarAlFinal("B");

const eliminado5 = lista5.eliminar(dato => dato === "Z");

assert.equal(eliminado5, null);
comprobarEstado(lista5, "A", "B", 2, ["A", "B"]);

console.log("Resultado: correcto");

// ============================================
// PRUEBA 6: INSERTAR DESPUÉS DE LA COLA
// ============================================

console.log("\nPRUEBA 6: Insertar después de la cola");

const lista6 = new ListaEnlazada();
lista6.agregarAlFinal("A");
lista6.agregarAlFinal("B");

const insertado6 = lista6.insertarDespuesDe(
    dato => dato === "B",
    "C"
);

assert.equal(insertado6, true);
comprobarEstado(lista6, "A", "C", 3, ["A", "B", "C"]);

console.log("Resultado: correcto");

// ============================================
// PRUEBA ADICIONAL: BÚSQUEDA
// ============================================

console.log("\nPRUEBA ADICIONAL: Buscar un dato");

const encontrado = lista6.buscar(dato => dato === "B");
const noEncontrado = lista6.buscar(dato => dato === "Z");

assert.equal(encontrado, "B");
assert.equal(noEncontrado, null);

console.log("Dato encontrado:", encontrado);
console.log("Dato inexistente:", noEncontrado);

console.log("\nTODAS LAS PRUEBAS FINALIZARON CORRECTAMENTE");
