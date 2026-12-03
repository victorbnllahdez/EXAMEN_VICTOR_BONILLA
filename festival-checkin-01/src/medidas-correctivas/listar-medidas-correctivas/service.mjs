import { listarMedidasCorrectivasRepository } from './repository.mjs';

export async function listarMedidasCorrectivasService() {
  return listarMedidasCorrectivasRepository();
}
