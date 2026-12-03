import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA } from '../../models/incidencia.model.mjs';

export async function crearIncidenciaRepository(incidencia) {
  await MODELO_INCIDENCIA.build(EntityRepository).put(incidencia);
}
