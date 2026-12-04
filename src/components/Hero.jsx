import { useEffect, useState } from 'react';
import { BRAND } from '../data/site.js';
import { DRAW, flame } from '../lib/art.js';
import { timeToCutoff } from '../lib/util.js';

/** Drawn still-life: a hamper under an arch, a candle and an avocado half, with drifting petals. */
const PETALS = [[60, 90, '#F4B6B0'], [560, 70, '#DDE7A6'], [600, 220, '#F4B6B0'], [120, 230, '#F2C14E'], [470, 40, '#F9D3CC'], [300, 30, '#DDE7A6']];
const SCENE = `<path d="M150 500V210a170 170 0 0 1 340 0v290z" fill="#3D5722"/><path d="M190 500V220a130 130 0 0 1 260 0v280z" fill="#4B6A2A" opacity=".6"/>
<g transform="translate(150 118) scale(2.05)">${DRAW.basket({ f1: '#F4B6B0', f2: '#C44D56', f3: '#FFFFFF', rib: '#7A4A28', bottle: '#1F2D10' }, false)}</g>
<ellipse cx="320" cy="438" rx="150" ry="10" fill="#000" opacity=".2"/>
<g transform="translate(470 330)"><ellipse cx="50" cy="108" rx="58" ry="6" fill="#000" opacity=".2"/><path d="M50 0C80 0 98 40 100 64S90 108 50 108 0 88 0 64 20 0 50 0z" fill="#2B3F14"/><path d="M50 10C74 10 88 44 90 64S82 98 50 98 10 84 10 64 26 10 50 10z" fill="#D7E39A"/><path d="M50 22C68 22 80 48 82 64" stroke="#EEF3C4" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="50" cy="68" r="20" fill="#7A4A28"/><circle cx="43" cy="61" r="5" fill="#A8744A"/></g>
<g transform="translate(40 300) scale(.95)"><rect x="20" y="40" width="70" height="100" rx="12" fill="#F5ECD8"/><rect x="20" y="78" width="70" height="30" fill="#7A4A28"/><rect x="53" y="22" width="4" height="18" fill="#222"/>${flame(55, 22)}<path d="M66 40h24v100H66z" fill="#000" opacity=".08"/></g>
${PETALS.map(([x, y, c], i) => `<ellipse class="drift" style="animation-delay:-${i * 1.5}s" cx="${x}" cy="${y}" rx="7" ry="11" fill="${c}" opacity=".85"/>`).join('')}`;

export default function Hero() {
  const [left, setLeft] = useState(timeToCutoff());
  useEffect(() => {
    const t = setInterval(() => setLeft(timeToCutoff()), 30000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden bg-skin text-on">
      <div className="mx-auto grid max-w-site items-center gap-6 px-[max(5vw,16px)] pt-[clamp(28px,4vw,56px)] md:grid-cols-[5fr_7fr]">
        <div>
          <h1 className="mb-[18px] text-[clamp(38px,5.2vw,64px)]">Gifts that say what you feel</h1>
          <p className="mb-[26px] max-w-[30em] text-lg text-[#D5DDB6]">
            Hampers, flowers and cakes put together by hand for the person you love, chosen by how you feel today.
          </p>
          <div className="mb-7 flex flex-wrap gap-3">
            <a className="btn-flesh" href="#finder">Find a gift by mood</a>
            <button className="btn-ghost" onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}>Shop same-day</button>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-[#C9D3A6] md:pb-9">
            <span><b className="block text-[17px] text-on">{left ?? 'Tomorrow'}</b>{left ? 'left for same-day' : 'next same-day slot'}</span>
            <span><b className="block text-[17px] text-on">11 PM–midnight</b>midnight slot</span>
            <span><b className="block text-[17px] text-on">Handwritten</b>note in every box</span>
          </div>
        </div>

        <div className="relative -mx-[max(5vw,16px)] min-h-[320px] self-end md:mx-0 md:min-h-[440px]" aria-hidden="true">
          {BRAND.heroPhoto ? (
            <img src={BRAND.heroPhoto} alt="" className="absolute inset-0 h-full w-full rounded-t-[200px] object-cover" />
          ) : (
            <svg viewBox="0 0 640 500" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full" dangerouslySetInnerHTML={{ __html: SCENE }} />
          )}
        </div>
      </div>
    </section>
  );
}
