/**
 * storage.js
 * window.CAMP_API is set in each HTML file:
 *   '/api'  → Cloudflare Pages KV function (syncs across all devices)
 *   ''      → localStorage fallback (single device)
 */
export async function sGet(key) {
  const api = window.CAMP_API;
  if (!api) {
    try { const v = localStorage.getItem('acfc-' + key); return v ? JSON.parse(v) : null; }
    catch { return null; }
  }
  try {
    const res  = await fetch(`${api}/kv/${encodeURIComponent(key)}`);
    if (!res.ok) return null;
    const text = await res.text();
    return !text || text === 'null' ? null : JSON.parse(text);
  } catch { return null; }
}

export async function sSet(key, value) {
  const api = window.CAMP_API;
  if (!api) {
    try { localStorage.setItem('acfc-' + key, JSON.stringify(value)); } catch {}
    return;
  }
  try {
    await fetch(`${api}/kv/${encodeURIComponent(key)}`, {
      method:  'PUT',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(value),
    });
  } catch {}
}
