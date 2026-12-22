// Shared by the Node server and the Cloudflare Pages Functions, so this file
// must only use web-standard APIs.
export function requiredFields(form, limits, multiline) {
  const data = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = form.get(key)?.trim();
    const controls = multiline === key ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u : /[\u0000-\u001f\u007f]/u;
    if (!value || value.length > max || controls.test(value)) return null;
    data[key] = value;
  }
  return data;
}

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(value);

const json = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

async function readBody(request, maxBytes) {
  if (Number(request.headers.get('content-length')) > maxBytes) return null;
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  for await (const chunk of request.body ?? []) {
    size += chunk.byteLength;
    if (size > maxBytes) return null;
    text += decoder.decode(chunk, { stream: true });
  }
  return text + decoder.decode();
}

// `store` is null while an application form is closed. GET tells the page
// whether the form is open; POST validates and saves one application.
export async function handleApplication(request, { messages, validate, maxBytes = 8192 }, { store, siteOrigin }) {
  if (request.method === 'GET') return json(200, { open: Boolean(store) });
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } });

  let locale = 'en';
  const respond = (status, field) => request.headers.get('accept')?.includes('application/json')
    ? json(status, { status: field })
    : new Response(messages[locale][field], {
      status,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }
    });

  if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) {
    return respond(400, 'invalid');
  }
  if (request.headers.get('sec-fetch-site') === 'cross-site' ||
      (siteOrigin && request.headers.get('origin') !== siteOrigin)) {
    return respond(403, 'invalid');
  }
  const body = await readBody(request, maxBytes);
  if (body === null) return respond(413, 'invalid');

  const form = new URLSearchParams(body);
  if (Object.hasOwn(messages, form.get('locale'))) locale = form.get('locale');
  if (!store) return respond(503, 'unavailable');
  const data = validate(form);
  const requestId = form.get('requestId');
  if (!data || form.get('consent') !== 'yes' ||
      (requestId && !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(requestId))) {
    return respond(400, 'invalid');
  }
  try {
    await store({
      ...data, locale, requestId: requestId || crypto.randomUUID(), receivedAt: new Date().toISOString()
    });
    return respond(201, 'success');
  } catch {
    console.error('The application store could not save a submission.');
    return respond(503, 'unavailable');
  }
}
