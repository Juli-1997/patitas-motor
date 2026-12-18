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


function buscarServicio(categoria, nombre) {
    // Buscar primero en los servicios de la categoría actual
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    // Si no está, buscar en las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        const resultado = buscarServicio(subcategoria, nombre);

        // Si lo encuentra, detener la búsqueda
        if (resultado !== null) {
            return resultado;
        }
    }

    // Si termina de recorrer todo y no lo encuentra
    return null;
}


function rutaDeServicio(categoria, nombre) {
    // Buscar el servicio en la categoría actual
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }

    // Buscar recursivamente en las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        const ruta = rutaDeServicio(subcategoria, nombre);

        // Si encontró una ruta, agregar la categoría actual
        if (ruta !== null) {
            return [categoria.nombre, ...ruta];
        }
    }

    // Si no existe el servicio
    return null;
}


function sumarPrecios(categoria) {
    // Sumar los precios de los servicios actuales
    let total = 0;

    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    // Sumar los precios de las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }

    return total;
}

function precioPaquete(categoria) {
    // Obtener la suma de todos los servicios
    const total = sumarPrecios(categoria);

    // Aplicar el 10 % de descuento una sola vez
    return total * 0.90;
}


function serviciosEnRango(categoria, min, max) {
    // Aquí guardaremos los servicios encontrados
    let encontrados = [];

    // Revisar los servicios de la categoría actual
    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            encontrados.push(servicio);
        }
    }

    // Buscar también en las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        const resultado = serviciosEnRango(subcategoria, min, max);

        encontrados = encontrados.concat(resultado);
    }

    return encontrados;
}


const catalogo = require("./catalogo");

console.log("Servicios de Patitas:", contarServicios(catalogo));
console.log("Servicios de Cirugías:", contarServicios(catalogo.subcategorias[1]));

module.exports = {
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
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
console.log("\nPRUEBAS DE BUSCAR SERVICIO:");

console.log("Consulta general:", buscarServicio(catalogo, "Consulta general"));
console.log("Gata:", buscarServicio(catalogo, "Gata"));
console.log("Peluquería:", buscarServicio(catalogo, "Peluquería"));

console.log("\nPRUEBAS DE RUTA DE SERVICIO:");

console.log("Consulta general:", rutaDeServicio(catalogo, "Consulta general"));
console.log("Gata:", rutaDeServicio(catalogo, "Gata"));
console.log("Peluquería:", rutaDeServicio(catalogo, "Peluquería"));
console.log("\nPRUEBAS DE PRECIO DE PAQUETE:");

console.log(
    "Paquete de Cirugías:",
    precioPaquete(catalogo.subcategorias[1])
);

console.log(
    "Paquete de Consultas:",
    precioPaquete(catalogo.subcategorias[0])
);

console.log(
    "Paquete de Patitas:",
    precioPaquete(catalogo)
);

console.log("\nPRUEBAS DE SERVICIOS EN RANGO:");

console.log(
    serviciosEnRango(catalogo, 80000, 150000)
);

console.log("\n========== PRUEBAS FINALES ==========");

// 1. Buscar servicios
console.log("\nBUSCAR SERVICIOS:");
console.log("Primer nivel:", buscarServicio(catalogo, "Rabia"));
console.log("Nivel profundo:", buscarServicio(catalogo, "Gata"));
console.log("No existente:", buscarServicio(catalogo, "Peluquería"));

// 2. Rutas
console.log("\nRUTAS:");
console.log("Rabia:", rutaDeServicio(catalogo, "Rabia"));
console.log("Gata:", rutaDeServicio(catalogo, "Gata"));
console.log("Peluquería:", rutaDeServicio(catalogo, "Peluquería"));

// 3. Paquetes
console.log("\nPAQUETES:");
console.log("Cirugías:", precioPaquete(catalogo.subcategorias[1]));

// 4. Servicios en rango
console.log("\nSERVICIOS EN RANGO:");
console.log(serviciosEnRango(catalogo, 80000, 150000));

// 5. Categoría vacía
console.log("\nCATEGORÍA VACÍA:");

const categoriaVacia = {
    nombre: "Sin servicios",
    servicios: [],
    subcategorias: []
};

console.log("Buscar:", buscarServicio(categoriaVacia, "Gata"));
console.log("Ruta:", rutaDeServicio(categoriaVacia, "Gata"));
console.log("Paquete:", precioPaquete(categoriaVacia));
console.log("Rango:", serviciosEnRango(categoriaVacia, 10000, 200000));