/*
curl -i -X POST "URL_DE_TU_API/obras" \
  -H 'Content-Type: application/json' \
  -d '{"nombre":"Reforma de la plaza","presupuestoEuros":15000}'
*/
import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearObraService } from './service.mjs';

export async function handler(event) {
  try {
    const { nombre, presupuestoEuros } = JSON.parse(event.body);
    const obra = await crearObraService(nombre, presupuestoEuros);
    return json(201, obra);
  } catch (error) {
    return responderErrorHttp(error);
  }
}