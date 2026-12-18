const Recepcion = require("./Recepcion");
// Duración de cada consulta
const DURACION = 20;

// Convertir una hora (HH:MM) a minutos
function convertirAMinutos(hora) {
    const [horas, minutos] = hora.split(":").map(Number);
    return horas * 60 + minutos;
}

// Convertir minutos a formato HH:MM
function formatoHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const resto = minutos % 60;

    return `${String(horas).padStart(2, "0")}:${String(resto).padStart(2, "0")}`;
}

// Turnos de la mañana
const turnos = [
    {
        mascota: "Toby",
        horaLlegada: "08:00",
        tipo: "General",
        motivo: "Control de vacunas"
    },
    {
        mascota: "Max",
        horaLlegada: "08:05",
        tipo: "General",
        motivo: "Revisión de piel"
    },
    {
        mascota: "Luna",
        horaLlegada: "08:10",
        tipo: "Urgencia",
        motivo: "Intoxicación"
    },
    {
        mascota: "Simón",
        horaLlegada: "08:20",
        tipo: "General",
        motivo: "Corte de uñas"
    },
    {
        mascota: "Kira",
        horaLlegada: "08:25",
        tipo: "Urgencia",
        motivo: "Herida en pata"
    },
    {
        mascota: "Nala",
        horaLlegada: "08:40",
        tipo: "General",
        motivo: "Desparasitación"
    },
    {
        mascota: "Rocky",
        horaLlegada: "09:00",
        tipo: "Urgencia",
        motivo: "Dificultad para respirar"
    }
];

// Preparar los tiempos de llegada
turnos.forEach((turno) => {
    turno.minutoLlegada = convertirAMinutos(turno.horaLlegada);
});

// Crear recepción
const recepcion = new Recepcion();

// Variables de la simulación
let tiempoActual = convertirAMinutos("08:00");
let indiceLlegada = 0;
let turnoActual = null;
let finAtencion = null;

const resultados = [];

// Acumuladores para calcular promedios
let esperaUrgencias = 0;
let cantidadUrgencias = 0;

let esperaGenerales = 0;
let cantidadGenerales = 0;

// Simulación de la mañana
while (
    indiceLlegada < turnos.length ||
    turnoActual !== null ||
    !recepcion.urgencias.estaVacia() ||
    !recepcion.generales.estaVacia()
) {

    // Si hay una mascota siendo atendida
    if (turnoActual !== null) {
        const proximaLlegada = indiceLlegada < turnos.length
            ? turnos[indiceLlegada].minutoLlegada
            : Infinity;

        // Si llega otra mascota antes de terminar la consulta
        if (proximaLlegada < finAtencion) {
            tiempoActual = proximaLlegada;
        } else {
            // La consulta terminó
            tiempoActual = finAtencion;
            turnoActual = null;
        }
    }

    // Registrar todas las mascotas que ya llegaron
    while (
        indiceLlegada < turnos.length &&
        turnos[indiceLlegada].minutoLlegada <= tiempoActual
    ) {
        recepcion.registrarLlegada(turnos[indiceLlegada]);

        indiceLlegada++;
    }

    // Si el consultorio está libre, llamar al siguiente
    if (turnoActual === null) {
        const siguiente = recepcion.llamarSiguiente();

        if (siguiente !== null) {
            turnoActual = siguiente;

            const espera = tiempoActual - siguiente.minutoLlegada;

            finAtencion = tiempoActual + DURACION;

            resultados.push({
                mascota: siguiente.mascota,
                tipo: siguiente.tipo,
                llegada: siguiente.horaLlegada,
                atencion: formatoHora(tiempoActual),
                espera: espera
            });

            // Acumular los tiempos según el tipo
            if (siguiente.tipo === "Urgencia") {
                esperaUrgencias += espera;
                cantidadUrgencias++;
            } else {
                esperaGenerales += espera;
                cantidadGenerales++;
            }
        } else if (indiceLlegada < turnos.length) {
            // Si no hay turnos esperando, avanzar hasta la próxima llegada
            tiempoActual = turnos[indiceLlegada].minutoLlegada;
        }
    }
}

// Mostrar reporte
console.log("==================================");
console.log("REPORTE DE ATENCIÓN VETERINARIA");
console.log("==================================");

resultados.forEach((resultado, indice) => {
    console.log(`\nTurno ${indice + 1}`);
    console.log("Mascota:", resultado.mascota);
    console.log("Tipo:", resultado.tipo);
    console.log("Hora de llegada:", resultado.llegada);
    console.log("Hora de atención:", resultado.atencion);
    console.log("Tiempo de espera:", resultado.espera, "minutos");
});

console.log("\n==================================");
console.log("PROMEDIOS DE ESPERA");
console.log("==================================");

console.log(
    "Urgencias:",
    (esperaUrgencias / cantidadUrgencias).toFixed(2),
    "minutos"
);

console.log(
    "Generales:",
    (esperaGenerales / cantidadGenerales).toFixed(2),
    "minutos"
);
