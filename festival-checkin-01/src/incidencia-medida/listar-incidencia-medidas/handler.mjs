import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { listarIncidenciaMedidasService } from './service.mjs';

/*
curl -i "$api_url/incidencias/$incidenciaId/medidas"
*/
export async function handler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const incidenciaId = esHttp
      ? Number(event.pathParameters?.incidenciaId)
      : event?.incidenciaId;
    const vinculos = await listarIncidenciaMedidasService(incidenciaId);
    return esHttp ? json(200, vinculos) : vinculos;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
