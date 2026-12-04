/**
 * Checkout entry point.
 *
 * PAYMENTS ARE NOT CONNECTED YET, on purpose. The plan (to confirm with the
 * owner first) is Razorpay: the server creates an order with the secret key,
 * the browser opens Razorpay Checkout, and the server verifies the payment
 * signature before the order is accepted.
 *
 * Until then this returns 'not-connected' and the basket shows a friendly notice.
 */
export async function startCheckout(/* { cart, slot, subtotal } */) {
  return 'not-connected';
}
