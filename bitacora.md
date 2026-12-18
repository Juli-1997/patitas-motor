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

# MiniReto 3:  Búsqueda, inserción y eliminación

## 7. Eliminación de nodos en una lista enlazada

Antes de implementar la eliminación, se representan los tres casos posibles:

### Caso 1: Eliminar la cabeza

**Antes:**

```text
cabeza
  |
  v
 [A] -> [B] -> [C] -> null
                  ^
                  |
                 cola
```

**Después de eliminar A:**

```text
cabeza
  |
  v
 [B] -> [C] -> null
          ^
          |
         cola
```

La cabeza ahora apunta al nodo B y el tamaño disminuye en uno.

### Caso 2: Eliminar un nodo intermedio

**Antes:**

```text
cabeza
  |
  v
 [A] -> [B] -> [C] -> null
                  ^
                  |
                 cola
```

**Después de eliminar B:**

```text
cabeza
  |
  v
 [A] ------> [C] -> null
               ^
               |
              cola
```

El nodo A apunta directamente al nodo C, evitando que la lista quede cortada.

### Caso 3: Eliminar la cola

**Antes:**

```text
cabeza
  |
  v
 [A] -> [B] -> [C] -> null
                  ^
                  |
                 cola
```

**Después de eliminar C:**

```text
cabeza
  |
  v
 [A] -> [B] -> null
          ^
          |
         cola
```

La cola se actualiza para apuntar al nodo B, y su referencia `siguiente` queda en `null`.

## 8. Implementación de búsqueda, inserción y eliminación

Se implementaron tres operaciones nuevas en la clase `ListaEnlazada`:

- **buscar(condicion):** recorre la lista y devuelve el primer dato que cumple la condición. Si no existe, devuelve `null`.
- **insertarDespuesDe(condicion, dato):** inserta un nuevo nodo después del primer nodo que cumple la condición. Si se inserta después de la cola, actualiza la referencia de la cola.
- **eliminar(condicion):** utiliza dos referencias, `anterior` y `actual`, para encontrar y eliminar el primer nodo que cumple la condición, manteniendo las conexiones de la lista.

## 9. Análisis de complejidad

| Operación | Complejidad | Explicación |
|---|---|---|
| buscar | O(n) | Puede recorrer todos los nodos hasta encontrar el dato. |
| insertarDespuesDe | O(n) | Debe buscar el nodo después del cual se insertará el nuevo. |
| eliminar | O(n) | Debe recorrer la lista para encontrar el nodo y su anterior. |

### ¿Por qué eliminar la cola requiere recorrer la lista?

En una lista simplemente enlazada cada nodo solamente conoce al siguiente. La cola no tiene una referencia al nodo anterior.

Por eso, para eliminar la cola debemos recorrer la lista desde la cabeza hasta encontrar el nodo que está justo antes de ella. Después, ese nodo se convierte en la nueva cola y su referencia `siguiente` debe quedar en `null`.

## 10. Pruebas realizadas

Se ejecutaron seis pruebas para verificar los casos solicitados:

1. Eliminar en una lista vacía: devuelve `null` y mantiene cabeza y cola en `null`.
2. Eliminar el único nodo: la lista queda vacía y su tamaño es cero.
3. Eliminar la cabeza: la cabeza pasa al siguiente nodo.
4. Eliminar la cola: la cola pasa al nodo anterior y su `siguiente` queda en `null`.
5. Eliminar un dato inexistente: devuelve `null` y no modifica la lista.
6. Insertar después de la cola: el nuevo nodo se convierte en la cola.

También se probó la búsqueda de un dato existente y uno inexistente.

En todas las pruebas se verificaron las referencias de cabeza y cola, el tamaño y el contenido de la lista.

## 11. Conclusión

Las operaciones implementadas permiten buscar, insertar y eliminar nodos sin perder las conexiones de la lista enlazada. Se verificaron los casos borde y se comprobó que el tamaño y las referencias se actualizan correctamente.

