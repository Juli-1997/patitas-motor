# Patitas Motor v0.1

Primera versión del motor de gestión de historiales clínicos de la veterinaria Patitas.

## Descripción

Este proyecto implementa desde cero una estructura de datos de tipo lista enlazada utilizando JavaScript.

## Tecnologías

- Node.js
- JavaScript
- Git y GitHub

## Estructura

- `src/Nodo.js`: definición de la clase Nodo.
- `pruebas/nodos.js`: creación, enlace y recorrido de las atenciones clínicas.
- `bitacora.md`: documentación del MiniReto 1.

## Ejecución

Desde la terminal, ejecutar:

```bash
node pruebas/nodos.js
```

## Estado

MiniReto 1: Creación y recorrido manual de nodos.
# Patitas Motor v0.1

Motor de gestión de historiales clínicos para la veterinaria Patitas.

## Descripción

Proyecto desarrollado en JavaScript que implementa estructuras de datos propias para gestionar atenciones clínicas mediante listas enlazadas.

## Tecnologías

- JavaScript
- Node.js
- Git
- GitHub

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── Nodo.js
│   └── ListaEnlazada.js
├── pruebas/
│   ├── nodos.js
│   └── lista.js
├── bitacora.md
└── README.md
```

## MiniRetos

### MiniReto 1: Creación de nodos

Creación de nodos manuales y recorrido de atenciones clínicas.

### MiniReto 2: Lista enlazada

Implementación de una lista enlazada con cabeza, cola y tamaño.

Operaciones disponibles:

- Agregar al inicio.
- Agregar al final.
- Recorrer mediante callback.
- Convertir a arreglo.
- Verificar si está vacía.
- Obtener el tamaño.

## Ejecución de pruebas

Para probar los nodos:

```bash
node pruebas/nodos.js
```

Para probar la lista enlazada:

```bash
node pruebas/lista.js
```

## Estado

- MiniReto 1: completado.
- MiniReto 2: completado.

## MiniReto 3: Búsqueda, inserción y eliminación

Se agregaron operaciones para buscar datos, insertar nodos después de otro nodo y eliminar nodos de una lista enlazada.

**Métodos implementados:**
- `buscar(condicion)`
- `insertarDespuesDe(condicion, dato)`
- `eliminar(condicion)`

**Pruebas:**

```bash
node pruebas/operaciones.js
```

Se verificaron seis casos borde y una prueba adicional de búsqueda.

**Complejidad:** las tres operaciones tienen complejidad O(n), porque necesitan recorrer la lista para localizar el nodo correspondiente.