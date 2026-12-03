import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { actualizarPrioridadService } from './service.mjs';

/*
curl -i -X POST "$api_url/excursiones/$excursionId/incidencias/$incidenciaId" \
  -H 'Content-Type: application/json' \
  -d '{"prioridad":3}'
*/
export async function handler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const pathParameters = esHttp ? event.pathParameters : event;
    const body = esHttp ? JSON.parse(event.body) : event;
    const incidencia = await actualizarPrioridadService({
      excursionId: Number(pathParameters?.excursionId),
      incidenciaId: Number(pathParameters?.incidenciaId),
      prioridad: body?.prioridad
    });
    if (!incidencia) {
      return esHttp
        ? json(404, { message: 'Incidencia no encontrada para esta excursión' })
        : null;
    }
    return esHttp ? json(200, incidencia) : incidencia;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
