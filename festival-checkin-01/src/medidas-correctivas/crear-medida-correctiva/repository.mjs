import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_MEDIDA_CORRECTIVA } from '../../models/medida-correctiva.model.mjs';

export async function crearMedidaCorrectivaRepository(medida) {
  await MODELO_MEDIDA_CORRECTIVA.build(EntityRepository).put(medida);
}
