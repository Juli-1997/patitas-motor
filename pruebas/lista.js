const ListaEnlazada = require("../src/ListaEnlazada");

// Crear una lista
const lista = new ListaEnlazada();

console.log("LISTA INICIAL");
console.log("Está vacía:", lista.estaVacia());
console.log("Tamaño:", lista.obtenerTamanio());

// Caso 1: Agregar al final de una lista vacía
lista.agregarAlFinal("A");

console.log("\nCASO 1: Agregar A al final");
console.log(lista.aArreglo());
console.log("Cabeza:", lista.cabeza.dato);
console.log("Cola:", lista.cola.dato);
console.log("Tamaño:", lista.obtenerTamanio());

// Caso 2: Agregar al final con un nodo
lista.agregarAlFinal("B");

console.log("\nCASO 2: Agregar B al final");
console.log(lista.aArreglo());
console.log("Cabeza:", lista.cabeza.dato);
console.log("Cola:", lista.cola.dato);
console.log("Tamaño:", lista.obtenerTamanio());

// Caso 3: Agregar al final con varios nodos
lista.agregarAlFinal("C");

console.log("\nCASO 3: Agregar C al final");
console.log(lista.aArreglo());
console.log("Cabeza:", lista.cabeza.dato);
console.log("Cola:", lista.cola.dato);
console.log("Tamaño:", lista.obtenerTamanio());

// Caso 4: Agregar al inicio de una lista vacía
const listaVacia = new ListaEnlazada();

listaVacia.agregarAlInicio("A");

console.log("\nCASO 4: Agregar A al inicio");
console.log(listaVacia.aArreglo());
console.log("Cabeza:", listaVacia.cabeza.dato);
console.log("Cola:", listaVacia.cola.dato);
console.log("Tamaño:", listaVacia.obtenerTamanio());

// Caso 5: Agregar al inicio con un nodo
lista.agregarAlInicio("D");

console.log("\nCASO 5: Agregar D al inicio");
console.log(lista.aArreglo());
console.log("Cabeza:", lista.cabeza.dato);
console.log("Cola:", lista.cola.dato);
console.log("Tamaño:", lista.obtenerTamanio());

// Caso 6: Agregar al inicio con varios nodos
lista.agregarAlInicio("E");

console.log("\nCASO 6: Agregar E al inicio");
console.log(lista.aArreglo());
console.log("Cabeza:", lista.cabeza.dato);
console.log("Cola:", lista.cola.dato);
console.log("Tamaño:", lista.obtenerTamanio());

// Prueba del recorrido con callback
console.log("\nRECORRIDO CON CALLBACK:");

lista.recorrer((dato) => {
    console.log("Dato:", dato);
});
