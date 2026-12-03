import { crearIncidenciaMedidaRepository } from './repository.mjs';
import { obtenerIncidenciaRepository } from '../../incidencias/obtener-incidencia/repository.mjs';
import { obtenerMedidaCorrectivaRepository } from './repository.mjs';

export async function crearIncidenciaMedidaService({
  incidenciaId,
  medidaId,
  observacion
} = {}) {
  if (!Number.isSafeInteger(incidenciaId) || incidenciaId < 1) {
    throw new Error('Indica un ID de incidencia entero positivo');
  }
  if (!Number.isSafeInteger(medidaId) || medidaId < 1) {
    throw new Error('Indica un ID de medida correctiva entero positivo');
  }
  if (typeof observacion !== 'string' || observacion.trim() === '') {
    throw new Error('Escribe una observación');
  }

  const [incidencia, medida] = await Promise.all([
    obtenerIncidenciaRepository(incidenciaId),
    obtenerMedidaCorrectivaRepository(medidaId)
  ]);
  if (!incidencia || !medida) return null;

  const relacion = { incidenciaId, medidaId, estado: 'pendiente', observacion };
  await crearIncidenciaMedidaRepository(relacion);
  return relacion;
}
