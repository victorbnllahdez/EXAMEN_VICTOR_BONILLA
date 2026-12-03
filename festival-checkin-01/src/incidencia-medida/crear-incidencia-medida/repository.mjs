import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA_MEDIDA } from '../../models/incidencia-medida.model.mjs';
import { MODELO_MEDIDA_CORRECTIVA } from '../../models/medida-correctiva.model.mjs';

export async function crearIncidenciaMedidaRepository(relacion) {
  await MODELO_INCIDENCIA_MEDIDA.build(EntityRepository).put(relacion);
}

export async function obtenerMedidaCorrectivaRepository(medidaId) {
  const { Item } = await MODELO_MEDIDA_CORRECTIVA.build(EntityRepository)
    .get({ id: medidaId });

  return Item ?? null;
}
