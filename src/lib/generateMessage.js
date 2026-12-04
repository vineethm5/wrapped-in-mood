import { pickFallback } from '../data/fallbackMessages.js';

/**
 * Turn the live AI on or off without touching code.
 * In a ".env" file at the project root:  VITE_ENABLE_AI=false
 * With it off, the site uses the hand-written fallback messages only,
 * which is handy (and free) while you're iterating on the design.
 */
const AI_ENABLED = import.meta.env.VITE_ENABLE_AI !== 'false';
const TIMEOUT_MS = 9000;

/**
 * generateMessage(recipient, mood)
 *
 * Asks the AI for a short, personal gift-card message.
 *  - recipient: 'her' | 'him'
 *  - mood:      a mood object from data/moods.js ({ id, label, tone, ... })
 *  - options.avoid: a message to avoid repeating (used by "write another")
 *
 * The browser never talks to OpenAI/Anthropic directly. It calls our own
 * /api/message endpoint (server/index.js), which holds the API key safely.
 * If anything goes wrong (no server, no key, timeout, bad reply) we quietly
 * fall back to a pre-written message, so the customer never sees an error.
 *
 * Returns { message: string, source: 'ai' | 'fallback' }
 */
export async function generateMessage(recipient, mood, { avoid } = {}) {
  if (AI_ENABLED) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch('./api/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipient, mood: mood.id, avoid }),
        signal: controller.signal,
      });
      if (res.ok) {
        const data = await res.json();
        const message = cleanMessage(data?.message);
        if (message) return { message, source: 'ai' };
      }
    } catch {
      // Network error, timeout, or no server: fall through to fallback.
    } finally {
      clearTimeout(timer);
    }
  }
  return { message: pickFallback(recipient, mood.id, avoid), source: 'fallback' };
}

/** Strip stray quotes / whitespace and reject anything empty or runaway-long. */
function cleanMessage(text) {
  if (typeof text !== 'string') return null;
  const t = text.trim().replace(/^["“”']+|["“”']+$/g, '').trim();
  return t.length > 10 && t.length < 400 ? t : null;
}
