const RegistroClinico = require("./dominio/RegistroClinico");

// Crear el registro clínico
const registro = new RegistroClinico();

// ============================================
// CARGAR LOS DATOS DE LAS MASCOTAS
// ============================================

// Historial de Lola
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

// Historial de Toby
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

// Historial de Mía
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

// ============================================
// GENERAR REPORTES
// ============================================

function generarReporte() {
    console.log("====================================");
    console.log("       REPORTE CLÍNICO PATITAS");
    console.log("====================================");

    const mascotas = registro.obtenerMascotas();

    mascotas.forEach((mascota) => {
        const historial = registro.obtenerHistorial(mascota);
        let costoTotal = 0;

        console.log("\n------------------------------------");
        console.log("MASCOTA:", mascota);
        console.log("------------------------------------");

        // Recorrer el historial de la mascota
        historial.recorrer((atencion) => {
            console.log("Fecha:", atencion.fecha);
            console.log("Motivo:", atencion.motivo);
            console.log("Veterinario:", atencion.veterinario);
            console.log("Costo: $" + atencion.costo.toLocaleString("es-CO"));

            costoTotal += atencion.costo;
        });

        console.log("\nNúmero de atenciones:", historial.obtenerTamanio());
        console.log("Costo total: $" + costoTotal.toLocaleString("es-CO"));

        // Buscar la última vacunación recorriendo la lista
        
        const ultimaVacunacion = historial.buscar((atencion) =>
            atencion.motivo.toLowerCase().includes("vacunación")
        );

        if (ultimaVacunacion !== null) {
            console.log(
                "Última vacunación:",
                ultimaVacunacion.fecha,
                "-",
                ultimaVacunacion.motivo
            );
        } else {
            console.log("Última vacunación: sin registro");
        }
    });
}

generarReporte();
