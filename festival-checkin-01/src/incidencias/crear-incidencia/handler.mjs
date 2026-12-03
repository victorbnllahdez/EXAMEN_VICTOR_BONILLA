import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearIncidenciaService } from './service.mjs';

/*
curl -i -X POST "$api_url/excursiones/$excursionId/incidencias" \
  -H 'Content-Type: application/json' \
  -d '{"descripcion":"Tramo del sendero cortado","prioridad":1,"ubicacion":"Cruce del kilometro 2"}'
*/
export async function handler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const body = esHttp ? JSON.parse(event.body) : event;
    const excursionId = esHttp && event.pathParameters?.excursionId
      ? Number(event.pathParameters.excursionId)
      : body?.excursionId;
    const incidencia = { ...body, excursionId };
    const resultado = await crearIncidenciaService(incidencia);
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