## MiniReto 4: 
## 12. Comparación entre lista enlazada y arreglo

Se comparan las operaciones de una lista simplemente enlazada y un arreglo:

| Operación | Lista enlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1), porque se utiliza la referencia cola. | O(1) amortizado, si hay espacio disponible; puede ser O(n) cuando necesita redimensionarse. |
| Agregar al inicio | O(1), porque solo se actualiza la cabeza. | O(n), porque deben desplazarse los elementos existentes. |
| Acceder a la atención número k | O(n), porque se recorren los nodos desde la cabeza. | O(1), porque se accede directamente mediante el índice. |
| Buscar un elemento | O(n), porque se recorren los nodos. | O(n), porque se revisan los elementos uno por uno. |
| Eliminar el primer elemento | O(1), porque se actualiza la cabeza. | O(n), porque deben desplazarse los elementos restantes. |

### Análisis

La lista enlazada facilita las inserciones y eliminaciones al inicio porque solo necesita actualizar referencias entre nodos.

El arreglo permite acceder rápidamente a una posición específica mediante su índice, pero insertar o eliminar al inicio requiere desplazar los demás elementos.

Ambas estructuras pueden ser útiles dependiendo de las operaciones que se necesiten realizar.

## Día 2: Implementación de una cola FIFO

### 1. Representación de la cola

Una cola FIFO (First In, First Out) funciona bajo el principio de que el primer elemento en ingresar es el primero en salir.

Después de registrar a Lola, Toby y Mía, la cola queda así:

```text
frente                         final
  |                              |
  v                              v
[Lola] ------> [Toby] ------> [Mía] ------> null
```

Después de atender a Lola:

```text
frente                  final
  |                       |
  v                       v
[Toby] ------> [Mía] ------> null
```

La cantidad de elementos pasa de 3 a 2.

### 2. Pruebas de funcionamiento

Se implementaron cinco turnos veterinarios con los siguientes datos:

- Lola
- Toby
- Mía
- Max
- Luna

Se comprobó que los turnos se atienden en el mismo orden en que fueron registrados.

También se verificó que:

- `verFrente()` consulta el primer turno sin eliminarlo.
- `desencolar()` retira el primer turno.
- `desencolar()` retorna `null` cuando la cola está vacía.
- Cuando la cola queda vacía, `frente` y `final` son `null`.

### 3. Comparación de rendimiento

Se comparó una cola enlazada con un arreglo de JavaScript utilizando 100.000 turnos.

**Resultados obtenidos:**

| Operación | Tiempo |
|---|---|
| Cola - encolar | 14.298ms |
| Cola - desencolar | 2.253ms |
| Arreglo - push | 3.879ms |
| Arreglo - shift | 593.657ms |

### 4. Análisis de complejidad

| Operación | Cola enlazada | Arreglo |
|---|---|---|
| Encolar | O(1) | O(1) amortizado con push |
| Desencolar | O(1) | O(n) con shift |
| Ver frente | O(1) | O(1) |
| Comprobar si está vacía | O(1) | O(1) |
| Consultar tamaño | O(1) | O(1) |

La cola enlazada permite agregar y retirar elementos en tiempo constante porque mantiene referencias al frente y al final. No necesita recorrer los nodos.

En cambio, al utilizar `shift()` en un arreglo, los elementos restantes deben desplazarse para ocupar las posiciones disponibles. Por eso esta operación tiene una complejidad O(n).

**Conclusión:** La cola enlazada es una estructura adecuada para gestionar turnos veterinarios porque respeta el orden de llegada y permite insertar y retirar turnos eficientemente.

## MiniReto 6: Sistema de recepción con prioridad

### 1. Reglas de atención

