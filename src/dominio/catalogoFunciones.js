const catalogo = require("./catalogo");

// Contar todos los servicios de una categoría y sus subcategorías
function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

// Mostrar el catálogo completo con su jerarquía
function listarCatalogo(categoria, nivel = 0) {
    const sangria = " ".repeat(nivel * 2);

    console.log(`${sangria}${categoria.nombre}`);

    for (const servicio of categoria.servicios) {
        console.log(
            `${sangria}  - ${servicio.nombre}: $${servicio.precio}`
        );
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

// Calcular la profundidad del catálogo
function profundidad(categoria) {
    if (categoria.subcategorias.length === 0) {
        return 1;
    }

    let mayorProfundidad = 0;

    for (const subcategoria of categoria.subcategorias) {
        const profundidadActual = profundidad(subcategoria);

        if (profundidadActual > mayorProfundidad) {
            mayorProfundidad = profundidadActual;
        }
    }

    return 1 + mayorProfundidad;
}

// Buscar un servicio por su nombre
function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const resultado = buscarServicio(subcategoria, nombre);

        if (resultado !== null) {
            return resultado;
        }
    }

    return null;
}

// Obtener la ruta jerárquica de un servicio
function rutaDeServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const ruta = rutaDeServicio(subcategoria, nombre);

        if (ruta !== null) {
            return [categoria.nombre, ...ruta];
        }
    }

    return null;
}

// Sumar los precios de todos los servicios
function sumarPrecios(categoria) {
    let total = 0;

    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }

    return total;
}

// Aplicar un descuento del 10 % al paquete
function precioPaquete(categoria) {
    return sumarPrecios(categoria) * 0.90;
}

// Buscar servicios dentro de un rango de precios
function serviciosEnRango(categoria, min, max) {
    let encontrados = [];

    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            encontrados.push(servicio);
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const resultado = serviciosEnRango(subcategoria, min, max);
        encontrados = encontrados.concat(resultado);
    }

    return encontrados;
}

// Exportar las funciones para utilizarlas en otros archivos
module.exports = {
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
};
