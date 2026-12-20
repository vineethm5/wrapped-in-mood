import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { storage } from '../lib/util.js';
import { getProduct } from '../data/products.js';

/**
 * Shared shop state: cart, wishlist, delivery pincode, product filters,
 * plus the cart drawer and toast. Cart, wishlist and pincode are remembered
 * in the browser between visits.
 */
const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => storage.get('wim-cart', [])); // [{ id, qty, note }]
  const [wishlist, setWishlist] = useState(() => storage.get('wim-wish', []));
  const [pincode, setPincode] = useState(() => storage.get('wim-pin', ''));
  const [filters, setFilters] = useState({ category: 'all', who: null, query: '', sort: 'featured', wishlistOnly: false });
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimer = useRef();

  useEffect(() => storage.set('wim-cart', cart), [cart]);
  useEffect(() => storage.set('wim-wish', wishlist), [wishlist]);
  useEffect(() => storage.set('wim-pin', pincode), [pincode]);

  const notify = useCallback((text) => {
    setToast(text);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2200);
  }, []);

  const addToCart = useCallback(
    (id, note = '') => {
      setCart((c) => {
        const found = c.find((i) => i.id === id);
        if (found) return c.map((i) => (i.id === id ? { ...i, qty: i.qty + 1, note: note || i.note } : i));
        return [...c, { id, qty: 1, note }];
      });
      notify(`${getProduct(id)?.name} added to your basket`);
    },
    [notify]
  );

  const changeQty = useCallback((id, delta) => {
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWish = useCallback(
    (id) => {
      const has = wishlist.includes(id);
      setWishlist((w) => (has ? w.filter((x) => x !== id) : [...w, id]));
      notify(has ? 'Removed from wishlist' : 'Saved to wishlist');
    },
    [wishlist, notify]
  );

  /** Change filters and bring the product grid into view. */
  const browse = useCallback((patch) => {
    setFilters((f) => ({ ...f, wishlistOnly: false, ...patch }));
    requestAnimationFrame(() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' }));
  }, []);

  const value = useMemo(() => {
    const count = cart.reduce((n, i) => n + i.qty, 0);
    const subtotal = cart.reduce((n, i) => n + (getProduct(i.id)?.price ?? 0) * i.qty, 0);
    return {
      cart, count, subtotal, addToCart, changeQty, clearCart,
      wishlist, toggleWish,
      pincode, setPincode,
      filters, setFilters, browse,
      cartOpen, setCartOpen,
      toast, notify,
    };
  }, [cart, wishlist, pincode, filters, cartOpen, toast, addToCart, changeQty, clearCart, toggleWish, browse, notify]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
