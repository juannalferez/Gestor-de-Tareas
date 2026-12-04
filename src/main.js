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
} from "./tareas.js";

function titulo(texto) {
  console.log(`\n=== ${texto} ===`);
}

let tareas = [];

// 1. Registrar tres tareas
titulo("1. Registrar tres tareas");
tareas = agregarTarea(tareas, "Estudiar JavaScript");
tareas = agregarTarea(tareas, "Hacer el taller de SQL");
tareas = agregarTarea(tareas, "Preparar la exposicion");
console.table(listarTareas(tareas));

// Validacion: titulo con solo espacios
titulo("Validacion: titulo con solo espacios");
try {
  agregarTarea(tareas, "   ");
} catch (error) {
  console.log("Error capturado:", error.message);
}

// 2. Buscar
titulo("2. Buscar tareas por ID");
console.log("ID 2:", buscarTareaPorId(tareas, 2));
console.log("ID 999:", buscarTareaPorId(tareas, 999));

// 3. Actualizar una tarea
titulo("3. Actualizar estados");
tareas = actualizarEstadoTarea(tareas, 1, "completada");
tareas = actualizarEstadoTarea(tareas, 2, "en_progreso");
console.table(tareas);

titulo("Validacion: estado 'cancelada'");
try {
  actualizarEstadoTarea(tareas, 1, "cancelada");
} catch (error) {
  console.log("Error capturado:", error.message);
}

// 4. Filtrar
titulo("4. Filtrar por estado 'pendiente'");
console.table(filtrarPorEstado(tareas, "pendiente"));

// 5. Resumen y verificaciones booleanas
titulo("5. Resumen y estadisticas");
console.log("Resumen:", obtenerResumen(tareas));
console.log("¿Hay tareas pendientes?", hayTareasPendientes(tareas));
console.log("¿Todas completadas?", estanTodasCompletadas(tareas));
console.log("¿Todas completadas (arreglo vacio)?", estanTodasCompletadas([]));

// 6. Ordenar y obtener titulos
titulo("6. Ordenar por titulo (sin modificar el original)");
console.table(ordenarTareasPorTitulo(tareas));
console.log("Titulos en orden original:", obtenerTitulos(tareas));

// 7. Eliminar
titulo("7. Eliminar la tarea con ID 3");
tareas = eliminarTarea(tareas, 3);
console.table(tareas);
console.log("Resumen final:", obtenerResumen(tareas));
