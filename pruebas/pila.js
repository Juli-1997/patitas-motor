const Pila = require("../src/Pila");

const pila = new Pila();

console.log("¿Está vacía?:", pila.estaVacia());

// Agregar elementos
pila.apilar("Acción A");
pila.apilar("Acción B");
pila.apilar("Acción C");

console.log("\nTamaño:", pila.tamanio());
console.log("Elemento en el tope:", pila.verTope());

// Retirar elementos
console.log("\nDesapilar:", pila.desapilar());
console.log("Nuevo tope:", pila.verTope());
console.log("Tamaño:", pila.tamanio());

console.log("\nDesapilar:", pila.desapilar());
console.log("Desapilar:", pila.desapilar());

// Comprobar pila vacía
console.log("\n¿Está vacía?:", pila.estaVacia());
console.log("Desapilar pila vacía:", pila.desapilar());
