import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext.jsx';
import { MOODS, getMood } from '../data/moods.js';
import { getProduct } from '../data/products.js';
import { generateMessage } from '../lib/generateMessage.js';
import { rupees } from '../lib/util.js';
import ProductImage from './ProductImage.jsx';

/**
 * The shop's signature feature: pick who it's for and a mood,
 * get a matching hamper and a card message written by the AI
 * (or a hand-written fallback if the AI is off or unavailable).
 */
export default function MoodFinder() {
  const { addToCart } = useStore();
  const [recipient, setRecipient] = useState('her');
  const [moodId, setMoodId] = useState('anniversary');
  const [message, setMessage] = useState('');
  const [writing, setWriting] = useState(true);
  const request = useRef(0); // ignore replies to older requests if the user clicks quickly

  const write = async (avoid) => {
    const id = ++request.current;
    setWriting(true);
    const { message: text } = await generateMessage(recipient, getMood(moodId), { avoid });
    if (id !== request.current) return;
    setMessage(text);
    setWriting(false);
  };

  useEffect(() => {
    write();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recipient, moodId]);

  const mood = getMood(moodId);
  const product = getProduct(mood.picks[recipient]);

  return (
    <section id="finder" className="band bg-butter">
      <div className="wrap">
        <h2>Tell us the mood, we'll write the note</h2>
        <p className="lead-mute">Pick who it's for and how you feel. We'll match a hamper and draft the card that goes inside.</p>

        <div className="mt-7 grid items-start gap-[clamp(24px,4vw,56px)] md:grid-cols-2">
          <div>
            <span className="text-sm font-bold">It's for</span>
            <div className="mb-6 mt-2.5 flex w-fit rounded-full border border-line bg-card p-1" role="group" aria-label="Recipient">
              {[['her', 'For her'], ['him', 'For him']].map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setRecipient(id)}
                  aria-pressed={recipient === id}
                  className={`min-h-[44px] rounded-full px-[22px] py-2.5 font-bold transition ${recipient === id ? 'bg-skin text-on' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="text-sm font-bold">The mood or occasion</div>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              {MOODS.map((m) => {
                const on = m.id === moodId;
                return (
                  <button
                    key={m.id}
                    onClick={() => setMoodId(m.id)}
                    aria-pressed={on}
                    className={`flex min-h-[56px] items-center gap-2 rounded-2xl border-[1.5px] bg-card p-2.5 text-left text-sm font-semibold transition hover:-translate-y-0.5 hover:border-pit sm:gap-3 sm:px-3.5 sm:text-base ${
                      on ? 'border-skin shadow-[inset_0_0_0_1px_var(--skin)] [background:color-mix(in_srgb,var(--flesh)_45%,var(--card))]' : 'border-line'
                    }`}
                  >
                    <i className="h-[30px] w-[30px] flex-none rounded-full" style={{ background: m.swatch }} />
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden rounded-[22px] border border-line bg-card panel-shadow md:sticky md:top-[140px]">
            <AnimatePresence mode="wait">
              <motion.div key={product.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <ProductImage product={product} className="aspect-[5/3] [&>.drawn]:h-[92%] [&>.drawn]:w-[70%]" />
              </motion.div>
            </AnimatePresence>
            <div className="px-[clamp(18px,3vw,30px)] pb-[26px] pt-6">
              <span className="note">{mood.label} · for {recipient}</span>
              <div className="mb-[18px] mt-1.5 min-h-[3.9em] font-serif text-[clamp(20px,2.2vw,24px)] leading-[1.3]" aria-live="polite">
                {writing ? (
                  <div className="grid gap-2 pt-1" aria-label="Writing your note">
                    <div className="shimmer h-5 w-full" />
                    <div className="shimmer h-5 w-4/5" />
                    <div className="shimmer h-5 w-3/5" />
                  </div>
                ) : (
                  <motion.p key={message} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
                    {message}
                  </motion.p>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-line pt-4">
                <div>
                  <h3 className="text-xl">{product.name}</h3>
                  <span className="price">
                    {rupees(product.price)}
                    {product.was && <s>{rupees(product.was)}</s>}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button className="link-btn" onClick={() => write(message)} disabled={writing}>Write another</button>
                  <button className="btn-skin" onClick={() => addToCart(product.id, message)} disabled={writing}>Add with this note</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
