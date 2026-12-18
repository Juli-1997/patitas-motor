const Nodo = require("../src/Nodo");

// Atenciones clínicas de Lola
const atencion1 = new Nodo({
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
});

const atencion2 = new Nodo({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

const atencion3 = new Nodo({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

// Enlazar los nodos manualmente
atencion1.siguiente = atencion2;
atencion2.siguiente = atencion3;

// Guardar la referencia al primer nodo
const cabeza = atencion1;

// Recorrer e imprimir las atenciones
let actual = cabeza;

while (actual !== null) {
    console.log(actual.dato);

    actual = actual.siguiente;
}

// Calcular el costo total del historial
let total = 0;

actual = cabeza;

while (actual !== null) {
    total = total + actual.dato.costo;

    actual = actual.siguiente;
}

console.log("Costo total del historial: $" + total.toLocaleString("es-CO"));

