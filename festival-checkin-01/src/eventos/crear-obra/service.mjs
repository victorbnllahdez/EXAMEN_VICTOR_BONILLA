import { crearObraRepository } from './repository.mjs';

export async function crearObraService(nombre, presupuestoEuros) {
  const obra = {
    id: Date.now(),
    nombre,
    presupuestoEuros
  };

  await crearObraRepository(obra);
  return obra;
}