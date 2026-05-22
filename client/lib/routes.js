import {
  getCourses,
  getRegistrations,
  getStats,
  createRegistration,
  validateRegistration,
} from './store.js';

export async function handleRoute(method, pathname, body) {
  if (pathname === '/api/health' && method === 'GET') {
    return { status: 200, body: { status: 'ok', timestamp: new Date().toISOString() } };
  }

  if (pathname === '/api/courses' && method === 'GET') {
    return { status: 200, body: getCourses() };
  }

  if (pathname === '/api/stats' && method === 'GET') {
    return { status: 200, body: getStats() };
  }

  if (pathname === '/api/registrations' && method === 'GET') {
    return { status: 200, body: getRegistrations() };
  }

  if (pathname === '/api/registrations' && method === 'POST') {
    const errors = validateRegistration(body);
    if (errors.length > 0) {
      return { status: 400, body: { error: errors.join(' ') } };
    }

    try {
      const registration = createRegistration(body);
      return {
        status: 201,
        body: {
          message: 'Registration submitted successfully.',
          registration,
        },
      };
    } catch (err) {
      return { status: 400, body: { error: err.message } };
    }
  }

  return { status: 404, body: { error: 'Not found' } };
}
