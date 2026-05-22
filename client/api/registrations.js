import { handleRoute } from '../lib/routes.js';
import { sendJson, readJsonBody } from '../lib/http.js';

export default async function handler(req, res) {
  const body = req.method === 'POST' ? await readJsonBody(req) : null;
  const result = await handleRoute(req.method, '/api/registrations', body);
  sendJson(res, result.status, result.body);
}
