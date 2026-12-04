import test from "node:test";
import assert from "node:assert/strict";
import {
  agregarTarea,
  listarTareas,
  buscarTareaPorId,
  actualizarEstadoTarea,
  eliminarTarea,
  filtrarPorEstado,
  obtenerResumen,
  hayTareasPendientes,
  estanTodasCompletadas,
  ordenarTareasPorTitulo,
  obtenerTitulos,
} from "../src/tareas.js";

// Colección base con un estado de cada tipo (se recrea en cada prueba)
function crearTareas() {
  return [
    { id: 1, titulo: "Estudiar JavaScript", estado: "pendiente" },
    { id: 2, titulo: "Analizar requisitos", estado: "en_progreso" },
    { id: 3, titulo: "Entregar proyecto", estado: "completada" },
  ];
}

// ---------- CP-01 / CP-02: agregarTarea ----------

test("CP-01: agrega una tarea con ID único y estado pendiente", () => {
  const resultado = agregarTarea(crearTareas(), "Nueva tarea");
  assert.equal(resultado.length, 4);
  assert.deepEqual(resultado[3], { id: 4, titulo: "Nueva tarea", estado: "pendiente" });
});

test("CP-01: sobre arreglo vacío crea la tarea con ID 1", () => {
  assert.deepEqual(agregarTarea([], "Primera"), [
    { id: 1, titulo: "Primera", estado: "pendiente" },
  ]);
});

