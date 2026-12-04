import { SAME_DAY_CUTOFF_HOUR } from '../data/site.js';

/** ₹2,499 (Indian digit grouping). */
export const rupees = (n) => '₹' + n.toLocaleString('en-IN');

/** Read/write JSON in localStorage without ever throwing (private mode, full disk…). */
export const storage = {
  get(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return v ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore */
    }
  },
};

/** Time left before the same-day cutoff, like "3h 20m", or null once it has passed. */
export function timeToCutoff(now = new Date()) {
  const cut = new Date(now);
  cut.setHours(SAME_DAY_CUTOFF_HOUR, 0, 0, 0);
  const mins = Math.round((cut - now) / 60000);
  return mins > 0 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : null;
}

/** Indian pincode: 6 digits, not starting with 0. */
export const isPincode = (v) => /^[1-9]\d{5}$/.test(v);
