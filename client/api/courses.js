import { handleRoute } from '../lib/routes.js';
import { sendJson } from '../lib/http.js';

export default async function handler(req, res) {
  const result = await handleRoute(req.method, '/api/courses', null);
  sendJson(res, result.status, result.body);
}
