import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { listarExcursionesService } from './service.mjs';

/*
curl -i "https://4mllsmrbvi.execute-api.us-east-1.amazonaws.com/excursiones"
*/
export async function handler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const excursiones = await listarExcursionesService();
    return esHttp ? json(200, excursiones) : excursiones;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
