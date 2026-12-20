/**
 * Cloudflare Worker entry point.
 *
 * Cloudflare's dashboard deploys this project as a Worker (not a "Pages"
 * project), and a Worker ignores the /functions folder. So this small file
 * routes the one API call to the same code in functions/api/message.js
 * (single source of truth) and lets everything else be served as the
 * website files from /dist.
 *
 * Configured in wrangler.jsonc. Only /api/* requests reach this file;
 * all other requests are answered straight from the built site.
 */
import { onRequestPost } from '../functions/api/message.js';

const json = (body, status) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === '/api/message') {
      if (request.method === 'POST') return onRequestPost({ request, env });
      return json({ error: 'Method not allowed' }, 405);
    }
    if (pathname.startsWith('/api/')) return json({ error: 'Not found' }, 404);

    return env.ASSETS.fetch(request);
  },
};
