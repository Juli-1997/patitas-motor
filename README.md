# Patitas Motor 🐾

**Versión 1.0**

Motor de gestión veterinaria desarrollado en JavaScript con Node.js. Permite organizar los historiales clínicos de las mascotas, administrar turnos de atención, priorizar urgencias, corregir registros y consultar los servicios del catálogo.

## 1. Objetivo del proyecto

Desarrollar un sistema que utilice estructuras de datos para resolver las necesidades de una veterinaria:

- Registrar y consultar atenciones clínicas.
- Administrar historiales independientes por mascota.
- Organizar los turnos de recepción.
- Dar prioridad a las urgencias.
- Corregir registros mediante operaciones de deshacer y rehacer.
- Consultar servicios, categorías, rutas y precios.

## 2. Funcionalidades principales

### Historiales clínicos
- Crear historiales independientes para cada mascota.
- Agregar atenciones al inicio y al final.
- Buscar, insertar y eliminar atenciones.
- Consultar historiales y generar reportes.
- Calcular costos y consultar vacunaciones.

### Recepción veterinaria
- Administrar turnos mediante colas FIFO.
- Separar urgencias y consultas generales.
- Dar prioridad a las urgencias.
- Simular una jornada de atención y calcular tiempos de espera.

### Corrección de registros
- Registrar y eliminar atenciones.
- Deshacer acciones mediante una pila.
- Rehacer acciones mediante otra pila.

### Catálogo de servicios
- Organizar servicios mediante categorías y subcategorías.
- Contar y buscar servicios.
- Consultar la ruta de un servicio.
- Calcular precios de paquetes con descuento.

### Operaciones recursivas
- Contar nodos.
- Calcular costos totales.
- Buscar elementos.
- Imprimir la lista en orden inverso.

## 3. Estructuras de datos utilizadas

| Estructura | Uso en el proyecto |
|---|---|
| Nodo | Representa cada elemento y su conexión con el siguiente. |
| Lista enlazada | Almacena las atenciones de cada mascota. |
| Cola FIFO | Organiza los turnos de recepción. |
| Pila LIFO | Permite deshacer y rehacer operaciones. |
| Objeto de historiales | Permite acceder al historial de cada mascota. |
| Objetos anidados | Organizan las categorías y servicios del catálogo. |

## 4. Organización del proyecto

```text
patitas-motor/
├── demo.js
├── README.md
├── bitacora.md
│
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   │
│   ├── dominio/
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   ├── catalogo.js
│   │   └── catalogoFunciones.js
│   │
│   ├── reporte.js
│   └── simulacion.js
│
└── pruebas/
    ├── todo.js
    ├── nodos.js
    ├── lista.js
    ├── operaciones.js
    ├── cola.js
    ├── comparacion.js
    ├── pila.js
    ├── editor.js
    ├── recursividad.js
    └── analisis-recursividad.md
```

## 5. Cómo ejecutar el proyecto

Se necesita tener [Node.js](https://nodejs.org/) instalado.

Abrir una terminal en la carpeta principal del proyecto.

### Ejecutar la demostración completa

```bash
node demo.js
```

La demostración contiene cinco secciones:

1. Catálogo de servicios y cantidad total.
2. Simulación de la mañana con atención prioritaria de urgencias.
3. Corrección de registros mediante deshacer y rehacer.
4. Consulta de historiales clínicos finales.
5. Búsqueda de servicios, ruta y precio de paquete.

### Ejecutar las pruebas generales

```bash
node pruebas/todo.js
```

El archivo ejecuta pruebas de las estructuras de datos y muestra `OK` o `FALLA` para cada caso.

### Ejecutar pruebas individuales

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/operaciones.js
node pruebas/cola.js
node pruebas/comparacion.js
node pruebas/pila.js
node pruebas/editor.js
node pruebas/recursividad.js
```

### Ejecutar módulos individuales

```bash
node src/simulacion.js
node src/reporte.js
```

## 6. Análisis de complejidad

La siguiente tabla presenta la complejidad temporal de las principales operaciones del proyecto.

| Estructura | Operación | Complejidad |
|---|---|---|
| Nodo | Crear nodo | O(1) |
| Lista enlazada | Agregar al inicio | O(1) |
| Lista enlazada | Agregar al final | O(1) |
| Lista enlazada | Recorrer | O(n) |
| Lista enlazada | Convertir a arreglo | O(n) |
| Lista enlazada | Buscar | O(n) |
| Lista enlazada | Insertar después de un nodo | O(n) |
| Lista enlazada | Insertar en una posición | O(n) |
| Lista enlazada | Eliminar por condición | O(n) |
| Lista enlazada | Contar nodos recursivamente | O(n) |
| Lista enlazada | Sumar costos recursivamente | O(n) |
| Lista enlazada | Buscar recursivamente | O(n) |
| Lista enlazada | Imprimir al revés | O(n) |
| Cola | Encolar | O(1) |
| Cola | Desencolar | O(1) |
| Cola | Consultar el frente | O(1) |
| Pila | Apilar | O(1) |
| Pila | Desapilar | O(1) |
| Pila | Consultar el tope | O(1) |
| Registro clínico | Consultar historial por mascota | O(1) promedio |
| Registro clínico | Registrar atención | O(1) |
| Editor | Agregar atención | O(1) |
| Editor | Eliminar atención por condición | O(n) |
| Catálogo | Contar servicios | O(n) |
| Catálogo | Buscar servicio | O(n) |
| Catálogo | Obtener ruta | O(n) |
| Catálogo | Calcular precio de paquete | O(n) |

**Convenciones:** `n` representa la cantidad de elementos examinados. Las operaciones recursivas de la lista utilizan además espacio de pila de llamadas proporcional a la cantidad de nodos.

## 7. Criterios de selección de estructuras

- **Lista enlazada:** permite almacenar historiales dinámicos y realizar inserciones y eliminaciones sin desplazar los demás elementos.
- **Cola:** respeta el orden de llegada de las mascotas y facilita la prioridad entre urgencias y consultas generales.
- **Pila:** permite recuperar el estado anterior de los historiales mediante deshacer y rehacer.
- **Objeto de historiales:** permite localizar rápidamente el historial asociado a una mascota.
- **Objetos anidados:** representan la jerarquía de categorías, subcategorías y servicios del catálogo.

## 8. Bitácora de desarrollo

El archivo `bitacora.md` contiene el registro de los 12 MiniRetos, las implementaciones realizadas, las pruebas, los análisis de complejidad y las decisiones tomadas durante el desarrollo.

## 9. Versión final

**Patitas Motor v1.0**

Versión integrada que reúne las estructuras de datos, las funcionalidades del dominio veterinario, el catálogo de servicios, la simulación de atención y las pruebas generales del proyecto.
