import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { listarMedidasCorrectivasService } from './service.mjs';

/*
curl -i "https://4mllsmrbvi.execute-api.us-east-1.amazonaws.com/medidas-correctivas"
*/
export async function handler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const medidas = await listarMedidasCorrectivasService();
    return esHttp ? json(200, medidas) : medidas;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
