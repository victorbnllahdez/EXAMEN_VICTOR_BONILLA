import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_EXCURSION } from '../../models/excursion.model.mjs';

export async function listarExcursionesRepository() {
  const { Items = [] } = await MODELO_EXCURSION.build(EntityRepository).scan({});
  return Items;
}
