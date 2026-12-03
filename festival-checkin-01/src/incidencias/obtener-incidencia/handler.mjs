import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { obtenerIncidenciaService } from './service.mjs';

/*
curl -i "$api_url/excursiones/$excursionId/incidencias/$incidenciaId"
*/
export async function handler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const pathParameters = esHttp ? event.pathParameters : event;
    const excursionId = Number(pathParameters?.excursionId);
    const incidenciaId = Number(pathParameters?.incidenciaId);
    const incidencia = await obtenerIncidenciaService({ excursionId, incidenciaId });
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
