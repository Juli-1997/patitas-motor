function contarServicios(categoria) {
    // Contar los servicios de la categoría actual
    let total = categoria.servicios.length;

    // Recorrer las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        // Sumar los servicios de cada subcategoría
        total += contarServicios(subcategoria);
    }

    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    // Crear la sangría según el nivel
    const sangria = " ".repeat(nivel * 2);

    // Mostrar el nombre de la categoría
    console.log(`${sangria}${categoria.nombre}`);

    // Mostrar los servicios de la categoría
    for (const servicio of categoria.servicios) {
        console.log(
            `${sangria}  - ${servicio.nombre}: $${servicio.precio}`
        );
    }

    // Recorrer las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}


function profundidad(categoria) {
    // Caso base: no tiene subcategorías
    if (categoria.subcategorias.length === 0) {
        return 1;
    }

    // Buscar la mayor profundidad entre las subcategorías
    let mayorProfundidad = 0;

    for (const subcategoria of categoria.subcategorias) {
        const profundidadActual = profundidad(subcategoria);

        if (profundidadActual > mayorProfundidad) {
            mayorProfundidad = profundidadActual;
        }
    }

    // Sumar el nivel de la categoría actual
    return 1 + mayorProfundidad;
}



const catalogo = require("./catalogo");

console.log("Servicios de Patitas:", contarServicios(catalogo));
console.log("Servicios de Cirugías:", contarServicios(catalogo.subcategorias[1]));

module.exports = {
    contarServicios,
    listarCatalogo,
    profundidad
};

console.log("\nCATÁLOGO COMPLETO:");
listarCatalogo(catalogo);
console.log("\nPROFUNDIDAD DEL CATÁLOGO:");

console.log("Patitas:", profundidad(catalogo));
console.log("Consultas:", profundidad(catalogo.subcategorias[0]));
console.log("Especializada:", profundidad(catalogo.subcategorias[0].subcategorias[0]));
console.log("Cirugías:", profundidad(catalogo.subcategorias[1]));
console.log("\nPRUEBAS DESPUÉS DE AGREGAR OFTALMOLOGÍA:");

console.log("Servicios de Patitas:", contarServicios(catalogo));
console.log("Profundidad de Patitas:", profundidad(catalogo));

console.log("\nCATÁLOGO ACTUALIZADO:");
listarCatalogo(catalogo);