test("CP-01: el ID sigue siendo único después de eliminar tareas", () => {
  const sinUltima = eliminarTarea(crearTareas(), 2); // quedan ids 1 y 3
  const resultado = agregarTarea(sinUltima, "Otra");
  const ids = resultado.map((t) => t.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("CP-01: no muta el arreglo original", () => {
  const original = crearTareas();
  agregarTarea(original, "Otra");
  assert.deepEqual(original, crearTareas());
});

test("CP-02: rechaza un título compuesto solo por espacios", () => {
  assert.throws(() => agregarTarea(crearTareas(), "    "), /titulo/i);
});

test("CP-02: rechaza título vacío y valores que no son texto", () => {
  assert.throws(() => agregarTarea([], ""));
  assert.throws(() => agregarTarea([], null));
  assert.throws(() => agregarTarea([], 123));
});

// ---------- CP-03: listarTareas ----------

test("CP-03: listar un arreglo vacío devuelve []", () => {
  assert.deepEqual(listarTareas([]), []);
});

test("RF-02: devuelve una copia, no el mismo arreglo", () => {
  const original = crearTareas();
  const copia = listarTareas(original);
  assert.deepEqual(copia, original);
  assert.notEqual(copia, original);
});

// ---------- CP-04: buscarTareaPorId ----------

test("CP-04: un ID inexistente devuelve null", () => {
  assert.equal(buscarTareaPorId([], 999), null);
  assert.equal(buscarTareaPorId(crearTareas(), 999), null);
});

test("RF-03: devuelve la tarea cuyo ID coincide", () => {
  assert.deepEqual(buscarTareaPorId(crearTareas(), 2), {
    id: 2,
    titulo: "Analizar requisitos",
    estado: "en_progreso",
  });
});

// ---------- CP-05 / CP-06: actualizarEstadoTarea ----------

test("CP-05: actualiza solo la tarea indicada y no altera el original", () => {
  const original = crearTareas();
  const resultado = actualizarEstadoTarea(original, 1, "completada");

  assert.equal(resultado[0].estado, "completada");
  assert.deepEqual(resultado[1], original[1]);
  assert.deepEqual(resultado[2], original[2]);
  assert.equal(original[0].estado, "pendiente"); // original intacto
  assert.deepEqual(original, crearTareas());
});

test("CP-06: un estado inválido ('cancelada') lanza error", () => {
  assert.throws(() => actualizarEstadoTarea(crearTareas(), 1, "cancelada"), /estado/i);
});

test("RF-04: una tarea inexistente lanza error", () => {
  assert.throws(() => actualizarEstadoTarea(crearTareas(), 999, "completada"), /999/);
});

// ---------- CP-07: eliminarTarea ----------

test("CP-07: la tarea desaparece del nuevo arreglo sin tocar el original", () => {
  const original = crearTareas();
  const resultado = eliminarTarea(original, 2);
  assert.equal(resultado.length, 2);
  assert.equal(buscarTareaPorId(resultado, 2), null);
  assert.deepEqual(original, crearTareas());
});

test("RF-05: si el ID no existe devuelve una copia sin cambios", () => {
  const original = crearTareas();
  const resultado = eliminarTarea(original, 999);
  assert.deepEqual(resultado, original);
  assert.notEqual(resultado, original);
});

// ---------- CP-08: filtrarPorEstado ----------

test("CP-08: filtrar por 'pendiente' devuelve solo tareas pendientes", () => {
  const resultado = filtrarPorEstado(crearTareas(), "pendiente");
  assert.equal(resultado.length, 1);
  assert.ok(resultado.every((t) => t.estado === "pendiente"));
});

test("RF-06: rechaza estados no permitidos", () => {
  assert.throws(() => filtrarPorEstado(crearTareas(), "cancelada"), /estado/i);
});

// ---------- CP-09: obtenerResumen ----------

test("CP-09: una tarea en cada estado da 1/1/1", () => {
  assert.deepEqual(obtenerResumen(crearTareas()), {
    pendiente: 1,
    en_progreso: 1,
    completada: 1,
  });
});

test("RF-07: con arreglo vacío incluye las tres claves en cero", () => {
  assert.deepEqual(obtenerResumen([]), { pendiente: 0, en_progreso: 0, completada: 0 });
});

// ---------- CP-10 / CP-11: some() y every() ----------

test("CP-10: hayTareasPendientes devuelve true si alguna está pendiente", () => {
  assert.equal(hayTareasPendientes(crearTareas()), true);
});

test("RF-08: devuelve false si no hay pendientes o el arreglo está vacío", () => {
  assert.equal(hayTareasPendientes([{ id: 1, titulo: "A", estado: "completada" }]), false);
  assert.equal(hayTareasPendientes([]), false);
});

test("CP-11: estanTodasCompletadas con arreglo vacío devuelve false", () => {
  assert.equal(estanTodasCompletadas([]), false);
});

test("RF-09: true solo si todas están completadas", () => {
  const todas = [
    { id: 1, titulo: "A", estado: "completada" },
    { id: 2, titulo: "B", estado: "completada" },
  ];
  assert.equal(estanTodasCompletadas(todas), true);
  assert.equal(estanTodasCompletadas(crearTareas()), false);
});

// ---------- CP-12: ordenarTareasPorTitulo ----------

test("CP-12: ordena alfabéticamente sin modificar el arreglo de entrada", () => {
  const original = crearTareas();
  const resultado = ordenarTareasPorTitulo(original);

  assert.deepEqual(obtenerTitulos(resultado), [
    "Analizar requisitos",
    "Entregar proyecto",
    "Estudiar JavaScript",
  ]);
  assert.deepEqual(original, crearTareas()); // el orden original se conserva
});

// ---------- CP-13: obtenerTitulos ----------

test("CP-13: devuelve tres cadenas en el orden recibido", () => {
  assert.deepEqual(obtenerTitulos(crearTareas()), [
    "Estudiar JavaScript",
    "Analizar requisitos",
    "Entregar proyecto",
  ]);
});

test("RF-11: arreglo vacío devuelve []", () => {
  assert.deepEqual(obtenerTitulos([]), []);
});

// ---------- Contrato general ----------

test("todas las funciones rechazan un 'tareas' que no es arreglo", () => {
  assert.throws(() => listarTareas(null));
  assert.throws(() => obtenerResumen("hola"));
  assert.throws(() => ordenarTareasPorTitulo({}));
});
