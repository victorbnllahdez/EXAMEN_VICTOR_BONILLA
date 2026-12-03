import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA_MEDIDA } from '../../models/incidencia-medida.model.mjs';

export async function listarIncidenciaMedidasRepository(incidenciaId) {
  const { Items = [] } = await MODELO_INCIDENCIA_MEDIDA.build(EntityRepository)
    .query({ partition: incidenciaId });

  return Items;
}
