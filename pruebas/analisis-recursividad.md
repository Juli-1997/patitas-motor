# Análisis de operaciones recursivas – Patitas

## 1. Resultados de las pruebas

Se probaron las operaciones recursivas con los historiales de Lola, Toby y Mía.

Los resultados de tamaño y costo total coincidieron con los obtenidos mediante los métodos iterativos.

También se comprobó que la búsqueda recursiva encuentra los mismos registros que la búsqueda iterativa.

La impresión inversa permitió mostrar las atenciones desde la más reciente hasta la más antigua, sin utilizar arreglos ni pilas creadas manualmente.

## 2. Prueba con 100.000 atenciones

Se creó una lista enlazada con 100.000 atenciones y se ejecutó el método `tamanioRecursivo()`.

La lista pudo almacenar los registros, pero al intentar recorrerlos recursivamente se produjo el error:

`RangeError: Maximum call stack size exceeded`

Esto sucede porque cada llamada recursiva ocupa espacio en la pila de llamadas (*call stack*). Al llegar al límite permitido por JavaScript, la ejecución genera un error.

La complejidad espacial de la recursividad es O(n), porque puede necesitar una llamada pendiente por cada nodo.

## 3. Tabla comparativa de complejidad

| Operación | Implementación | Tiempo | Espacio |
|---|---|---|---|
| Obtener tamaño | Iterativa (contador) | O(1) | O(1) |
| Obtener tamaño | Recursiva | O(n) | O(n) |
| Calcular costo total | Iterativa | O(n) | O(1) |
| Calcular costo total | Recursiva | O(n) | O(n) |
| Buscar atención | Iterativa | O(n) | O(1) |
| Buscar atención | Recursiva | O(n) | O(n) |
| Imprimir al revés | Recursiva | O(n) | O(n) |

## 4. Versión oficial seleccionada

- **Tamaño:** se conserva la versión iterativa que utiliza el contador, porque obtiene el resultado en O(1).
- **Costo total:** se recomienda la versión iterativa, porque tiene complejidad O(n) en tiempo y O(1) en espacio.
- **Búsqueda:** se recomienda la versión iterativa, porque evita consumir espacio adicional en la pila de llamadas.
- **Impresión inversa:** se conserva la versión recursiva para demostrar el recorrido inverso utilizando la pila de llamadas, aunque debe tenerse en cuenta su límite de tamaño.

## 5. Conclusión

La recursividad permite resolver operaciones sobre listas enlazadas de una manera clara y organizada. Sin embargo, no siempre es la mejor alternativa para listas grandes.

Aunque algunas operaciones recursivas tienen la misma complejidad temporal que sus equivalentes iterativas, utilizan más memoria debido a las llamadas pendientes en la pila.

Por esta razón, para el sistema Patitas se priorizan las implementaciones iterativas cuando se necesita trabajar con grandes cantidades de registros.