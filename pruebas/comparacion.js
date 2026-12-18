const Cola = require("../src/Cola.js");

const total = 100000;

// Crear 100.000 turnos de prueba
const turnos = [];

for (let i = 1; i <= total; i++) {
    turnos.push({
        mascota: `Mascota ${i}`,
        tutor: `Tutor ${i}`,
        horaLlegada: "08:00",
        motivo: "Consulta general"
    });
}

// ========================================
// PRUEBA CON COLA ENLAZADA
// ========================================

const cola = new Cola();

console.log("COMPARACIÓN DE RENDIMIENTO");
console.log("Cantidad de turnos:", total);

console.log("\n--- COLA ENLAZADA ---");

console.time("Cola - encolar");
for (const turno of turnos) {
    cola.encolar(turno);
}
console.timeEnd("Cola - encolar");

console.time("Cola - desencolar");
while (!cola.estaVacia()) {
    cola.desencolar();
}
console.timeEnd("Cola - desencolar");

// ========================================
// PRUEBA CON ARREGLO
// ========================================

const arreglo = [];

console.log("\n--- ARREGLO DE JAVASCRIPT ---");

console.time("Arreglo - push");
for (const turno of turnos) {
    arreglo.push(turno);
}
console.timeEnd("Arreglo - push");

console.time("Arreglo - shift");
while (arreglo.length > 0) {
    arreglo.shift();
}
console.timeEnd("Arreglo - shift");
