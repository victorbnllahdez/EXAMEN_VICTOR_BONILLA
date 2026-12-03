import { listarExcursionesRepository } from './repository.mjs';

export async function listarExcursionesService() {
  return listarExcursionesRepository();
}
