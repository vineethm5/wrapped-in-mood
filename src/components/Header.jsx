import { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import { BRAND, CATEGORIES } from '../data/site.js';
import { isPincode, timeToCutoff } from '../lib/util.js';
import { BagIcon, HeartIcon, LogoMark, PinIcon, SearchIcon } from './Icons.jsx';

/** Announcement strip + sticky header (logo, delivery pincode, search, wishlist, cart) + category bar. */
export default function Header() {
  const { count, wishlist, setCartOpen, filters, setFilters, browse, notify } = useStore();

  const showWishlist = () => {
    if (!wishlist.length) return notify('Tap the heart on any gift to save it');
    browse({ category: 'all', who: null, query: '', wishlistOnly: true });
  };

  return (
    <>
      {/* <div className="bg-pit px-4 py-2 text-center text-sm text-[#FFF8EE]">
        Same-day delivery on orders placed <b className="whitespace-nowrap">before 4 PM</b> · Midnight delivery on most hampers
      </div> */}

      <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="relative mx-auto flex max-w-site flex-wrap items-center gap-3.5 px-[max(5vw,16px)] py-3">
          <a href="#top" className="flex items-center gap-2 whitespace-nowrap font-serif text-[22px] font-semibold no-underline" aria-label={`${BRAND.name} home`}>
            <LogoMark /> {BRAND.name}
          </a>

          <LocationPicker />

          <label className="order-4 flex min-h-[44px] flex-[1_1_100%] items-center gap-2 rounded-full border border-line bg-card px-4 sm:order-none sm:flex-[1_1_260px]">
            <SearchIcon />
            <input
              type="search"
              value={filters.query}
              onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value, wishlistOnly: false }))}
              onKeyDown={(e) => e.key === 'Enter' && browse({})}
              placeholder="Search hampers, roses, cakes…"
              aria-label="Search gifts"
              className="w-full border-0 bg-transparent py-2.5 text-base outline-none"
            />
          </label>

          <div className="ml-auto flex gap-1">
            <button className="icon-btn" onClick={showWishlist} aria-label={`Wishlist, ${wishlist.length} saved`}>
              <HeartIcon />
              {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
            </button>
            <button className="icon-btn" onClick={() => setCartOpen(true)} aria-label={`Basket, ${count} items`}>
              <BagIcon />
              {count > 0 && <span className="badge">{count}</span>}
            </button>
          </div>
        </div>

        <nav className="no-scrollbar mx-auto flex max-w-site gap-1.5 overflow-x-auto px-[max(5vw,16px)] pb-2.5" aria-label="Categories">
          {CATEGORIES.map((c) => {
            const on = filters.category === c.id && !filters.who && !filters.wishlistOnly;
            return (
              <button
                key={c.id}
                onClick={() => browse({ category: c.id, who: null })}
                className={`min-h-[40px] flex-none whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition ${on ? 'bg-skin text-on' : 'text-mute hover:bg-butter hover:text-ink'}`}
              >
                {c.label}
              </button>
            );
          })}
        </nav>
      </header>
    </>
  );
}

/** "Deliver to" button with a pincode check popover. */
function LocationPicker() {
  const { pincode, setPincode } = useStore();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(pincode);
  const [result, setResult] = useState(null);
  const box = useRef(null);
  const input = useRef(null);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const close = (e) => !box.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  const check = (e) => {
    e.preventDefault();
    const v = value.trim();
    if (!isPincode(v)) return setResult({ ok: false, text: 'Please enter a valid 6-digit pincode.' });
    setPincode(v);
    // TODO: replace with a real serviceability check (your courier's API or a list of pincodes you cover).
    const left = timeToCutoff();
    setResult({
      ok: true,
      text: left
        ? `Good news. Same-day delivery to ${v} if you order in the next ${left}.`
        : `Delivering to ${v}. Same-day has closed for today; midnight and tomorrow slots are open.`,
    });
    setTimeout(() => setOpen(false), 1800);
  };

  return (
    <div ref={box} className="order-3 flex-[1_1_100%] sm:order-none sm:flex-none">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex min-h-[44px] w-full items-center gap-2 rounded-xl border border-line bg-card px-3 py-1.5 text-left text-[13px] leading-tight"
      >
        <PinIcon />
        <span>
          <span className="note">Deliver to</span>
          <b className="block text-sm">{pincode || 'Add pincode'}</b>
        </span>
      </button>
      {open && (
        <div role="dialog" aria-label="Delivery location" className="rise absolute left-[max(5vw,16px)] top-[calc(100%+8px)] z-40 w-[min(360px,calc(100vw-32px))] rounded-2xl border border-line bg-card p-[18px] panel-shadow">
          <h3 className="text-xl">Where should it go?</h3>
          <p className="note mt-1.5">We'll show what can reach them today.</p>
          <form onSubmit={check} className="mt-2.5 flex gap-2">
            <input ref={input} value={value} onChange={(e) => setValue(e.target.value)} inputMode="numeric" maxLength={6} placeholder="6-digit pincode" aria-label="Pincode" className="flex-1 rounded-xl border border-line bg-bg px-3 py-2.5 text-base" />
            <button className="btn-skin">Check</button>
          </form>
          {result && <p className={`mt-3 text-sm ${result.ok ? '' : 'text-[#B5473A]'}`}>{result.text}</p>}
        </div>
      )}
    </div>
  );
}
