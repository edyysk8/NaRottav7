const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:10000';

export async function api<T = any>(path: string, options: RequestInit = {}) {
  const token = localStorage.getItem('narotta_token');
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new Error(typeof data === 'object' && data?.message ? data.message : `Erro ${response.status}`);
  }

  return data as T;
}
