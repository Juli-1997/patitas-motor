const Cola = require("../src/Cola.js");

// Crear la cola
const cola = new Cola();

// Crear cinco turnos
const turnos = [
    {
        mascota: "Lola",
        tutor: "Ana",
        horaLlegada: "08:00",
        motivo: "Vacunación anual"
    },
    {
        mascota: "Toby",
        tutor: "Carlos",
        horaLlegada: "08:05",
        motivo: "Consulta por cojera"
    },
    {
        mascota: "Mía",
        tutor: "Laura",
        horaLlegada: "08:10",
        motivo: "Control posquirúrgico"
    },
    {
        mascota: "Max",
        tutor: "Pedro",
        horaLlegada: "08:15",
        motivo: "Control general"
    },
    {
        mascota: "Luna",
        tutor: "Sofía",
        horaLlegada: "08:20",
        motivo: "Desparasitación"
    }
];

// ============================================
// ENCOLAR LOS CINCO TURNOS
// ============================================

console.log("REGISTRO DE TURNOS");

turnos.forEach((turno) => {
    cola.encolar(turno);
    console.log("Turno registrado:", turno.mascota);
});

console.log("\nTamaño de la cola:", cola.tamanio());
console.log("¿Está vacía?:", cola.estaVacia());

// ============================================
// VER QUIÉN SIGUE SIN RETIRARLO
// ============================================

console.log("\nSIGUIENTE TURNO");

console.log("Mascota al frente:", cola.verFrente().mascota);

console.log("Tamaño después de consultar:", cola.tamanio());

// ============================================
// DESENCOLAR LOS CINCO TURNOS
// ============================================

console.log("\nATENCIÓN DE TURNOS");

while (!cola.estaVacia()) {
    const turnoAtendido = cola.desencolar();

    console.log(
        "Atendiendo:",
        turnoAtendido.mascota,
        "- Tutor:",
        turnoAtendido.tutor
    );
}

console.log("\nTamaño final:", cola.tamanio());
console.log("¿Está vacía?:", cola.estaVacia());

console.log("Frente:", cola.frente);
console.log("Final:", cola.final);

// ============================================
// PRUEBA DE DESENCOLAR UNA COLA VACÍA
// ============================================

console.log("\nPRUEBA DE COLA VACÍA");

const resultado = cola.desencolar();

console.log("Resultado de desencolar:", resultado);
console.log("Frente:", cola.frente);
console.log("Final:", cola.final);
console.log("Tamaño:", cola.tamanio());
