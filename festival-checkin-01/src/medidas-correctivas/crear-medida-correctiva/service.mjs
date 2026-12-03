import { crearMedidaCorrectivaRepository } from './repository.mjs';

export async function crearMedidaCorrectivaService({ nombre, categoria } = {}) {
  if (typeof nombre !== 'string' || nombre.trim() === '') {
    throw new Error('Escribe un nombre para la medida correctiva');
  }
  if (typeof categoria !== 'string' || categoria.trim() === '') {
    throw new Error('Escribe una categoría para la medida correctiva');
  }

  const id = Date.now();
  const medida = { id, nombre, categoria };
  await crearMedidaCorrectivaRepository(medida);
  return medida;
}
