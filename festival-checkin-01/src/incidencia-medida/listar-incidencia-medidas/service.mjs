import { listarIncidenciaMedidasRepository } from './repository.mjs';

export async function listarIncidenciaMedidasService(incidenciaId) {
  if (!Number.isSafeInteger(incidenciaId) || incidenciaId < 1) {
    throw new Error('Indica un ID de incidencia entero positivo');
  }

  return listarIncidenciaMedidasRepository(incidenciaId);
}
