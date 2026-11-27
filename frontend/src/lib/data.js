export function safeRead(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
}

export const structureDefaults = {
  array: [12, 28, 7, 19],
  'linked-list': [12, 28, 7, 19],
  stack: [8, 16, 24],
  queue: [14, 21, 35],
  tree: null,
  graph: { A: ['B', 'C'], B: ['A', 'D'], C: ['A', 'D'], D: ['B', 'C'] },
};