- Se utilizan dos colas: urgencias y consultas generales.
- Las urgencias tienen prioridad.
- Dentro de cada cola se respeta el orden de llegada.
- Cada consulta dura 20 minutos.
- Solo existe un consultorio.
- Las consultas que ya comenzaron no se interrumpen.

### 2. Cálculo manual

| Orden | Mascota | Tipo | Hora de llegada | Hora de inicio | Espera |
|---|---|---|---|---|---|
| 1 | Toby | General | 8:00 | 8:00 | 0 min |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 10 min |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 15 min |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 0 min |
| 5 | Max | General | 8:05 | 9:20 | 75 min |
| 6 | Simón | General | 8:20 | 9:40 | 80 min |
| 7 | Nala | General | 8:40 | 10:00 | 80 min |

### 3. Promedios de espera

Urgencias:

(10 + 15 + 0) / 3 = 8.33 minutos.

Consultas generales:

(0 + 75 + 80 + 80) / 4 = 58.75 minutos.

### 4. Análisis

El sistema prioriza las urgencias sin interrumpir las consultas que ya comenzaron. Por eso Toby fue atendido antes de Luna, aunque Luna llegó antes de que terminara su consulta.

Después de atender todas las urgencias pendientes, se continuó con las consultas generales respetando su orden de llegada.

### 5. Comparación entre cálculo manual y simulación

Se ejecutó el programa `src/simulacion.js` para comprobar el orden de atención y los tiempos de espera.

Los resultados del programa coincidieron con el cálculo manual realizado anteriormente.

Se comprobó que:

- Ninguna mascota fue atendida antes de su llegada.
- Las urgencias tuvieron prioridad sobre las consultas generales.
- Entre las urgencias se respetó el orden de llegada.
- Entre las consultas generales también se respetó el orden de llegada.
- Las consultas iniciadas no fueron interrumpidas.

Los promedios obtenidos fueron:

- Espera promedio de urgencias: 8.33 minutos.
- Espera promedio de consultas generales: 58.75 minutos.

**Resultado:** No se encontraron diferencias entre el cálculo manual y la simulación.


## MiniReto 7: Pilas y sistema de deshacer/rehacer

### 1. Implementación de la pila

Se creó la clase `Pila.js` utilizando nodos enlazados.

Se eligió esta estructura porque permite agregar y retirar elementos desde el tope sin recorrer la estructura ni desplazar otros elementos.

Las operaciones tienen complejidad O(1):

- `apilar(dato)`: agrega un elemento al tope.
- `desapilar()`: retira y devuelve el elemento del tope.
- `verTope()`: consulta el elemento del tope.
- `estaVacia()`: comprueba si la pila está vacía.
- `tamanio()`: devuelve la cantidad de elementos.

### 2. Implementación del editor

Se creó `Editor.js`, que utiliza dos pilas:

- Pila de deshacer: almacena las acciones realizadas.
- Pila de rehacer: almacena las acciones que se deshicieron.

Cada acción guarda su tipo, la mascota y la atención involucrada. En las eliminaciones también se guarda la posición original para recuperar correctamente el historial.

Cuando se realiza una nueva acción, se limpia la pila de rehacer.

### 3. Secuencia de pruebas

Se utilizó la mascota Lola y tres atenciones: A, B y C.

| Paso | Acción | Historial | Deshacer (tope primero) | Rehacer (tope primero) |
|---|---|---|---|---|
| 1 | Agregar A | A | Agregar A | Vacía |
| 2 | Agregar B | A, B | Agregar B, Agregar A | Vacía |
| 3 | Eliminar A | B | Eliminar A, Agregar B, Agregar A | Vacía |
| 4 | Deshacer eliminación | A, B | Agregar B, Agregar A | Eliminar A |
| 5 | Deshacer agregado B | A | Agregar A | Agregar B, Eliminar A |
| 6 | Rehacer agregado B | A, B | Agregar B, Agregar A | Eliminar A |
| 7 | Agregar C | A, B, C | Agregar C, Agregar B, Agregar A | Vacía |
| 8 | Intentar rehacer | A, B, C | Agregar C, Agregar B, Agregar A | Vacía |

