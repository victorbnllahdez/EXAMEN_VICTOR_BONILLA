import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { listarIncidenciasExcursionService } from './service.mjs';

/*
curl -i "$api_url/excursiones/$excursionId/incidencias"
*/
export async function handler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const excursionId = esHttp
      ? Number(event.pathParameters?.excursionId)
      : event?.excursionId;
    const incidencias = await listarIncidenciasExcursionService(excursionId);
    return esHttp ? json(200, incidencias) : incidencias;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
