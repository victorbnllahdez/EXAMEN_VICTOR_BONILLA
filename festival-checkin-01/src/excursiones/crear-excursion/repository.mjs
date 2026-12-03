import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_EXCURSION } from '../../models/excursion.model.mjs';

export async function crearExcursionRepository(excursion) {
  await MODELO_EXCURSION.build(EntityRepository).put(excursion);
}
