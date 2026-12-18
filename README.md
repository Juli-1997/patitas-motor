# Patitas Motor 🐾

Proyecto desarrollado para gestionar los historiales clínicos de mascotas mediante estructuras de datos en JavaScript.

## Objetivo

Organizar las atenciones veterinarias de diferentes mascotas, permitiendo registrar, buscar, insertar y eliminar atenciones, además de generar reportes de sus historiales clínicos.

## Estructuras implementadas

- **Nodo:** representa cada elemento de la lista enlazada.
- **ListaEnlazada:** permite agregar, buscar, insertar, eliminar y recorrer nodos.
- **RegistroClinico:** administra un historial enlazado independiente para cada mascota.
- **Objeto de historiales:** funciona como índice para consultar las listas de cada mascota.

## Organización del proyecto

```text
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   └── reporte.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   └── operaciones.js
├── bitacora.md
└── README.md
```

## Funcionalidades

- Crear nodos y enlazarlos manualmente.
- Agregar atenciones al inicio y al final.
- Recorrer la lista y convertirla en un arreglo.
- Buscar datos mediante funciones de condición.
- Insertar después de un nodo específico.
- Eliminar nodos sin perder las conexiones.
- Administrar historiales de varias mascotas.
- Generar reportes con cantidad de atenciones y costos totales.
- Consultar la última vacunación registrada.

## Cómo ejecutar el proyecto

Se necesita tener Node.js instalado.

Desde la terminal, ubicarse en la carpeta principal del proyecto y ejecutar:

### Pruebas de nodos

```bash
node pruebas/nodos.js
```

### Pruebas de la lista enlazada

```bash
node pruebas/lista.js
```

### Pruebas de búsqueda, inserción y eliminación

```bash
node pruebas/operaciones.js
```

### Generar reporte clínico

```bash
node src/reporte.js
```

## Datos del reporte

El sistema contiene los historiales de tres mascotas:

| Mascota | Atenciones | Costo total |
|---|---:|---:|
| Lola | 3 | $275.000 |
| Toby | 3 | $265.000 |
| Mía | 2 | $280.000 |

## Documentación

En `bitacora.md` se encuentran los diagramas, las pruebas realizadas y el análisis de complejidad de las estructuras.

## Versión

**v0.1** — Integración de historiales clínicos, operaciones de listas enlazadas y generación de reportes.

## Cola FIFO

Se implementó una cola enlazada utilizando la clase `Nodo` para gestionar los turnos de atención veterinaria.

### Funcionalidades

- `encolar(dato)`: agrega un turno al final de la cola.
- `desencolar()`: retira y devuelve el primer turno.
- `verFrente()`: consulta el primer turno sin retirarlo.
- `estaVacia()`: comprueba si la cola está vacía.
- `tamanio()`: devuelve la cantidad de turnos registrados.

### Archivos

- `src/Cola.js`: implementación de la cola enlazada.
- `pruebas/cola.js`: pruebas de funcionamiento con cinco turnos.
- `pruebas/comparacion.js`: comparación de rendimiento con 100.000 turnos.

### Ejecutar las pruebas

```bash
node pruebas/cola.js
node pruebas/comparacion.js
```

## MiniReto 6: Sistema de recepción con prioridad

Se implementó un sistema de recepción veterinaria que utiliza dos colas FIFO:

- Cola de urgencias.
- Cola de consultas generales.

Las urgencias tienen prioridad, pero se respeta el orden de llegada dentro de cada categoría.

### Archivos

- `src/Recepcion.js`: administra las dos colas y la prioridad.
- `src/simulacion.js`: simula las llegadas y atenciones, calcula los tiempos de espera y los promedios.

### Ejecutar la simulación

```bash
node src/simulacion.js
```

### MiniReto 7: Pilas y deshacer/rehacer

Se implementó una estructura de datos tipo pila utilizando nodos enlazados, con operaciones de apilar, desapilar, consultar el tope, verificar si está vacía y obtener su tamaño.

También se desarrolló un editor de historiales clínicos que permite agregar y eliminar atenciones, deshacer acciones y rehacerlas mediante dos pilas.

**Archivos principales:**
- `src/Pila.js`
- `src/Editor.js`
- `pruebas/pila.js`
- `pruebas/editor.js`

**Pruebas:** Se verificó la secuencia de agregar A, agregar B, eliminar A, deshacer dos veces, rehacer, agregar C e intentar rehacer nuevamente.

## Versión v0.2 - Integración del motor Patitas

### Funcionalidades

El motor Patitas integra las siguientes estructuras de datos:

- **Colas (FIFO):** organizan la recepción de mascotas y priorizan las urgencias.
- **Pilas (LIFO):** permiten deshacer y rehacer acciones del historial clínico.
- **Listas enlazadas:** almacenan las atenciones de cada mascota.
- **Registro clínico:** administra los historiales individuales.
- **Editor:** permite corregir registros equivocados.
- **Recepción:** administra los turnos de urgencias y consultas generales.

### Simulación completa

La simulación representa una mañana de atención veterinaria con siete mascotas.

Incluye:
- Registro de llegadas.
- Atención prioritaria de urgencias.
- Cálculo de tiempos de espera.
- Registro automático de las atenciones terminadas.
- Corrección de un registro equivocado mediante deshacer.
- Consulta de los historiales clínicos.
- Validación cuando la sala está vacía.

### Cómo ejecutar

Desde la carpeta principal del proyecto, ejecuta:

```bash
node src/simulacion.js
```

Para probar las estructuras individualmente:

```bash
node pruebas/cola.js
node pruebas/pila.js
node pruebas/editor.js
node pruebas/lista.js
```

### Resultado esperado

La simulación atiende siete mascotas, calcula los promedios de espera y muestra los historiales clínicos actualizados.

**Versión:** v0.2
