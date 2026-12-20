import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext.jsx';
import { getProduct } from '../data/products.js';
import { DELIVERY_SLOTS } from '../data/site.js';
import { rupees } from '../lib/util.js';
import { startCheckout } from '../lib/checkout.js';
import { CloseIcon } from './Icons.jsx';
import ProductImage from './ProductImage.jsx';
import CheckoutPanel from './CheckoutPanel.jsx';

/** Slide-in basket with quantities, delivery slot and checkout. */
export default function CartDrawer() {
  const { cart, subtotal, changeQty, cartOpen, setCartOpen } = useStore();
  const [slot, setSlot] = useState('today');
  const [notice, setNotice] = useState(false);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && (setCartOpen(false), setNotice(false));
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [setCartOpen]);

  const checkout = async () => {
    const result = await startCheckout({ cart, slot, subtotal });
    setCartOpen(false);
    if (result === 'upi') setPaying(true);
    else setNotice(true); // 'not-connected': no UPI id set in data/site.js
  };

  return (
    <AnimatePresence>
      {(cartOpen || notice) && (
        <motion.div key="veil" className="fixed inset-0 z-40 bg-[rgba(15,20,8,.45)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { setCartOpen(false); setNotice(false); }} />
      )}

      {cartOpen && (
        <motion.aside
          key="drawer"
          aria-label="Your basket"
          className="fixed right-0 top-0 z-[41] flex h-full w-[min(420px,100%)] flex-col bg-bg"
          initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
          transition={{ type: 'tween', ease: [0.2, 0.8, 0.2, 1], duration: 0.45 }}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h3 className="text-xl">Your basket</h3>
            <button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="Close basket"><CloseIcon /></button>
          </div>

          <div className="grid flex-1 content-start gap-3 overflow-auto px-5 py-3">
            {cart.length === 0 && (
              <div className="mt-3 rounded-[18px] bg-butter px-4 py-12 text-center">
                <h3 className="text-xl">Your basket is empty</h3>
                <p className="note mt-2">The mood finder is a good place to start.</p>
              </div>
            )}
            {cart.map((item) => {
              const p = getProduct(item.id);
              if (!p) return null;
              return (
                <div key={item.id} className="grid grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-3">
                  <ProductImage product={p} className="h-[72px] w-[72px] rounded-xl" />
                  <div>
                    <b className="text-[15px]">{p.name}</b>
                    <div className="note">{rupees(p.price)}{item.note && ' · with your note'}</div>
                  </div>
                  <div className="flex items-center rounded-full border border-line">
                    <button className="h-9 w-9 text-lg" onClick={() => changeQty(item.id, -1)} aria-label={`One less ${p.name}`}>−</button>
                    <span>{item.qty}</span>
                    <button className="h-9 w-9 text-lg" onClick={() => changeQty(item.id, 1)} aria-label={`One more ${p.name}`}>+</button>
                  </div>
                </div>
              );
            })}
          </div>

          {cart.length > 0 && (
            <div className="grid gap-3 border-t border-line px-5 pb-[calc(16px+env(safe-area-inset-bottom,0px))] pt-4">
              <div className="text-sm font-bold">Delivery</div>
              <div className="grid grid-cols-3 gap-2">
                {DELIVERY_SLOTS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSlot(s.id)}
                    aria-pressed={slot === s.id}
                    className={`min-h-[52px] rounded-xl border-[1.5px] bg-card px-1 py-2 text-[13px] font-semibold leading-tight ${slot === s.id ? 'border-skin [background:color-mix(in_srgb,var(--flesh)_50%,var(--card))]' : 'border-line'}`}
                  >
                    {s.label}<br /><span className="note">{s.note}</span>
                  </button>
                ))}
              </div>
              <div className="flex justify-between text-lg font-bold"><span>Subtotal</span><span>{rupees(subtotal)}</span></div>
              <button className="btn-skin" onClick={checkout}>Checkout</button>
            </div>
          )}
        </motion.aside>
      )}

      {paying && <CheckoutPanel key="checkout" slot={slot} onClose={() => setPaying(false)} />}

      {notice && (
        <div key="notice" className="pointer-events-none fixed inset-0 z-[42] grid place-items-center p-4">
          <motion.div
            role="dialog" aria-modal="true"
            className="pointer-events-auto w-full max-w-[420px] rounded-[22px] bg-card p-7"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
          >
            <h3 className="text-xl">Almost there</h3>
            <p className="mb-5 mt-3 text-mute">Online payments aren't switched on yet. Your basket is saved, so you can come back to it.</p>
            <button className="btn-skin" onClick={() => setNotice(false)}>Back to the shop</button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
