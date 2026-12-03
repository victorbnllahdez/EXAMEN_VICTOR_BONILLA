import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearMedidaCorrectivaService } from './service.mjs';

/*
curl -i -X POST "https://4mllsmrbvi.execute-api.us-east-1.amazonaws.com/medidas-correctivas" \
  -H 'Content-Type: application/json' \
  -d '{"nombre":"Actualizar el itinerario","categoria":"preventiva"}'

curl -i -X POST "https://4mllsmrbvi.execute-api.us-east-1.amazonaws.com/excursiones/medidas-correctivas" \
  -H 'Content-Type: application/json' \
  -d '{"nombre":"Marcar el desvio","categoria":"correccion"}'
*/
export async function handler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const medida = esHttp ? JSON.parse(event.body) : event;
    const resultado = await crearMedidaCorrectivaService(medida);
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
