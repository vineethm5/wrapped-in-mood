import { StoreProvider, useStore } from './context/StoreContext.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import CategoryTiles from './components/CategoryTiles.jsx';
import MoodFinder from './components/MoodFinder.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import { DeliverySection, Faq, Reminders, TrustRow, WhoSection } from './components/Sections.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';

/**
 * Wrapped in Mood storefront: one page, top to bottom.
 * Edit products in data/products.js, contact details and menus in data/site.js.
 */
export default function App() {
  return (
    <StoreProvider>
      <Header />
      <main id="top">
        <Hero />
        <CategoryTiles />
        <MoodFinder />
        <ProductGrid />
        <WhoSection />
        <DeliverySection />
        <Reminders />
        <TrustRow />
        <Faq />
      </main>
      <Footer />
      <CartDrawer />
      <Toast />
    </StoreProvider>
  );
}

function Toast() {
  const { toast } = useStore();
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed top-4 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1D2711] px-5 py-3 text-sm font-semibold text-[#F2F5DE] transition duration-300 ${toast ? 'translate-y-0 opacity-100' : '-translate-y-5 opacity-0'}`}
    >
      {toast}
    </div>
  );
}
