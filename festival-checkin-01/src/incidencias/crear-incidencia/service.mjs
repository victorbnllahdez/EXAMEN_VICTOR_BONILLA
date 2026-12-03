import { crearIncidenciaRepository } from './repository.mjs';

export async function crearIncidenciaService({
  excursionId,
  descripcion,
  prioridad,
  ubicacion
} = {}) {
  if (!Number.isSafeInteger(excursionId) || excursionId < 1) {
    throw new Error('Indica un ID de excursión entero positivo');
  }
  if (typeof descripcion !== 'string' || descripcion.trim() === '') {
    throw new Error('Escribe una descripción para la incidencia');
  }
  if (!Number.isSafeInteger(prioridad) || prioridad < 1) {
    throw new Error('Indica una prioridad entera positiva');
  }
  if (typeof ubicacion !== 'string' || ubicacion.trim() === '') {
    throw new Error('Indica la ubicación de la incidencia');
  }

  const id = Date.now();
  const incidencia = { id, excursionId, descripcion, prioridad, ubicacion };
  await crearIncidenciaRepository(incidencia);
  return incidencia;
}
