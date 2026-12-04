import { useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import { PRODUCTS } from '../data/products.js';
import { BRAND, FAQS, WHO } from '../data/site.js';
import { rupees, storage } from '../lib/util.js';
import ProductImage from './ProductImage.jsx';

/* ── Gifts for everyone (relationship tiles) ─────────────────── */
export function WhoSection() {
  const { browse } = useStore();
  return (
    <section className="band pt-0">
      <div className="wrap">
        <h2>Gifts for everyone</h2>
        <p className="lead-mute">Not for a partner this time? Start with who they are.</p>
        <div className="mt-[26px] grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {WHO.map((w, i) => {
            const items = PRODUCTS.filter((p) => p.forWho.includes(w.id));
            const shown = items[i % items.length];
            return (
              <button key={w.id} onClick={() => browse({ who: w.id, category: 'all' })} className="rounded-[18px] border border-line bg-card px-3 pb-3.5 pt-4 text-center font-bold transition hover:-translate-y-1 hover:border-pit">
                <ProductImage product={{ ...shown, tint: 'transparent' }} className="mb-2 h-[84px] [&>.drawn]:h-full [&>.drawn]:w-full" />
                {w.label}
                <small className="block text-[13px] font-medium text-mute">
                  {items.length} gifts from {rupees(Math.min(...items.map((p) => p.price)))}
                </small>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Delivery promises ───────────────────────────────────────── */
const DELIVERY = [
  { title: 'Same day', body: <>Order by <b>4 PM</b> and it reaches them by 9 PM, in serviceable cities.</>, icon: <><circle cx="28" cy="28" r="11" fill="#DDE7A6" /><g stroke="#DDE7A6" strokeWidth="3" strokeLinecap="round"><path d="M28 6v6M28 44v6M6 28h6M44 28h6M12 12l4 4M40 40l4 4M12 44l4-4M40 16l4-4" /></g></> },
  { title: 'Midnight', body: <>At their door between <b>11 PM and 11:59 PM</b>, so it's the first thing on the day.</>, icon: <><path d="M36 8a20 20 0 1 0 12 30A16 16 0 0 1 36 8z" fill="#DDE7A6" /><circle cx="42" cy="14" r="2" fill="#F2F5DE" /><circle cx="48" cy="24" r="1.5" fill="#F2F5DE" /></> },
  { title: 'Fixed time', body: <>Choose a <b>2-hour slot</b> for surprises timed to the minute.</>, icon: <><circle cx="28" cy="28" r="20" fill="none" stroke="#DDE7A6" strokeWidth="3.5" /><path d="M28 16v13l8 5" fill="none" stroke="#DDE7A6" strokeWidth="3.5" strokeLinecap="round" /></> },
];
export function DeliverySection() {
  return (
    <section className="band bg-skin text-on">
      <div className="wrap">
        <h2>Delivered when it matters</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {DELIVERY.map((d) => (
            <div key={d.title} className="rounded-[20px] bg-skin2 p-6">
              <svg viewBox="0 0 56 56" className="mb-3.5 h-14 w-14" aria-hidden="true">{d.icon}</svg>
              <h3 className="text-xl">{d.title}</h3>
              <p className="mt-2 text-[15px] text-[#CBD5A8] [&_b]:whitespace-nowrap [&_b]:text-[#DDE7A6]">{d.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Date reminders (saved in the browser for now) ───────────── */
export function Reminders() {
  const { notify } = useStore();
  const [list, setList] = useState(() => storage.get('wim-rem', [{ name: 'Ananya', type: 'Birthday', date: '2027-01-14' }]));
  const [form, setForm] = useState({ name: '', type: 'Birthday', date: '' });

  const save = (e) => {
    e.preventDefault();
    const next = [...list, { ...form, name: form.name.trim() }];
    setList(next);
    storage.set('wim-rem', next);
    setForm({ name: '', type: 'Birthday', date: '' });
    notify('Reminder saved');
  };
  const sorted = [...list].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <section className="band">
      <div className="wrap grid items-center gap-[clamp(24px,4vw,56px)] md:grid-cols-2">
        <div>
          <h2>Never miss a date again</h2>
          <p className="mt-3 max-w-[34em] text-mute">Save birthdays and anniversaries. We'll nudge you a week ahead with ideas that suit them.</p>
          <ul className="mt-5 grid gap-2">
            {sorted.map((r, i) => (
              <li key={i} className="flex justify-between gap-2.5 rounded-xl bg-card px-3.5 py-2.5 text-sm">
                <span><b>{r.name}</b> · {r.type}</span>
                <span className="whitespace-nowrap">{new Date(r.date + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={save} className="grid gap-3.5 rounded-[22px] bg-butter p-[clamp(20px,3vw,32px)]">
          <label className="grid gap-1.5 text-sm font-bold">
            Whose date is it?
            <input className="field" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Ananya" />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-bold">
              Occasion
              <select className="field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option>Birthday</option><option>Anniversary</option><option>Other</option>
              </select>
            </label>
            <label className="grid gap-1.5 text-sm font-bold">
              Date
              <input className="field" type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </label>
          </div>
          <button className="btn-skin">Save reminder</button>
          {/* TODO: send reminders by email/WhatsApp once accounts exist. */}
          <p className="note">Saved in this browser for now.</p>
        </form>
      </div>
    </section>
  );
}

/* ── Trust badges ────────────────────────────────────────────── */
export function TrustRow() {
  const items = [
    ['Secure payments', 'UPI, cards, net banking', <><rect x="7" y="15" width="22" height="16" rx="3" fill="#DDE7A6" /><path d="M12 15v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#2F4419" strokeWidth="2.5" /></>],
    ['Fresh guarantee', 'Flowers replaced if they arrive tired', <><path d="M18 31C8 24 6 16 9 9c5 0 8 3 9 7 1-4 4-7 9-7 3 7 1 15-9 22z" fill="#DDE7A6" /><path d="M18 16v15" stroke="#2F4419" strokeWidth="2.5" /></>],
    ['Handwritten notes', 'Your message, in ink', <><rect x="5" y="10" width="26" height="18" rx="3" fill="#DDE7A6" /><path d="m5 12 13 9 13-9" fill="none" stroke="#2F4419" strokeWidth="2.5" /></>],
    [`Help, ${BRAND.supportHours}`, BRAND.phone, <><circle cx="18" cy="18" r="13" fill="#DDE7A6" /><path d="M13 14a5 5 0 1 1 7 4.6c-1.3.6-2 1.4-2 2.9" fill="none" stroke="#2F4419" strokeWidth="2.5" strokeLinecap="round" /><circle cx="18" cy="26" r="1.6" fill="#2F4419" /></>],
  ];
  return (
    <section className="band pt-0">
      <div className="wrap grid gap-5 border-y border-line py-7 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([t, s, icon]) => (
          <div key={t} className="flex items-start gap-3 text-sm text-mute">
            <svg viewBox="0 0 36 36" className="h-9 w-9 flex-none" aria-hidden="true">{icon}</svg>
            <span><b className="block text-[15px] text-ink">{t}</b><span className="whitespace-nowrap">{s}</span></span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── FAQ ─────────────────────────────────────────────────────── */
export function Faq() {
  return (
    <section className="band pt-0">
      <div className="wrap grid gap-[clamp(24px,4vw,56px)] md:grid-cols-[1fr_2fr]">
        <div>
          <h2>Questions, answered</h2>
          <p className="mt-3 text-mute">Anything else? Write to {BRAND.email}</p>
        </div>
        <div>
          {FAQS.map(([q, a], i) => (
            <details key={q} open={i === 0} className="border-b border-line py-1.5">
              <summary className="flex cursor-pointer justify-between gap-3 py-3.5 font-bold">{q}</summary>
              <p className="max-w-[62ch] pb-3.5 text-mute">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
