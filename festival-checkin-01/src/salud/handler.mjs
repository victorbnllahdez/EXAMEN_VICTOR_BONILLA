import { json } from '../http/respuesta.mjs';

export async function handler() {
  return json(200, { estado: 'ok' });
}
