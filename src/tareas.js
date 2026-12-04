// Gestor de tareas: funciones de negocio.
// Regla general: ninguna función modifica el arreglo recibido; las que
// "cambian" datos devuelven un arreglo nuevo.

export const ESTADOS_VALIDOS = ["pendiente", "en_progreso", "completada"];

// ---------- Validaciones internas (una responsabilidad cada una) ----------

function validarArreglo(tareas) {
  if (!Array.isArray(tareas)) {
    throw new Error("El parametro 'tareas' debe ser un arreglo");
  }
}

function validarTitulo(titulo) {
  if (typeof titulo !== "string" || titulo.trim() === "") {
    throw new Error("El titulo es obligatorio y no puede estar vacio ni tener solo espacios");
  }
}

function validarEstado(estado) {
  if (!ESTADOS_VALIDOS.includes(estado)) {
    throw new Error(
      `Estado invalido: '${estado}'. Estados permitidos: ${ESTADOS_VALIDOS.join(", ")}`
    );
  }
}

// ---------- RF-01 a RF-06: altas, consultas, cambios y filtros ----------

// RF-01: arreglo + spread
export function agregarTarea(tareas, titulo) {
  validarArreglo(tareas);
  validarTitulo(titulo);

  // ID = mayor ID existente + 1 (garantiza unicidad aunque se hayan eliminado tareas)
  const mayorId = tareas.reduce((mayor, tarea) => Math.max(mayor, tarea.id), 0);

  const nuevaTarea = {
    id: mayorId + 1,
    titulo: titulo.trim(),
    estado: "pendiente",
  };

  return [...tareas, nuevaTarea];
}

// RF-02
export function listarTareas(tareas) {
  validarArreglo(tareas);
  return [...tareas];
}

// RF-03: find()
export function buscarTareaPorId(tareas, id) {
  validarArreglo(tareas);
  return tareas.find((tarea) => tarea.id === id) ?? null;
}

// RF-04: map()
export function actualizarEstadoTarea(tareas, id, estado) {
  validarArreglo(tareas);
  validarEstado(estado);

  if (!tareas.some((tarea) => tarea.id === id)) {
    throw new Error(`No existe una tarea con id ${id}`);
  }

  return tareas.map((tarea) =>
    tarea.id === id ? { ...tarea, estado } : tarea
  );
}

// RF-05: filter()
export function eliminarTarea(tareas, id) {
  validarArreglo(tareas);
  return tareas.filter((tarea) => tarea.id !== id);
}

// RF-06: filter()
export function filtrarPorEstado(tareas, estado) {
  validarArreglo(tareas);
  validarEstado(estado);
  return tareas.filter((tarea) => tarea.estado === estado);
}

// ---------- RF-07 a RF-09: estadisticas ----------

// RF-07: reduce()
export function obtenerResumen(tareas) {
  validarArreglo(tareas);
  return tareas.reduce(
    (resumen, tarea) => ({ ...resumen, [tarea.estado]: resumen[tarea.estado] + 1 }),
    { pendiente: 0, en_progreso: 0, completada: 0 }
  );
}

// RF-08: some()
export function hayTareasPendientes(tareas) {
  validarArreglo(tareas);
  return tareas.some((tarea) => tarea.estado === "pendiente");
}

// RF-09: every() (con arreglo vacio every() daria true, por eso se exige length > 0)
export function estanTodasCompletadas(tareas) {
  validarArreglo(tareas);
  return tareas.length > 0 && tareas.every((tarea) => tarea.estado === "completada");
}

// ---------- RF-10 y RF-11: orden y transformacion ----------

// RF-10: sort() sobre una copia, para no mutar el original
export function ordenarTareasPorTitulo(tareas) {
  validarArreglo(tareas);
  return [...tareas].sort((a, b) =>
    a.titulo.localeCompare(b.titulo, "es", { sensitivity: "base" })
  );
}

// RF-11: map()
export function obtenerTitulos(tareas) {
  validarArreglo(tareas);
  return tareas.map((tarea) => tarea.titulo);
}
