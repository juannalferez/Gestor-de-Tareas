# Guía de sustentación técnica

## Qué hace cada método de colecciones en el proyecto

| Método | Dónde | Por qué |
|--------|-------|---------|
| `map()` | `actualizarEstadoTarea`, `obtenerTitulos` | Transforma cada elemento y devuelve un arreglo del mismo tamaño. |
| `filter()` | `eliminarTarea`, `filtrarPorEstado` | Conserva solo los elementos que cumplen una condición. |
| `find()` | `buscarTareaPorId` | Devuelve el **primer** elemento que cumple, o `undefined` (se convierte a `null` con `??`). |
| `reduce()` | `obtenerResumen`, cálculo del ID | Acumula todo el arreglo en un solo valor (un objeto de contadores, un número). |
| `some()` | `hayTareasPendientes` | `true` si **al menos uno** cumple. |
| `every()` | `estanTodasCompletadas` | `true` si **todos** cumplen. |
| `sort()` | `ordenarTareasPorTitulo` | Ordena con un comparador (`localeCompare`). |

## Preguntas de la guía

**¿Diferencia entre `map()`, `filter()` y `find()`?**
`map` devuelve un arreglo del mismo tamaño con cada elemento transformado;
`filter` devuelve un arreglo con solo los que cumplen la condición (puede ser
vacío); `find` devuelve un único elemento (el primero que cumple) o `undefined`.

**¿Por qué es necesario `return`?**
Una función sin `return` devuelve `undefined`. Como cada función del proyecto
produce un resultado nuevo (un arreglo, una tarea, un booleano) que otro código
usa (`tareas = agregarTarea(tareas, "...")`), sin `return` se perdería. Dentro
del callback de `map`/`filter`, el `return` también define el valor de cada
elemento (en funciones flecha de una línea el return es implícito).

**¿Por qué `sort()` puede modificar el original y cómo se evita?**
`sort()` ordena el arreglo **en el lugar** (mutándolo) y devuelve la misma
referencia. Se evita ordenando una copia: `[...tareas].sort(...)`.

**¿Qué pasa con `every()` en un arreglo vacío?**
Devuelve `true` (verdad vacía: no hay ningún elemento que incumpla). Por eso en
`estanTodasCompletadas` se agrega `tareas.length > 0`, y el resultado es `false`.

**¿Cómo detecto estados no permitidos y títulos con solo espacios?**
- Estado: `ESTADOS_VALIDOS.includes(estado)`; si da `false`, se lanza un `Error`.
- Título: `typeof titulo !== "string" || titulo.trim() === ""`. `trim()` elimina los
  espacios de los extremos; si queda vacío, se rechaza.

**¿Qué pruebas demuestran que una función no muta lo recibido?**
Se guarda el arreglo original, se llama la función y se compara el original con
una copia recién creada usando `assert.deepEqual` (ver CP-01, CP-05, CP-07 y
CP-12 en `tests/tareas.test.js`). También se comprueba con `assert.notEqual`
que el resultado es otra referencia (RF-02 y RF-05).

## Las dos validaciones para explicar (entregable)

1. **Título** (`validarTitulo`): obligatorio, tipo string, sin cadenas vacías ni solo espacios.
2. **Estado** (`validarEstado`): solo `pendiente`, `en_progreso` o `completada`.
