import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA } from '../../models/incidencia.model.mjs';

export async function actualizarPrioridadRepository(incidenciaId, prioridad) {
  const { Attributes } = await MODELO_INCIDENCIA.build(EntityRepository)
    .update(
      { id: incidenciaId, prioridad },
      {
        condition: { attr: 'id', exists: true },
        returnValues: 'ALL_NEW'
      }
    );

  return Attributes ?? null;
}
