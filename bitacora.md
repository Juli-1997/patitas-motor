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