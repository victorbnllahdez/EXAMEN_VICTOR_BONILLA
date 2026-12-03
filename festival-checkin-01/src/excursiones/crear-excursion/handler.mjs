import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearExcursionService } from './service.mjs';

/*
curl -i -X POST "https://4mllsmrbvi.execute-api.us-east-1.amazonaws.com/excursiones" \
  -H 'Content-Type: application/json' \
  -d '{"nombre":"Ruta de las ermitas","duracionHoras":4,"comarca":"Somontano"}'
*/
export async function handler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const excursion = esHttp ? JSON.parse(event.body) : event;
    const resultado = await crearExcursionService(excursion);
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
