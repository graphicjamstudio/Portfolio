// GET /api/leads?key=YOUR_ADMIN_KEY — your private list of everyone who left details.
// Set ADMIN_KEY as an encrypted environment variable in Cloudflare (see README).
export async function onRequestGet({ request, env }) {
  const key = new URL(request.url).searchParams.get('key') || '';
  if (!env.ADMIN_KEY || key !== env.ADMIN_KEY) return new Response('Not found', { status: 404 });
  if (!env.LEADS) return new Response('Storage not set up', { status: 503 });

  const rows = [];
  let cursor;
  do {
    const page = await env.LEADS.list({ prefix: 'lead:', cursor });
    for (const k of page.keys) {
      const v = await env.LEADS.get(k.name, 'json');
      if (v) rows.push(v);
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  rows.sort((a, b) => b.at.localeCompare(a.at));

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const html = `<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Resume downloads</title>
<style>body{font:15px/1.4 system-ui,sans-serif;margin:24px;background:#aad1d1}h1{font-size:22px}
table{border-collapse:collapse;background:#fff;border:2px solid #000;width:100%;max-width:900px}
th,td{padding:8px 12px;border-bottom:1px solid #ccc;text-align:left}th{background:#fcb743}</style>
<h1>Resume downloads — ${rows.length} with details</h1>
<table><tr><th>When</th><th>Name</th><th>Email / phone</th><th>Country</th></tr>
${rows.map(r => `<tr><td>${esc(new Date(r.at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }))}</td><td>${esc(r.name)}</td><td>${esc(r.contact)}</td><td>${esc(r.country)}</td></tr>`).join('')}
</table>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
