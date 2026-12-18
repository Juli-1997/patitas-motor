# Bitácora - Patitas Motor v0.1

## MiniReto 1: Creación de nodos enlazados

### 1. Descripción

Se creó la clase `Nodo` en el archivo `src/Nodo.js`, utilizando JavaScript. Cada nodo contiene dos propiedades:

- `dato`: almacena la información de una atención clínica.
- `siguiente`: guarda la referencia al siguiente nodo. Inicialmente tiene el valor `null`.

Se crearon tres atenciones clínicas para Lola, una gata de 4 años.

### 2. Diagrama de la lista enlazada

Las tres atenciones se conectaron manualmente en orden cronológico:

```text
cabeza
  |
  v
+-------------------------+
| Vacunación              |
| 02/02 - $85.000         |
| siguiente --------------|----+
+-------------------------+    |
                               v
                         +-------------------------+
                         | Control de peso         |
                         | 15/03 - $40.000         |
                         | siguiente --------------|----+
                         +-------------------------+    |
                                                        v
                                                  +-------------------------+
                                                  | Limpieza dental         |
                                                  | 20/05 - $150.000        |
                                                  | siguiente = null       |
                                                  +-------------------------+
```

### 3. Recorrido de la lista

Se utilizó un ciclo `while` para recorrer los nodos desde `cabeza` hasta encontrar `null`.

Durante el recorrido se imprimió la información de cada atención y posteriormente se calculó el costo total del historial.

**Resultado:** $275.000.

### 4. Prueba de pérdida de un enlace

Para comprobar el funcionamiento de la lista, se modificó temporalmente el enlace del primer nodo:

```javascript
atencion1.siguiente = null;
```

Al realizar esta modificación, el primer nodo deja de apuntar al segundo nodo. Por lo tanto, el recorrido comienza en vacunación y termina inmediatamente, porque encuentra `null`.

Las atenciones de control de peso y limpieza dental dejan de ser accesibles desde `cabeza`, aunque los objetos todavía existen en memoria.

Esto demuestra la importancia de mantener correctamente las referencias entre los nodos.

### 5. Conclusión

Se comprendió cómo funciona un nodo y cómo se pueden conectar varios objetos mediante referencias para construir una lista enlazada manualmente. También se comprobó que perder un enlace puede impedir el acceso a los elementos siguientes.

# MiniReto 2: Lista enlazada con cabeza y cola

## 1. Diagramas de inserción

Una lista enlazada utiliza tres propiedades principales:

- cabeza: referencia al primer nodo.
- cola: referencia al último nodo.
- tamanio: cantidad de nodos almacenados.

### A. Agregar al final

**Caso 1: Lista vacía**

Antes:

cabeza = null
cola = null
tamanio = 0

Después de agregar A:

cabeza ──> [A | null] <── cola
tamanio = 1

Ambas referencias apuntan al mismo nodo.

**Caso 2: Lista con un nodo**

Antes:

cabeza ──> [A | null] <── cola
tamanio = 1

Después de agregar B:

cabeza ──> [A | •] ──> [B | null] <── cola
tamanio = 2

Se modifica el siguiente de A y la cola pasa a apuntar a B.

**Caso 3: Lista con varios nodos**

Antes:

cabeza ──> [A] ──> [B] ──> [C | null] <── cola
tamanio = 3

Después de agregar D:

cabeza ──> [A] ──> [B] ──> [C] ──> [D | null] <── cola
tamanio = 4

Se conecta el antiguo último nodo con D y la cola se actualiza.

### B. Agregar al inicio

**Caso 4: Lista vacía**

Antes:

cabeza = null
cola = null
tamanio = 0

Después de agregar A:

cabeza ──> [A | null] <── cola
tamanio = 1

Ambas referencias apuntan al mismo nodo.

**Caso 5: Lista con un nodo**

Antes:

cabeza ──> [A | null] <── cola
tamanio = 1

Después de agregar B:

cabeza ──> [B | •] ──> [A | null] <── cola
tamanio = 2

B apunta al antiguo primer nodo y cabeza se actualiza.

**Caso 6: Lista con varios nodos**

Antes:

cabeza ──> [A] ──> [B] ──> [C | null] <── cola
tamanio = 3

Después de agregar D:

cabeza ──> [D] ──> [A] ──> [B] ──> [C | null] <── cola
tamanio = 4

D apunta al antiguo primer nodo y cabeza pasa a apuntar a D.
La cola permanece en C.

## 2. Conclusión de los diagramas

En las inserciones al inicio y al final se modifican directamente las referencias de los nodos y las propiedades cabeza y cola.

No es necesario recorrer la lista para insertar elementos, por lo tanto ambas operaciones pueden realizarse en tiempo constante O(1).

## 3. Implementación de la lista enlazada

Se creó la clase `ListaEnlazada` en el archivo `src/ListaEnlazada.js`.

La clase utiliza tres propiedades:

- `cabeza`: referencia al primer nodo.
- `cola`: referencia al último nodo.
- `tamanio`: cantidad de nodos almacenados.

Se implementaron los siguientes métodos:

- `agregarAlFinal(dato)`: agrega un nodo al final.
- `agregarAlInicio(dato)`: agrega un nodo al inicio.
- `recorrer(callback)`: visita cada nodo y ejecuta una función sobre su dato.
- `aArreglo()`: devuelve los datos de la lista en un arreglo.
- `estaVacia()`: comprueba si la lista está vacía.
- `obtenerTamanio()`: devuelve la cantidad de nodos.

## 4. Análisis de complejidad

| Método | Complejidad | Explicación |
|---|---|---|
| agregarAlFinal | O(1) | Utiliza directamente la referencia cola. |
| agregarAlInicio | O(1) | Modifica directamente la referencia cabeza. |
| recorrer | O(n) | Visita todos los nodos. |
| aArreglo | O(n) | Recorre la lista y copia los datos. |
| estaVacia | O(1) | Consulta el tamaño de la lista. |
| obtenerTamanio | O(1) | Devuelve el contador almacenado. |

## 5. Pruebas realizadas

Se creó el archivo `pruebas/lista.js` para comprobar las seis situaciones de inserción.

Los resultados obtenidos fueron:

| Caso | Operación | Orden obtenido | Cabeza | Cola | Tamaño |
|---|---|---|---|---|---|
| 1 | Final, lista vacía | A | A | A | 1 |
| 2 | Final, un nodo | A, B | A | B | 2 |
| 3 | Final, varios nodos | A, B, C | A | C | 3 |
| 4 | Inicio, lista vacía | A | A | A | 1 |
| 5 | Inicio, un nodo | D, A, B, C | D | C | 4 |
| 6 | Inicio, varios nodos | E, D, A, B, C | E | C | 5 |

También se comprobó el recorrido mediante una función callback.

## 6. Conclusión

Se implementó una lista enlazada desde cero utilizando referencias a cabeza y cola. Se comprobó que las inserciones al inicio y al final se realizan en tiempo constante O(1), sin recorrer los nodos.

Además, se verificó el orden de los datos, el tamaño y las referencias de la lista después de cada operación.

