import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA } from '../../models/incidencia.model.mjs';

export async function listarIncidenciasExcursionRepository(excursionId) {
  const { Items = [] } = await MODELO_INCIDENCIA.build(EntityRepository)
    .query({ index: 'PorExcursion', partition: excursionId });

  return Items;
}
