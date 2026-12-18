const catalogo = require("./src/dominio/catalogo");
const {
    listarCatalogo,
    contarServicios,
    buscarServicio,
    rutaDeServicio,
    precioPaquete
} = require("./src/dominio/catalogoFunciones");

console.log("\n====================================");
console.log("       PATITAS - DEMOSTRACIÓN");
console.log("====================================");

// 1. CATÁLOGO DE SERVICIOS
console.log("\n1. CATÁLOGO DE SERVICIOS");
console.log("-------------------------");

listarCatalogo(catalogo);

console.log(`Total de servicios: ${contarServicios(catalogo)}`);

// 2. SIMULACIÓN DE LA MAÑANA
console.log("\n2. SIMULACIÓN DE LA MAÑANA");
console.log("---------------------------");

require("./src/simulacion");

// 3. CORRECCIÓN CON DESHACER Y REHACER
console.log("\n3. CORRECCIÓN CON DESHACER Y REHACER");
console.log("-------------------------------------");

const Editor = require("./src/dominio/Editor");
const editor = new Editor();

const atencion = {
    tipo: "Urgencia",
    motivo: "Herida en pata",
    horaLlegada: "08:25",
    horaAtencion: "08:40"
};

// Registrar por error a nombre de Toby
editor.agregar("Toby", atencion);
console.log("Registro inicial en Toby:", editor.obtenerHistorial("Toby").length);

// Deshacer el registro incorrecto
editor.deshacer();
console.log("Después de deshacer:");
console.log("Atenciones de Toby:", editor.obtenerHistorial("Toby").length);

// Registrar correctamente a Kira
editor.agregar("Kira", atencion);
console.log("Atenciones de Kira:", editor.obtenerHistorial("Kira").length);

// Deshacer y rehacer para demostrar ambas operaciones
editor.deshacer();
console.log("Después de deshacer:", editor.obtenerHistorial("Kira").length);

editor.rehacer();
console.log("Después de rehacer:", editor.obtenerHistorial("Kira").length);

// 4. HISTORIALES CLÍNICOS FINALES
console.log("\n4. HISTORIALES CLÍNICOS FINALES");
console.log("--------------------------------");

const mascotas = ["Toby", "Kira"];

mascotas.forEach(mascota => {
    console.log(`\nMascota: ${mascota}`);

    const historial = editor.obtenerHistorial(mascota);

    if (historial.length === 0) {
        console.log("No tiene atenciones registradas.");
    } else {
        historial.forEach((atencion, indice) => {
            console.log(`Atención ${indice + 1}:`);
            console.log(`Tipo: ${atencion.tipo}`);
            console.log(`Motivo: ${atencion.motivo}`);
            console.log(`Hora: ${atencion.horaAtencion}`);
        });
    }
});

// 5. BÚSQUEDA DE SERVICIOS Y PRECIO DE PAQUETE
console.log("\n5. BÚSQUEDA DE SERVICIOS Y PRECIO DE PAQUETE");
console.log("---------------------------------------------");

// Buscar un servicio
const servicio = buscarServicio(catalogo, "Gata");

console.log("\nServicio encontrado:");
console.log(servicio);

// Mostrar la ruta del servicio
const ruta = rutaDeServicio(catalogo, "Gata");

console.log("\nRuta del servicio:");
console.log(ruta.join(" -> "));

// Calcular el precio del paquete de cirugías
const cirugias = catalogo.subcategorias.find(
    categoria => categoria.nombre === "Cirugías"
);

const precio = precioPaquete(cirugias);

console.log("\nPrecio del paquete de cirugías:");
console.log(`Precio con descuento: $${precio}`);