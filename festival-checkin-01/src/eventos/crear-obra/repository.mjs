import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_OBRA } from '../models/obra-incidencia.model.mjs';

export async function crearObraRepository(obra) {
  await MODELO_OBRA.build(EntityRepository).put(obra, {
    condition: { attr: 'id', exists: false }
  });
}