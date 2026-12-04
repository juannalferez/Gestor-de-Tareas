# Gestor de tareas en JavaScript

Mini-proyecto evaluable · Curso JavaScript · Módulo II
Autor: Juan Manuel Alferez Amado · Ficha SENA 3410706 (ADSO)

## Objetivo

Aplicación de consola que administra tareas en memoria: crear, listar, buscar,
actualizar, eliminar, filtrar y generar estadísticas, usando funciones, arreglos,
objetos y métodos de colecciones (`map`, `filter`, `find`, `reduce`, `some`,
`every`, `sort`).

## Requisitos

- Node.js 20 o superior (`node --version`)
- No requiere instalar dependencias.

## Estructura

```
gestor-tareas/
├── package.json          # "type": "module" para usar import/export
├── README.md
├── SUSTENTACION.md       # respuestas para la sustentación técnica
├── src/
│   ├── tareas.js         # funciones de negocio (las 11 funciones públicas)
│   └── main.js           # demostración en consola
└── tests/
    └── tareas.test.js    # pruebas con node:test
```

## Comandos

```bash
node src/main.js     # ejecutar la demostración  (o: npm start)
node --test          # ejecutar las pruebas      (o: npm test)
```

## Modelo de datos

```js
{ id: 1, titulo: "Estudiar JavaScript", estado: "pendiente" }
```

| Campo  | Regla |
|--------|-------|
| id     | Entero positivo y único (mayor ID existente + 1). |
| titulo | Texto obligatorio; no admite vacío ni solo espacios (se guarda sin espacios sobrantes). |
| estado | `pendiente`, `en_progreso` o `completada`. Toda tarea nueva inicia `pendiente`. |

## Funciones

| ID | Función | Método clave |
|----|---------|--------------|
| RF-01 | `agregarTarea(tareas, titulo)` | spread `[...]` |
| RF-02 | `listarTareas(tareas)` | copia con spread |
| RF-03 | `buscarTareaPorId(tareas, id)` | `find()` |
| RF-04 | `actualizarEstadoTarea(tareas, id, estado)` | `map()` |
| RF-05 | `eliminarTarea(tareas, id)` | `filter()` |
| RF-06 | `filtrarPorEstado(tareas, estado)` | `filter()` |
| RF-07 | `obtenerResumen(tareas)` | `reduce()` |
| RF-08 | `hayTareasPendientes(tareas)` | `some()` |
| RF-09 | `estanTodasCompletadas(tareas)` | `every()` |
| RF-10 | `ordenarTareasPorTitulo(tareas)` | `sort()` sobre copia |
| RF-11 | `obtenerTitulos(tareas)` | `map()` |

## Decisiones de diseño

1. **Sin mutación:** ninguna función modifica el arreglo recibido. Las que
   "cambian" datos devuelven un arreglo nuevo (spread, `map`, `filter`).
   Al actualizar, se crea un objeto nuevo con `{ ...tarea, estado }`.
2. **Validaciones separadas:** `validarArreglo`, `validarTitulo` y
   `validarEstado` son funciones internas de una sola responsabilidad,
   reutilizadas por las funciones públicas.
3. **ID único:** se calcula con `reduce` (mayor ID + 1) en lugar de `length + 1`,
   porque tras eliminar tareas `length + 1` podría repetir un ID.
4. **`every()` con arreglo vacío:** devuelve `true` por definición, así que
   `estanTodasCompletadas` exige además `length > 0`.
5. **`sort()` muta:** por eso se ordena sobre una copia `[...tareas]`.
   Se usa `localeCompare` con locale `"es"` para ordenar bien tildes y eñes.
6. **Resumen completo:** `obtenerResumen` parte de
   `{ pendiente: 0, en_progreso: 0, completada: 0 }` para que siempre estén las
   tres claves.

## Pruebas

27 pruebas con el módulo nativo `node:test` cubren los casos CP-01 a CP-13 de
la guía, más casos límite (arreglo vacío, ID inexistente, tipos inválidos) y
verificaciones de no mutación con `assert.deepEqual`. Los errores se comprueban
con `assert.throws`.
