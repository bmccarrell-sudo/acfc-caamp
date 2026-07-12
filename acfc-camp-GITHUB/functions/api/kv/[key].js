/**
 * Cloudflare Pages Function — handles KV reads and writes
 * Route: /api/kv/:key (GET, PUT, DELETE)
 * Binding: CAMP_KV (configured in Cloudflare Pages → Settings → Functions)
 */
const H = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
  'Access-Control-Allow-Origin': '*',
};

export async function onRequestGet({ params, env }) {
  try {
    const key = decodeURIComponent(params.key);
    const val = await env.CAMP_KV.get(key);
    return new Response(val ?? 'null', { headers: H });
  } catch { return new Response('null', { status: 500, headers: H }); }
}

export async function onRequestPut({ params, request, env }) {
  try {
    const key = decodeURIComponent(params.key);
    await env.CAMP_KV.put(key, await request.text());
    return new Response('{"ok":true}', { headers: H });
  } catch { return new Response('{"ok":false}', { status: 500, headers: H }); }
}

export async function onRequestDelete({ params, env }) {
  try {
    const key = decodeURIComponent(params.key);
    await env.CAMP_KV.delete(key);
    return new Response('{"ok":true}', { headers: H });
  } catch { return new Response('{"ok":false}', { status: 500, headers: H }); }
}

export async function onRequestOptions() {
  return new Response(null, { headers: H });
}
