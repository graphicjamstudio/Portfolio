// GET /api/weather — current weather for the visitor's approximate location.
// Cloudflare adds the visitor's city/coordinates to every request (request.cf), so no
// location pop-up is needed. Coordinates are rounded (~10 km) and nothing is stored.
const FALLBACK = { city: 'Bangalore', lat: 12.97, lon: 77.59 };

export async function onRequestGet({ request }) {
  const cf = request.cf || {};
  let lat = parseFloat(cf.latitude), lon = parseFloat(cf.longitude), city = cf.city || '';
  if (!isFinite(lat) || !isFinite(lon)) ({ lat, lon, city } = FALLBACK);
  lat = Math.round(lat * 10) / 10;
  lon = Math.round(lon * 10) / 10;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day&timezone=auto`;
  try {
    const r = await fetch(url, { cf: { cacheTtl: 600, cacheEverything: true } });
    if (!r.ok) throw new Error('upstream ' + r.status);
    const cur = (await r.json()).current || {};
    if (typeof cur.temperature_2m !== 'number') throw new Error('no data');
    return Response.json(
      { city: city || 'Your area', temp: cur.temperature_2m, code: cur.weather_code, day: !!cur.is_day },
      { headers: { 'Cache-Control': 'private, max-age=600' } }
    );
  } catch (e) {
    return new Response('Weather unavailable', { status: 502 });
  }
}
