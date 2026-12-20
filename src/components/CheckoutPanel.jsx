import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import QRCode from 'qrcode';
import { useStore } from '../context/StoreContext.jsx';
import { DELIVERY_SLOTS, PAYMENT } from '../data/site.js';
import { rupees, storage } from '../lib/util.js';
import { isUtr, newOrderId, orderMessage, upiLink, whatsappUrl } from '../lib/checkout.js';
import { CloseIcon } from './Icons.jsx';

/**
 * Three-step checkout: delivery details → pay by UPI → order sent on WhatsApp.
 * See lib/checkout.js for how the manual UPI flow works.
 */
export default function CheckoutPanel({ slot, onClose }) {
  const { cart, subtotal, pincode, clearCart } = useStore();

  // Freeze the order while this panel is open.
  const [order] = useState(() => ({ orderId: newOrderId(), cart, subtotal, slot }));
  const [step, setStep] = useState('details'); // 'details' | 'pay' | 'done'
  const [form, setForm] = useState(() => ({
    name: '', phone: '', address: '', pincode, friendPhone: '',
    ...storage.get('wim-contact', {}),
  }));
  const [utr, setUtr] = useState('');
  const [qr, setQr] = useState('');
  const [copied, setCopied] = useState(false);

  const link = useMemo(() => upiLink({ amount: order.subtotal, orderId: order.orderId }), [order]);
  const isMobile = useMemo(() => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent), []);
  const slotInfo = DELIVERY_SLOTS.find((s) => s.id === order.slot);

  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [onClose]);

  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(link, { width: 240, margin: 1, color: { dark: '#1D2711', light: '#FFFFFF' } })
      .then((url) => alive && setQr(url))
      .catch(() => {});
    return () => { alive = false; };
  }, [link]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const toPay = (e) => {
    e.preventDefault();
    const { friendPhone, ...rest } = form;
    storage.set('wim-contact', { ...rest, friendPhone }); // remembered on this device only
    setStep('pay');
  };

  const waLink = whatsappUrl(orderMessage({ ...order, form, utr }));

  const copyUpi = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* ignore */ }
  };

  const sent = () => { clearCart(); setStep('done'); };

  return (
    <>
      <motion.div key="veil" className="fixed inset-0 z-40 bg-[rgba(15,20,8,.45)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <div className="pointer-events-none fixed inset-0 z-[42] grid place-items-center p-3">
        <motion.div
          role="dialog" aria-modal="true" aria-label="Checkout"
          className="pointer-events-auto max-h-[94vh] w-full max-w-[460px] overflow-auto rounded-[22px] bg-card p-6"
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
        >
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-xl">{step === 'details' ? 'Delivery details' : step === 'pay' ? 'Pay by UPI' : 'Order sent'}</h3>
              <div className="note mt-1">Order {order.orderId} · {rupees(order.subtotal)} · {slotInfo?.label} delivery</div>
            </div>
            <button className="icon-btn -mr-2 -mt-2" onClick={onClose} aria-label="Close checkout"><CloseIcon /></button>
          </div>

          {step === 'details' && (
            <form onSubmit={toPay} className="grid gap-3">
              <label className="grid gap-1 text-sm font-semibold">Your name
                <input className="field font-normal" required autoComplete="name" value={form.name} onChange={set('name')} />
              </label>
              <label className="grid gap-1 text-sm font-semibold">Your phone (WhatsApp)
                <input className="field font-normal" required inputMode="numeric" autoComplete="tel-national" maxLength={10} pattern="[6-9][0-9]{9}" title="10-digit mobile number" value={form.phone} onChange={set('phone')} />
              </label>
              <label className="grid gap-1 text-sm font-semibold">Delivery address
                <textarea className="field font-normal" required rows={3} autoComplete="street-address" placeholder="Name, flat / house no., street, area, landmark" value={form.address} onChange={set('address')} />
              </label>
              <label className="grid gap-1 text-sm font-semibold">Pincode
                <input className="field font-normal" required inputMode="numeric" autoComplete="postal-code" maxLength={6} pattern="[1-9][0-9]{5}" title="6-digit pincode" value={form.pincode} onChange={set('pincode')} />
              </label>
              <label className="grid gap-1 text-sm font-semibold">Recipient's phone <span className="note font-normal">(optional, only used if the address can't be found)</span>
                <input className="field font-normal" inputMode="numeric" maxLength={10} pattern="[6-9][0-9]{9}" title="10-digit mobile number" value={form.friendPhone} onChange={set('friendPhone')} />
              </label>
              <button className="btn-skin mt-1" type="submit">Continue to payment</button>
            </form>
          )}

          {step === 'pay' && (
            <div className="grid gap-4">
              <div className="grid justify-items-center gap-2 rounded-[18px] bg-butter p-4">
                {qr ? <img src={qr} alt={`UPI QR code to pay ${rupees(order.subtotal)}`} width={200} height={200} className="rounded-xl bg-white" /> : <div className="shimmer h-[200px] w-[200px]" />}
                <div className="text-lg font-bold">{rupees(order.subtotal)}</div>
                <div className="note text-center">Scan with any UPI app (GPay, PhonePe, Paytm…)</div>
                {isMobile && <a href={link} className="btn-skin mt-1 w-full">Open my UPI app</a>}
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-line px-3 py-2">
                <div>
                  <div className="note">Or pay to this UPI ID</div>
                  <b className="break-all">{PAYMENT.upiId}</b>
                </div>
                <button type="button" className="link-btn" onClick={copyUpi}>{copied ? 'Copied' : 'Copy'}</button>
              </div>

              <p className="note">Pay exactly <b>{rupees(order.subtotal)}</b> and keep <b>{order.orderId}</b> in the payment note. We confirm your order after matching the payment.</p>

              <label className="grid gap-1 text-sm font-semibold">UPI reference number (UTR)
                <input className="field font-normal" inputMode="numeric" maxLength={12} placeholder="12 digits, from your payment screen" value={utr} onChange={(e) => setUtr(e.target.value.replace(/\D/g, ''))} />
              </label>

              {isUtr(utr) ? (
                <a className="btn-skin" href={waLink} target="_blank" rel="noopener noreferrer" onClick={sent}>I've paid · Send order on WhatsApp</a>
              ) : (
                <button className="btn-skin opacity-50" disabled>I've paid · Send order on WhatsApp</button>
              )}
              <button type="button" className="link-btn justify-self-center" onClick={() => setStep('details')}>Edit delivery details</button>
            </div>
          )}

          {step === 'done' && (
            <div className="grid gap-4">
              <p className="text-mute">Your order <b className="text-ink">{order.orderId}</b> is on its way to us on WhatsApp. Once we match your payment we'll message you to confirm and share the delivery plan.</p>
              <a className="link-btn justify-self-start" href={waLink} target="_blank" rel="noopener noreferrer">WhatsApp didn't open? Send it again</a>
              <button className="btn-skin" onClick={onClose}>Back to the shop</button>
            </div>
          )}
        </motion.div>
      </div>
    </>
  );
}
