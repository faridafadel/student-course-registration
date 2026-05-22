const API_BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const fetchCourses = () => request('/api/courses');
export const fetchRegistrations = () => request('/api/registrations');
export const fetchStats = () => request('/api/stats');
export const submitRegistration = (payload) =>
  request('/api/registrations', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
