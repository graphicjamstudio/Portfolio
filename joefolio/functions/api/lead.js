// POST /api/lead — saves the optional name + email/phone from the resume download form.
// Runs as a Cloudflare Pages Function. Needs a KV namespace bound as LEADS (see README).
export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return new Response('Bad request', { status: 400 }); }

  const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
  const name = clean(body.name, 80);
  const contact = clean(body.contact, 120);
  if (!name && !contact) return new Response(null, { status: 204 });

  const at = new Date().toISOString();
  const record = { name, contact, file: clean(body.file, 60), at, country: request.cf?.country || '' };

  if (!env.LEADS) return new Response('Storage not set up', { status: 503 });
  await env.LEADS.put(`lead:${at}:${crypto.randomUUID().slice(0, 8)}`, JSON.stringify(record));
  return Response.json({ ok: true });
}
