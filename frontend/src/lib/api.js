const API_BASE = (import.meta.env.VITE_API_BASE || '').replace(/\/$/, '');

export async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  let payload;
  try { payload = await response.json(); }
  catch { payload = { detail: `The server returned HTTP ${response.status}.` }; }
  if (!response.ok) {
    const message = typeof payload.detail === 'string'
      ? payload.detail
      : (payload.detail?.[0]?.msg || payload.error || `Request failed (${response.status}).`);
    throw new Error(message);
  }
  return payload;
}

export const algorithmNames = {
  bubble: 'Bubble sort', selection: 'Selection sort', merge: 'Merge sort', quick: 'Quick sort',
  linear: 'Linear search', binary: 'Binary search',
};
