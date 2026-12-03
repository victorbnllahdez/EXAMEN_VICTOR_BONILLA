import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA } from '../../models/incidencia.model.mjs';

export async function obtenerIncidenciaRepository(incidenciaId) {
  const { Item } = await MODELO_INCIDENCIA.build(EntityRepository)
    .get({ id: incidenciaId }, { consistent: true });

  return Item ?? null;
}
