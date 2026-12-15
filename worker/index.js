// The site's backend on Cloudflare. Everything is served as static files from dist/, except
// /api/* addresses, which come here first (see "run_worker_first" in wrangler.jsonc).
//
// POST /api/contact: the contact form (src/pages/contact.astro). Checks the message and emails it
// from enquiries@skauden.com to the inbox in the secret CONTACT_TO, with the visitor's address as
// "reply to". Needs in Cloudflare:
// - Email Service sending turned on for skauden.com (Compute > Email Service > Email Sending),
// - the secret CONTACT_TO (Worker > Settings > Variables and Secrets): a verified destination
//   address (Email Routing > Destination addresses). It is kept out of the code on purpose.
// Bindings CONTACT_EMAIL and CONTACT_LIMIT are in wrangler.jsonc.
import { services } from '../src/data/services.ts';

const FROM = { name: 'Skauden website', email: 'enquiries@skauden.com' };

// Project types the form may send (the value of the "Project type" list).
const types = new Map(services.map(({ id, title }) => [id, title]));
types.set('', 'Not sure yet');
types.set('other', 'Something else');

const reply = (status, headers = {}) =>
  Response.json({ ok: status === 200 }, { status, headers: { 'Cache-Control': 'no-store', ...headers } });

// One line of text: a string, not too long, no line breaks or other control characters.
const oneLine = (v, max) => typeof v === 'string' && v.length <= max && !/[\u0000-\u001f\u007f]/.test(v);

// Reads the form (JSON, at most 8 KB) and returns clean fields, or null if anything is off.
async function readForm(request) {
  if (!request.body) return null;
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let json = '';
  for await (const chunk of request.body) {
    size += chunk.byteLength;
    if (size > 8192) return null;
    json += decoder.decode(chunk, { stream: true });
  }
  const f = JSON.parse(json + decoder.decode());
  if (!f || typeof f !== 'object') return null;
  // The hidden "company" field is only ever filled in by bots.
  if (f.company) return { bot: true };
  const ok =
    oneLine(f.name, 70) && f.name.trim() &&
    oneLine(f.email, 120) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email) &&
    oneLine(f.budget ?? '', 60) &&
    types.has(f.type ?? '') &&
    typeof f.message === 'string' && f.message.trim() && f.message.length <= 2000;
  if (!ok) return null;
  return {
    name: f.name.trim(),
    email: f.email.trim(),
    type: types.get(f.type ?? ''),
    budget: (f.budget ?? '').trim() || 'Not given',
    message: f.message.trim(),
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    if (url.pathname !== '/api/contact') return reply(404);
    if (request.method !== 'POST') return reply(405, { Allow: 'POST' });
    // Only from this site's own pages, and only JSON.
    if (request.headers.get('Origin') !== url.origin) return reply(403);
    if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') return reply(415);

    try {
      // At most a few messages a minute from the same visitor.
      const { success } = await env.CONTACT_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
      if (!success) return reply(429, { 'Retry-After': '60' });

      const form = await readForm(request).catch(() => null);
      if (!form) return reply(400);
      // Pretend it worked, so bots don't learn anything.
      if (form.bot) return reply(200);

      // Not set up yet: say so in the log, and the page offers the plain email address.
      if (!env.CONTACT_TO) {
        console.error('contact form: the CONTACT_TO secret is not set');
        return reply(503);
      }
      const result = await env.CONTACT_EMAIL.send({
        from: FROM,
        to: env.CONTACT_TO,
        replyTo: { name: form.name, email: form.email },
        subject: `New message from ${form.name} — ${form.type}`,
        text: [
          `Name: ${form.name}`,
          `Email: ${form.email}`,
          `Project type: ${form.type}`,
          `Budget: ${form.budget}`,
          '',
          form.message,
          '',
          '— Sent from the contact form on skauden.com',
        ].join('\n'),
      });
      return reply(result?.messageId ? 200 : 502);
    } catch (err) {
      // Log only the error code, never the visitor's details.
      console.error('contact form:', err?.code ?? err?.name ?? 'error');
      return reply(503);
    }
  },
};
