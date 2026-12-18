const RegistroClinico = require("../src/dominio/RegistroClinico");

// Crear el registro clínico
const registro = new RegistroClinico();

// Cargar los datos de prueba
registro.registrarAtencion("Lola", {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

registro.registrarAtencion("Lola", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

registro.registrarAtencion("Lola", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

registro.registrarAtencion("Toby", {
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000
});

registro.registrarAtencion("Toby", {
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000
});

registro.registrarAtencion("Toby", {
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

registro.registrarAtencion("Mía", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000
});

registro.registrarAtencion("Mía", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0
});

// Comparar métodos iterativos y recursivos
console.log("==================================");
console.log(" COMPARACIÓN DE MÉTODOS RECURSIVOS");
console.log("==================================");

registro.obtenerMascotas().forEach((mascota) => {
    const historial = registro.obtenerHistorial(mascota);

    console.log("\nMASCOTA:", mascota);

    // Comparar tamaños
    console.log(
        "Tamaño iterativo:",
        historial.obtenerTamanio()
    );

    console.log(
        "Tamaño recursivo:",
        historial.tamanioRecursivo()
    );

    // Calcular costo iterativamente
    let costoIterativo = 0;

    historial.recorrer((atencion) => {
        costoIterativo += atencion.costo;
    });

    console.log("Costo iterativo:", costoIterativo);
    console.log("Costo recursivo:", historial.costoTotalRecursivo());

    // Buscar una vacunación
    const condicion = (atencion) =>
        atencion.motivo.toLowerCase().includes("vacunación");

    console.log("Búsqueda iterativa:", historial.buscar(condicion));
    console.log("Búsqueda recursiva:", historial.buscarRecursivo(condicion));

    // Imprimir historial del más reciente al más antiguo
    console.log("\nHistorial en orden inverso:");
    historial.imprimirAlReves();
});


// ============================================
// PRUEBA CON 100.000 ATENCIONES
// ============================================

console.log("\n==================================");
console.log(" PRUEBA DE 100.000 ATENCIONES");
console.log("==================================");

const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const historialGrande = new ListaEnlazada();

// Crear 100.000 atenciones
for (let i = 1; i <= 100000; i++) {
    historialGrande.agregarAlFinal({
        fecha: "01/01",
        motivo: "Consulta veterinaria " + i,
        veterinario: "Dra. Ríos",
        costo: 50000
    });
}

console.log("Atenciones creadas:", historialGrande.obtenerTamanio());

// Intentar contar los nodos recursivamente
try {
    const resultado = historialGrande.tamanioRecursivo();
    console.log("Tamaño recursivo:", resultado);
} catch (error) {
    console.log("Error al ejecutar la recursividad:");
    console.log(error.name + ": " + error.message);
}
