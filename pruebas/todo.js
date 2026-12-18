const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");

let exitos = 0;
let fallos = 0;

// Función para ejecutar cada prueba
function probar(nombre, condicion) {
    if (condicion) {
        console.log(`OK: ${nombre}`);
        exitos++;
    } else {
        console.log(`FALLA: ${nombre}`);
        fallos++;
    }
}

console.log("\n================================");
console.log("   PRUEBAS GENERALES - PATITAS");
console.log("================================");

// =================================
// 1. PRUEBAS DE NODO
// =================================

console.log("\n1. NODO");

const nodo1 = new Nodo("Toby");
const nodo2 = new Nodo("Kira");

probar("Crear un nodo con su dato", nodo1.dato === "Toby");
probar("El siguiente inicia en null", nodo1.siguiente === null);

nodo1.siguiente = nodo2;

probar("Enlazar un nodo con otro", nodo1.siguiente === nodo2);

// =================================
// 2. PRUEBAS DE LISTA ENLAZADA
// =================================

console.log("\n2. LISTA ENLAZADA");

const lista = new ListaEnlazada();

probar("Crear una lista vacía", lista.estaVacia());
probar("Buscar en una lista vacía", lista.buscar(() => true) === null);
probar("Eliminar de una lista vacía", lista.eliminar(() => true) === null);

lista.agregarAlFinal({ nombre: "Toby", costo: 50000 });
lista.agregarAlFinal({ nombre: "Luna", costo: 70000 });

probar("Agregar elementos al final", lista.obtenerTamanio() === 2);
probar("Convertir lista en arreglo", lista.aArreglo().length === 2);

lista.agregarAlInicio({ nombre: "Kira", costo: 30000 });

probar("Agregar elemento al inicio", lista.cabeza.dato.nombre === "Kira");
probar("Contar nodos recursivamente", lista.tamanioRecursivo() === 3);

probar("Sumar costos recursivamente", lista.costoTotalRecursivo() === 150000);

probar(
    "Buscar un elemento",
    lista.buscar(dato => dato.nombre === "Luna").nombre === "Luna"
);

probar(
    "Buscar recursivamente",
    lista.buscarRecursivo(dato => dato.nombre === "Toby").nombre === "Toby"
);

probar(
    "Insertar después de un nodo",
    lista.insertarDespuesDe(
        dato => dato.nombre === "Kira",
        { nombre: "Max", costo: 20000 }
    )
);

probar("Insertar en una posición", lista.insertarEnPosicion(0, {
    nombre: "Rocky",
    costo: 10000
}));

probar(
    "Rechazar una posición inválida",
    lista.insertarEnPosicion(99, { nombre: "Error", costo: 0 }) === false
);

probar(
    "Eliminar un nodo intermedio",
    lista.eliminar(dato => dato.nombre === "Max").nombre === "Max"
);

probar(
    "Rechazar eliminación de un dato inexistente",
    lista.eliminar(dato => dato.nombre === "No existe") === null
);

const listaUnNodo = new ListaEnlazada();
listaUnNodo.agregarAlFinal("Único");

probar(
    "Eliminar el único nodo",
    listaUnNodo.eliminar(dato => dato === "Único") === "Único" &&
    listaUnNodo.estaVacia()
);

probar(
    "Lista vacía después de eliminar el único nodo",
    listaUnNodo.cabeza === null && listaUnNodo.cola === null
);

// =================================
// 3. PRUEBAS DE COLA
// =================================

console.log("\n3. COLA");

const cola = new Cola();

probar("Crear una cola vacía", cola.estaVacia());
probar("Desencolar una cola vacía", cola.desencolar() === null);
probar("Consultar frente de cola vacía", cola.verFrente() === null);

cola.encolar("Toby");
cola.encolar("Luna");

probar("Encolar elementos", cola.tamanio() === 2);
probar("Consultar el frente", cola.verFrente() === "Toby");
probar("Desencolar en orden FIFO", cola.desencolar() === "Toby");
probar("Conservar el siguiente elemento", cola.verFrente() === "Luna");

cola.desencolar();

probar(
    "La cola queda vacía al retirar el último elemento",
    cola.estaVacia() && cola.tamanio() === 0
);

// =================================
// 4. PRUEBAS DE PILA
// =================================

console.log("\n4. PILA");

const pila = new Pila();

probar("Crear una pila vacía", pila.estaVacia());
probar("Desapilar una pila vacía", pila.desapilar() === null);
probar("Consultar tope de pila vacía", pila.verTope() === null);

pila.apilar("Primero");
pila.apilar("Segundo");

probar("Apilar elementos", pila.tamanio() === 2);
probar("Consultar el tope", pila.verTope() === "Segundo");
probar("Desapilar en orden LIFO", pila.desapilar() === "Segundo");
probar("Conservar el siguiente elemento", pila.verTope() === "Primero");

pila.desapilar();

probar(
    "La pila queda vacía al retirar el último elemento",
    pila.estaVacia() && pila.tamanio() === 0
);

// =================================
// RESULTADO FINAL
// =================================

console.log("\n================================");
console.log("       RESULTADO FINAL");
console.log("================================");

console.log(`Pruebas exitosas: ${exitos}`);
console.log(`Pruebas fallidas: ${fallos}`);

if (fallos === 0) {
    console.log("\n¡TODAS LAS PRUEBAS PASARON!");
} else {
    console.log("\nHAY PRUEBAS QUE NECESITAN CORRECCIÓN.");
    process.exitCode = 1;
}
