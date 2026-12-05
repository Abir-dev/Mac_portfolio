const resolveApiBaseUrl = () => {
  const raw = (import.meta.env.VITE_API_URL || '/api').trim().replace(/\/+$/, '');
  if (raw === '/api' || raw.endsWith('/api')) return raw;
  return `${raw}/api`;
};

const API_BASE_URL = resolveApiBaseUrl();
const TOKEN_STORAGE_KEY = 'portfolio_admin_jwt';

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
}

async function request(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  let payload = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    payload = await response.json();
  }

  if (!response.ok) {
    const firstDetail = payload?.details?.[0]?.message;
    const error = new Error(firstDetail || payload?.message || `Request failed (${response.status})`);
    error.status = response.status;
    error.details = payload?.details || null;
    throw error;
  }

  return payload;
}

export const healthApi = {
  check: () => request('/health'),
};

export const authApi = {
  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
  logout: () =>
    request('/auth/logout', {
      method: 'POST',
    }),
  me: () => request('/auth/me'),
  changePassword: (passwords) =>
    request('/auth/password', {
      method: 'PATCH',
      body: JSON.stringify(passwords),
    }),
};

export const projectApi = {
  getPublicProjects: () => request('/projects'),
  getAdminProjects: () => request('/projects/admin'),
  getProjectByIdOrSlug: (idOrSlug) => request(`/projects/${idOrSlug}`),
  createProject: (data) =>
    request('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateProject: (id, data) =>
    request(`/projects/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  deleteProject: (id) =>
    request(`/projects/${id}`, {
      method: 'DELETE',
    }),
};