### 4. Resultado

La prueba terminó correctamente.

El historial final contiene A, B y C. La pila de rehacer queda vacía después de agregar C, por lo que el último intento de rehacer devuelve `false`.

Se verificó que las acciones se puedan deshacer y rehacer sin perder ni alterar el orden de las atenciones.


## MiniReto 8: Integración completa del motor Patitas - v0.2

### 1. Integración de estructuras

Se integraron las estructuras de datos desarrolladas anteriormente para construir una simulación completa de una mañana de atención veterinaria.

### 2. Tabla de estructuras y complejidades

| Estructura | Principio | Uso en Patitas | Operaciones principales y complejidad |
|---|---|---|---|
| Cola | FIFO | Organizar las mascotas que esperan atención general o de urgencia. | Encolar: O(1), desencolar: O(1), consultar si está vacía: O(1). |
| Pila | LIFO | Guardar las acciones para deshacer y rehacer registros clínicos. | Apilar: O(1), desapilar: O(1), ver tope: O(1). |
| Lista enlazada | Secuencial | Almacenar las atenciones del historial clínico de cada mascota. | Agregar al inicio: O(1), agregar al final: O(1), buscar: O(n), eliminar: O(n), recorrer: O(n). |
| RegistroClinico | Secuencial | Mantener los historiales separados por mascota. | Registrar atención: O(1), obtener historial: O(1), obtener mascotas: O(m), donde m es el número de mascotas. |
| Recepcion | FIFO con prioridad | Administrar dos colas y llamar primero a las urgencias. | Registrar llegada: O(1), llamar siguiente: O(1). |
| Editor | LIFO | Registrar acciones clínicas y permitir deshacer y rehacer. | Agregar: O(1), deshacer: O(n) en el peor caso por la búsqueda en la lista, rehacer: O(n) en el peor caso. |

### 3. Simulación de la mañana

Se utilizaron siete mascotas con diferentes horarios de llegada y tipos de atención.

La recepción priorizó las urgencias sobre las consultas generales y se registraron las atenciones terminadas en los historiales correspondientes.

### 4. Corrección de errores

Se simuló un error en el que la atención de Kira fue registrada a nombre de Toby.

Se utilizó el método `deshacer()` del Editor para retirar el registro equivocado y posteriormente se agregó la atención al historial correcto de Kira.

### 5. Validación de sala vacía

Se verificó que llamar a la siguiente mascota cuando las dos colas están vacías muestra un mensaje informativo y devuelve `null`, sin interrumpir la ejecución.

### 6. Resultados

- Total de mascotas atendidas: 7.
- Promedio de espera de urgencias: 8.33 minutos.
- Promedio de espera de consultas generales: 58.75 minutos.
- Las siete atenciones quedaron registradas en los historiales correctos.
- La simulación terminó sin errores.

### 7. Conclusión

La versión v0.2 integra colas, pilas y listas enlazadas en un mismo motor veterinario.

Se comprobó el funcionamiento de la política de urgencias, el almacenamiento de historiales clínicos, la corrección de errores mediante deshacer y el manejo de una sala vacía.

## Día 3

## Reto 9: Catálogo recursivo de servicios

### 1. Función contarServicios(categoria)

- Caso base: Si la categoría no tiene subcategorías, se deja de hacer llamadas recursivas.
- Reducción: Se procesa una subcategoría a la vez y se llama nuevamente a contarServicios.
- Combinación: Se suman los servicios de la categoría actual y los resultados de todas sus subcategorías.

### 2. Función listarCatalogo(categoria, nivel)

- Caso base: Si no hay más subcategorías, termina el recorrido recursivo.
- Reducción: Se recorre cada subcategoría aumentando el nivel de profundidad.
- Combinación: Se muestran los nombres y servicios de cada categoría con una sangría correspondiente a su nivel.

