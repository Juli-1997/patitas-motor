const Editor = require("../src/Editor");

const editor = new Editor();

// Tres atenciones de prueba
const atencionA = { id: "A", descripcion: "Vacunación" };
const atencionB = { id: "B", descripcion: "Consulta general" };
const atencionC = { id: "C", descripcion: "Desparasitación" };

// Mostrar el historial después de cada acción
function mostrarHistorial(paso) {
    console.log("\n" + paso);
    console.log("Historial:", editor.obtenerHistorial("Lola").map(a => a.id));
    console.log("Pila deshacer:", obtenerPila(editor.pilaDeshacer));
    console.log("Pila rehacer:", obtenerPila(editor.pilaRehacer));
}

// Mostrar el contenido de una pila desde el tope
function obtenerPila(pila) {
    const elementos = [];
    let actual = pila.tope;

    while (actual !== null) {
        const accion = actual.dato;
        elementos.push(accion.tipo + " " + accion.atencion.id);
        actual = actual.siguiente;
    }

    return elementos;
}

// 1. Agregar A
editor.agregar("Lola", atencionA);
mostrarHistorial("1. Agregar A");

// 2. Agregar B
editor.agregar("Lola", atencionB);
mostrarHistorial("2. Agregar B");

// 3. Eliminar A
editor.eliminar("Lola", atencion => atencion.id === "A");
mostrarHistorial("3. Eliminar A");

// 4. Deshacer eliminación
editor.deshacer();
mostrarHistorial("4. Deshacer eliminación");

// 5. Deshacer agregado B
editor.deshacer();
mostrarHistorial("5. Deshacer agregado B");

// 6. Rehacer agregado B
editor.rehacer();
mostrarHistorial("6. Rehacer agregado B");

// 7. Agregar C
editor.agregar("Lola", atencionC);
mostrarHistorial("7. Agregar C");

// 8. Intentar rehacer
const resultado = editor.rehacer();
console.log("\n8. Intentar rehacer:", resultado);
mostrarHistorial("Resultado final");
