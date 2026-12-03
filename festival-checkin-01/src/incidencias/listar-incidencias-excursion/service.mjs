import { listarIncidenciasExcursionRepository } from './repository.mjs';

export async function listarIncidenciasExcursionService(excursionId) {
  if (!Number.isSafeInteger(excursionId) || excursionId < 1) {
    throw new Error('Indica un ID de excursión entero positivo');
  }

  return listarIncidenciasExcursionRepository(excursionId);
}
