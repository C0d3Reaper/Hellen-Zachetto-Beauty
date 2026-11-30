/**
 * GET /api/avaliacoes
 * Busca nota e quantidade de avaliações do perfil no Google (Places API New)
 * e devolve { rating, count, url }. A chave fica só no servidor (variável de ambiente).
 *
 * Variáveis no Cloudflare (Configurações → Variáveis e segredos):
 *   GOOGLE_PLACES_API_KEY  (tipo Secret)
 *   GOOGLE_PLACE_ID        (ex.: ChIJ...)
 *
 * Cache: o resultado fica guardado por 24h no cache da Cloudflare, então o Google
 * é consultado no máximo algumas vezes por dia (bem dentro da cota grátis).
 * Atenção: o cache da Cloudflare só funciona no domínio próprio, não no *.workers.dev / *.pages.dev.
 */
const UM_DIA = 60 * 60 * 24;

export async function onRequestGet(context) {
  const { env, request } = context;
  if (!env.GOOGLE_PLACES_API_KEY || !env.GOOGLE_PLACE_ID) {
    return json({ error: 'nao_configurado' }, 503, 300);
  }

  const cache = caches.default;
  const cacheKey = new Request(new URL('/api/avaliacoes', request.url).toString(), { method: 'GET' });
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  let res;
  try {
    res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(env.GOOGLE_PLACE_ID)}`, {
      headers: {
        'X-Goog-Api-Key': env.GOOGLE_PLACES_API_KEY,
        // Pede só os 3 campos usados, para não pagar por dados que não usa
        'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri'
      }
    });
  } catch (e) {
    return json({ error: 'falha_rede' }, 502, 300);
  }
  if (!res.ok) return json({ error: 'google_' + res.status }, 502, 300);

  const place = await res.json();
  const response = json({
    rating: place.rating ?? null,
    count: place.userRatingCount ?? 0,
    url: place.googleMapsUri ?? null
  }, 200, UM_DIA);

  context.waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}

function json(body, status, maxAge) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': `public, max-age=${maxAge}`
    }
  });
}
