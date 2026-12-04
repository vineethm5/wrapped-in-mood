/**
 * Wrapped in Mood · tiny API server
 *
 * Why this exists: an AI API key must never be shipped to the browser
 * (anyone could copy it from DevTools). So the website calls POST /api/message
 * here, and this server calls Anthropic or OpenAI with the key from .env.
 *
 * In development, Vite forwards /api/* to this server (see vite.config.js).
 * In production, `npm run build && npm start` serves the built site AND the
 * API from this one server.
 */
import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MOODS } from '../src/data/moods.js';

const app = express();
app.use(express.json({ limit: '10kb' }));

const PORT = Number(process.env.PORT) || 8787;
const PROVIDER = (process.env.AI_PROVIDER || 'anthropic').toLowerCase();

/* ── The brand voice ─────────────────────────────────────────── */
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

/* ── Provider calls ──────────────────────────────────────────── */
async function callAnthropic(system, user) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5',
      max_tokens: 200,
      system,
      messages: [{ role: 'user', content: user }],
    }),
  });
  if (!res.ok) throw new Error(`Anthropic ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data?.content?.find((b) => b.type === 'text')?.text;
}

async function callOpenAI(system, user) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      max_tokens: 200,
      temperature: 0.9,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    }),
  });
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content;
}

/* ── Very small rate limit: 20 messages per minute per visitor ─ */
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 20;
}

/* ── Route ───────────────────────────────────────────────────── */
app.post('/api/message', async (req, res) => {
  const { recipient, mood: moodId, avoid } = req.body || {};
  const mood = MOODS.find((m) => m.id === moodId);

  if (!['her', 'him'].includes(recipient) || !mood) {
    return res.status(400).json({ error: 'Invalid recipient or mood' });
  }
  if (rateLimited(req.ip)) return res.status(429).json({ error: 'Slow down a little' });

  const key = PROVIDER === 'openai' ? process.env.OPENAI_API_KEY : process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(503).json({ error: 'AI key not configured' }); // site uses fallback

  try {
    const user = buildUserPrompt({ recipient, mood, avoid: typeof avoid === 'string' ? avoid.slice(0, 300) : '' });
    const text = PROVIDER === 'openai' ? await callOpenAI(SYSTEM_PROMPT, user) : await callAnthropic(SYSTEM_PROMPT, user);
    if (!text) throw new Error('Empty reply');
    res.json({ message: text.trim() });
  } catch (err) {
    console.error('[ai]', err.message);
    res.status(502).json({ error: 'AI unavailable' }); // site uses fallback
  }
});

/* ── Production: serve the built site ────────────────────────── */
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
app.use(express.static(dist));
app.get(/^(?!\/api\/).*/,(_req, res, next) => res.sendFile(path.join(dist, 'index.html'), (e) => e && next()));

app.listen(PORT, () => {
  const keyed = PROVIDER === 'openai' ? !!process.env.OPENAI_API_KEY : !!process.env.ANTHROPIC_API_KEY;
  console.log(`✦ API ready on http://localhost:${PORT}  (provider: ${PROVIDER}, key ${keyed ? 'found' : 'MISSING: using fallback messages'})`);
});
