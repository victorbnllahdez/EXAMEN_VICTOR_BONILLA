import { crearExcursionRepository } from './repository.mjs';

export async function crearExcursionService({ nombre, duracionHoras, comarca } = {}) {
  if (typeof nombre !== 'string' || nombre.trim() === '') {
    throw new Error('Escribe un nombre para la excursión');
  }
  if (!Number.isFinite(duracionHoras) || duracionHoras <= 0) {
    throw new Error('Indica una duración en horas mayor que cero');
  }
  if (typeof comarca !== 'string' || comarca.trim() === '') {
    throw new Error('Escribe la comarca de la excursión');
  }

  const id = Date.now();
  const excursion = { id, nombre, duracionHoras, comarca };
  await crearExcursionRepository(excursion);
  return excursion;
}
