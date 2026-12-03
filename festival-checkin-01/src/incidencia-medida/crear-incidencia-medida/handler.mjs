import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearIncidenciaMedidaService } from './service.mjs';

/*
curl -i -X POST "$api_url/incidencias/$incidenciaId/medidas" \
  -H 'Content-Type: application/json' \
  -d '{"medidaId":"$medidaId","observacion":"Comprobar el resultado"}'
*/
export async function handler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const datos = esHttp ? JSON.parse(event.body) : event;
    const incidenciaId = esHttp
      ? Number(event.pathParameters?.incidenciaId)
      : datos.incidenciaId;
    const resultado = await crearIncidenciaMedidaService({
      ...datos,
      incidenciaId,
      medidaId: Number(datos?.medidaId)
    });
    if (!resultado) {
      return esHttp
        ? json(404, { message: 'No se encontró la incidencia o la medida correctiva' })
        : null;
    }
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
