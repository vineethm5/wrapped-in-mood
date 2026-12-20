import { BRAND, DELIVERY_SLOTS, PAYMENT } from '../data/site.js';
import { getProduct } from '../data/products.js';
import { rupees } from './util.js';

/**
 * Checkout helpers: manual UPI payment + order sent to you on WhatsApp.
 *
 * How it works (no payment gateway, no server needed):
 *  1. The customer fills in delivery details.
 *  2. We show a UPI QR / "open UPI app" link for the exact amount, with the
 *     order number in the payment note.
 *  3. After paying, the customer enters the 12-digit UPI reference (UTR) and
 *     taps a button that opens WhatsApp with the whole order pre-written.
 *  4. YOU check the amount + UTR in your UPI app / bank before dispatching.
 *
 * Because nothing confirms the payment automatically, always match the UTR and
 * the amount in your own bank app before you ship. Screenshots can be faked.
 */

/** True once a valid-looking UPI id (name@bank) is set in data/site.js. */
export const paymentsReady = () => /^[\w.-]{2,}@[A-Za-z]{2,}$/.test(PAYMENT.upiId || '');

/** Returns 'upi' when checkout can open, 'not-connected' when no UPI id is set. */
export async function startCheckout(/* { cart, slot, subtotal } */) {
  return paymentsReady() ? 'upi' : 'not-connected';
}

/** Short, readable order number, e.g. WIM-K3F9QZ. */
export function newOrderId() {
  const t = Date.now().toString(36).slice(-4).toUpperCase();
  const r = Math.random().toString(36).slice(2, 4).toUpperCase();
  return `WIM-${t}${r}`;
}

/** UPI payment link. Opens the customer's UPI app on a phone; also what the QR encodes. */
export function upiLink({ amount, orderId }) {
  return (
    `upi://pay?pa=${PAYMENT.upiId}` +
    `&pn=${encodeURIComponent(PAYMENT.payeeName)}` +
    `&am=${Number(amount).toFixed(2)}` +
    `&cu=INR` +
    `&tn=${encodeURIComponent(orderId)}`
  );
}

/** UPI reference numbers (UTR) are 12 digits. */
export const isUtr = (v) => /^\d{12}$/.test(v);

/** The order, written out as the WhatsApp message you will receive. */
export function orderMessage({ orderId, cart, slot, subtotal, form, utr }) {
  const slotInfo = DELIVERY_SLOTS.find((s) => s.id === slot);
  const lines = cart.map((item) => {
    const p = getProduct(item.id);
    if (!p) return null;
    const note = item.note ? `\n   Card message: ${String(item.note).slice(0, 400)}` : '';
    return `• ${p.name} × ${item.qty} (${rupees(p.price * item.qty)})${note}`;
  });
  return [
    `New order ${orderId}`,
    '',
    ...lines.filter(Boolean),
    '',
    `Total paid: ${rupees(subtotal)}`,
    `UPI reference (UTR): ${utr}`,
    `Delivery: ${slotInfo ? `${slotInfo.label} (${slotInfo.note})` : slot}`,
    '',
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Deliver to: ${form.address}, ${form.pincode}`,
    form.friendPhone ? `Recipient's phone: ${form.friendPhone}` : null,
  ]
    .filter((l) => l !== null)
    .join('\n');
}

/** wa.me link that opens WhatsApp to your number with the order pre-filled. */
export const whatsappUrl = (text) => `${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;