### 3. Función profundidad(categoria)

- Caso base: Si la categoría no tiene subcategorías, su profundidad es 1.
- Reducción: Se calcula recursivamente la profundidad de cada subcategoría.
- Combinación: Se toma la mayor profundidad encontrada y se suma 1 por la categoría actual.

### 4. Traza de la pila de llamadas: contarServicios(Cirugías)

La función comienza recibiendo la categoría Cirugías.

**Primera llamada: `contarServicios(Cirugías)`**
- Cuenta los servicios de Cirugías: 0.
- Encuentra dos subcategorías: Esterilización y Limpieza dental.
- Llama recursivamente a cada una.

**Segunda llamada: `contarServicios(Esterilización)`**
- Cuenta sus servicios: 2 (Gata y Perra).
- No tiene subcategorías.
- Devuelve 2.

**Tercera llamada: `contarServicios(Limpieza dental)`**
- Cuenta sus servicios: 1 (Con anestesia).
- No tiene subcategorías.
- Devuelve 1.

**Retorno de la primera llamada:**
- Suma los resultados: 0 + 2 + 1.
- Devuelve 3.

**Resultado final:** `contarServicios(Cirugías)` devuelve 3.

La recursividad permite que cada categoría se procese de la misma manera, sin importar cuántos niveles tenga. Las llamadas se acumulan en la pila hasta que llegan a categorías sin subcategorías, y luego sus resultados se devuelven a las llamadas anteriores.

## MiniReto 10: Búsquedas, rutas y paquetes recursivos

### Error común: aplicar el descuento en cada llamada recursiva

Un error frecuente es aplicar el 10 % de descuento dentro de cada llamada de la función recursiva, en lugar de aplicarlo una sola vez al resultado final.

Ejemplo con la categoría Cirugías:

- Esterilización: $280.000 + $350.000 = $630.000.
- Limpieza dental: $150.000.
- Total sin descuento: $780.000.

**Cálculo correcto:**

Primero se suman todos los servicios y después se aplica el descuento:

$780.000 × 0,90 = $702.000.

**Cálculo incorrecto:**

Si se aplica el descuento en cada llamada recursiva:

- Esterilización: $630.000 × 0,90 = $567.000.
- Limpieza dental: $150.000 × 0,90 = $135.000.
- Cirugías vuelve a aplicar el descuento: ($567.000 + $135.000) × 0,90 = $631.800.

El resultado es incorrecto porque se aplica el descuento más de una vez. Por eso, la suma recursiva debe estar separada de la función principal que aplica el descuento una sola vez.


## MiniReto 11: El historial recursivo

### 1. Objetivo

Aplicar recursividad sobre la lista enlazada para realizar operaciones sobre los historiales clínicos sin utilizar ciclos para recorrer sus nodos.

### 2. Operaciones implementadas

Se agregaron cuatro operaciones recursivas a la clase `ListaEnlazada`:

- `tamanioRecursivo()`: cuenta la cantidad de nodos de la lista.
- `costoTotalRecursivo()`: suma los costos almacenados en los datos de los nodos.
- `buscarRecursivo(condicion)`: busca el primer elemento que cumple una condición.
- `imprimirAlReves()`: muestra los elementos desde el último hasta el primero.

### 3. Funcionamiento de la recursividad

Cada operación utiliza un caso base para detener las llamadas y un caso recursivo para continuar con el siguiente nodo.

En las operaciones de conteo y suma:

- Caso base: cuando el nodo actual es `null`, devuelve 0.
- Caso recursivo: procesa el dato actual y continúa con el siguiente nodo.

En la búsqueda:

- Caso base: cuando se llega a `null`, devuelve `null`.
- Caso recursivo: comprueba el dato actual y, si no coincide, continúa con el siguiente nodo.

