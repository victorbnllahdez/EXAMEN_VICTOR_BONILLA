import { obtenerIncidenciaRepository } from '../obtener-incidencia/repository.mjs';
import { actualizarPrioridadRepository } from './repository.mjs';

export async function actualizarPrioridadService({ excursionId, incidenciaId, prioridad }) {
  if (!Number.isSafeInteger(excursionId) || excursionId < 1) {
    throw new Error('Indica un ID de excursión entero positivo');
  }
  if (!Number.isSafeInteger(incidenciaId) || incidenciaId < 1) {
    throw new Error('Indica un ID de incidencia entero positivo');
  }
  if (!Number.isSafeInteger(prioridad) || prioridad < 1) {
    throw new Error('Indica una prioridad entera positiva');
  }

  const actual = await obtenerIncidenciaRepository(incidenciaId);
  if (actual?.excursionId !== excursionId) return null;

  return actualizarPrioridadRepository(incidenciaId, prioridad);
}
