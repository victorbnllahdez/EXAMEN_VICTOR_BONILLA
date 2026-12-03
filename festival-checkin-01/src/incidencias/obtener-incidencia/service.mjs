import { obtenerIncidenciaRepository } from './repository.mjs';

export async function obtenerIncidenciaService({ excursionId, incidenciaId }) {
  if (!Number.isSafeInteger(excursionId) || excursionId < 1) {
    throw new Error('Indica un ID de excursión entero positivo');
  }
  if (!Number.isSafeInteger(incidenciaId) || incidenciaId < 1) {
    throw new Error('Indica un ID de incidencia entero positivo');
  }

  const incidencia = await obtenerIncidenciaRepository(incidenciaId);
  return incidencia?.excursionId === excursionId ? incidencia : null;
}
