/**
 * Wrapped in Mood · gift-note API for Cloudflare Pages.
 *
 * This is the Cloudflare version of the POST /api/message route in
 * server/index.js. Cloudflare Pages automatically serves any file inside
 * /functions as an API: this file answers  POST /api/message.
 *
 * Keep SYSTEM_PROMPT and buildUserPrompt in sync with server/index.js if you
 * change the brand voice (server/index.js is only used on your own computer now).
 *
 * Secrets (ANTHROPIC_API_KEY, OPENAI_API_KEY, AI_PROVIDER, ...) are set in the
 * Cloudflare dashboard: Pages project → Settings → Variables and Secrets.
 * For local testing with `npm run cf:dev`, put them in a .dev.vars file.
 */
import { MOODS } from '../../src/data/moods.js';

/* ── The brand voice (same as server/index.js) ───────────────── */
const SYSTEM_PROMPT = `You write the handwritten note tucked inside a luxury gift hamper from a boutique called "Wrapped in Mood".
The note is from one partner to the other in a romantic relationship.
Voice: warm, intimate, elegant and sincere, like a beautifully written love letter, never cheesy or generic.
Rules:
- 2 to 3 short sentences, 45 words maximum.
- First person, speaking directly to the partner ("you").
- No names, no emojis, no hashtags, no quotation marks, no sign-off.
- Avoid clichés like "my everything" or "words can't express".
- Return only the message text.`;

function buildUserPrompt({ recipient, mood, avoid }) {
  const who = recipient === 'her' ? 'her (a woman)' : 'him (a man)';
  return [
    `Write the gift note for ${who}.`,
    `Occasion / mood: ${mood.label}: ${mood.sub}.`,
    `Tone: ${mood.tone}.`,
    avoid ? `Write something clearly different from: "${avoid}"` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

/* ── Provider calls ──────────────────────────────────────────── */
async function callAnthropic(env, system, user) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: env.ANTHROPIC_MODEL || 'claude-sonnet-5-5',
      max_tokens: 200,
      system,
      messages: [{ role: 'user', content: user }],
    }),
  });
  if (!res.ok) throw new Error(`Anthropic ${res.status}`);
  const data = await res.json();
  return data?.content?.find((b) => b.type === 'text')?.text;
}

async function callOpenAI(env, system, user) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: env.OPENAI_MODEL || 'gpt-4o-mini',
      max_tokens: 200,
      temperature: 0.9,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    }),
  });
  if (!res.ok) throw new Error(`OpenAI ${res.status}`);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content;
}

/* ── Route: POST /api/message ────────────────────────────────── */
export async function onRequestPost({ request, env }) {
  const raw = await request.text();
  if (raw.length > 10_000) return json({ error: 'Request too large' }, 413);

  let body = {};
  try { body = JSON.parse(raw); } catch { /* treated as empty below */ }
  const { recipient, mood: moodId, avoid } = body || {};
  const mood = MOODS.find((m) => m.id === moodId);

  if (!['her', 'him'].includes(recipient) || !mood) {
    return json({ error: 'Invalid recipient or mood' }, 400);
  }

  const provider = (env.AI_PROVIDER || 'anthropic').toLowerCase();
  const key = provider === 'openai' ? env.OPENAI_API_KEY : env.ANTHROPIC_API_KEY;
  if (!key) return json({ error: 'AI key not configured' }, 503); // site uses fallback

  try {
    const user = buildUserPrompt({ recipient, mood, avoid: typeof avoid === 'string' ? avoid.slice(0, 300) : '' });
    const text = provider === 'openai'
      ? await callOpenAI(env, SYSTEM_PROMPT, user)
      : await callAnthropic(env, SYSTEM_PROMPT, user);
    if (!text) throw new Error('Empty reply');
    return json({ message: text.trim() });
  } catch (err) {
    console.error('[ai]', err.message);
    return json({ error: 'AI unavailable' }, 502); // site uses fallback
  }
}

// Anything other than POST gets a clear 405 instead of the site's home page.
export const onRequest = () => json({ error: 'Method not allowed' }, 405);