En la impresión inversa, primero se llega al último nodo y después se imprime cada dato al regresar de las llamadas recursivas.

### 4. Análisis de complejidad

| Operación | Tiempo | Espacio auxiliar |
|---|---|---|
| tamanioRecursivo | O(n) | O(n) |
| costoTotalRecursivo | O(n) | O(n) |
| buscarRecursivo | O(n) | O(n) |
| imprimirAlReves | O(n) | O(n) |

El espacio auxiliar corresponde a las llamadas que se almacenan en la pila de ejecución.

### 5. Pruebas realizadas

Se creó el archivo `pruebas/recursividad.js` para verificar las operaciones recursivas.

Se probaron historiales de diferentes mascotas y una lista de 100.000 nodos para observar el comportamiento de la recursividad con una cantidad grande de elementos.

También se documentó el análisis de recursividad en `pruebas/analisis-recursividad.md`.

### 6. Conclusión

La recursividad permite recorrer y procesar los historiales clínicos utilizando llamadas a la misma función. Se comprobó que estas operaciones tienen complejidad temporal O(n), aunque requieren espacio adicional para almacenar las llamadas recursivas.


## MiniReto 12: Patitas v1.0 - Integración final

### 1. Objetivo

Integrar los componentes desarrollados durante los 12 MiniRetos para construir una versión final del motor Patitas, organizada, funcional y documentada.

### 2. Organización final del proyecto

Se reorganizaron los archivos para separar las estructuras de datos de la lógica del dominio.

- `src/estructuras/`: contiene Nodo, ListaEnlazada, Cola y Pila.
- `src/dominio/`: contiene RegistroClinico, Recepcion, Editor y los archivos del catálogo.
- `src/reporte.js`: genera reportes clínicos.
- `src/simulacion.js`: ejecuta la simulación de recepción.
- `demo.js`: reúne las cinco secciones de la demostración final.
- `pruebas/todo.js`: ejecuta las pruebas generales.
- `README.md`: contiene la documentación del producto.

### 3. Demostración final

Se creó `demo.js` para presentar el funcionamiento integrado del motor mediante cinco secciones:

1. Catálogo de servicios: muestra la jerarquía de categorías y el total de servicios.
2. Simulación de la mañana: representa la llegada y atención de siete mascotas, priorizando las urgencias.
3. Corrección con deshacer y rehacer: demuestra cómo recuperar y restaurar registros clínicos.
4. Historiales clínicos finales: muestra los registros después de las correcciones.
5. Búsqueda y paquetes: encuentra un servicio, muestra su ruta y calcula el precio de un paquete con descuento.

### 4. Pruebas generales

Se creó `pruebas/todo.js` para comprobar las estructuras de datos y sus casos normales y límite.

Se verificaron:

- Creación y conexión de nodos.
- Inserciones, búsquedas y eliminaciones en listas enlazadas.
- Lista vacía y eliminación del único nodo.
- Orden FIFO y casos de cola vacía.
- Orden LIFO y casos de pila vacía.
- Operaciones recursivas de la lista.

**Resultado:** todas las pruebas generales finalizaron correctamente, sin pruebas fallidas.

### 5. Documentación

Se actualizó el `README.md` con:

- Descripción y objetivo del producto.
- Funcionalidades principales.
- Organización de carpetas y archivos.
- Estructuras de datos utilizadas.
- Instrucciones de ejecución.
- Tabla de complejidad temporal.
- Justificación de las estructuras seleccionadas.

También se actualizó esta bitácora para documentar los retos y las decisiones de implementación.

### 6. Conclusión

La versión Patitas v1.0 integra las estructuras de datos y funcionalidades desarrolladas durante la semana.

El proyecto permite gestionar historiales clínicos, organizar turnos con prioridad, corregir registros, consultar servicios y calcular paquetes.

La integración se verificó mediante la demostración completa y las pruebas generales.
