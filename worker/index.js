/**
 * Worker do site (modo "Workers + static assets" do Cloudflare).
 * - /api/avaliacoes → nota do Google (mesma lógica da Pages Function)
 * - todo o resto → arquivos estáticos (index.html, css, img...)
 */
import { onRequestGet as avaliacoes } from '../functions/api/avaliacoes.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/api/avaliacoes') {
      if (request.method !== 'GET') return new Response('Method Not Allowed', { status: 405 });
      return avaliacoes({ request, env, waitUntil: (p) => ctx.waitUntil(p) });
    }

    return env.ASSETS.fetch(request);
  }
};
