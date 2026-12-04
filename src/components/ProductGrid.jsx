import { useMemo } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import { PRODUCTS } from '../data/products.js';
import { CATEGORIES, DELIVERY_LABEL, WHO } from '../data/site.js';
import { rupees } from '../lib/util.js';
import { HeartIcon } from './Icons.jsx';
import ProductImage from './ProductImage.jsx';

const DELIVERY_ORDER = { today: 0, midnight: 1, tomorrow: 2 };

/** Filterable, sortable, searchable product grid. */
export default function ProductGrid() {
  const { filters, setFilters, wishlist } = useStore();
  const { category, who, query, sort, wishlistOnly } = filters;
  const q = query.trim().toLowerCase();

  const list = useMemo(() => {
    let l = PRODUCTS.filter(
      (p) =>
        (!wishlistOnly || wishlist.includes(p.id)) &&
        (category === 'all' || (category === 'today' ? p.delivery === 'today' : p.category === category)) &&
        (!who || p.forWho.includes(who)) &&
        (!q || `${p.name} ${p.desc} ${p.category}`.toLowerCase().includes(q))
    );
    if (sort === 'low') l = [...l].sort((a, b) => a.price - b.price);
    if (sort === 'high') l = [...l].sort((a, b) => b.price - a.price);
    if (sort === 'today') l = [...l].sort((a, b) => DELIVERY_ORDER[a.delivery] - DELIVERY_ORDER[b.delivery]);
    return l;
  }, [category, who, q, sort, wishlistOnly, wishlist]);

  const title = wishlistOnly
    ? 'Your wishlist'
    : q
      ? `Results for “${query.trim()}”`
      : who
        ? WHO.find((w) => w.id === who).label
        : CATEGORIES.find((c) => c.id === category).label;
  const filtered = wishlistOnly || q || who || category !== 'all';

  return (
    <section id="shop" className="band">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2>{title}</h2>
            <p className="lead-mute">{list.length} {list.length === 1 ? 'gift' : 'gifts'} · packed the morning they ship</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {filtered && (
              <button
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-flesh px-3.5 py-2 text-sm font-semibold"
                onClick={() => setFilters((f) => ({ ...f, category: 'all', who: null, query: '', wishlistOnly: false }))}
              >
                Clear filters ✕
              </button>
            )}
            <select
              value={sort}
              onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}
              aria-label="Sort"
              className="min-h-[44px] rounded-full border border-line bg-card px-3.5 py-2.5 text-[15px]"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="today">Arrives today first</option>
            </select>
          </div>
        </div>

        <div className="mt-[26px] grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {list.length ? (
            list.map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <div className="col-span-full rounded-[18px] bg-butter px-4 py-12 text-center">
              <h3 className="text-xl">Nothing matches that yet</h3>
              <p className="note mt-2">Try “roses”, “cake” or “hamper”.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product: p }) {
  const { addToCart, wishlist, toggleWish } = useStore();
  const saved = wishlist.includes(p.id);
  return (
    <article className="card-lift rise flex flex-col overflow-hidden rounded-[18px] border border-line bg-card">
      <ProductImage product={p} className="aspect-square">
        <span className="absolute left-3 top-3 whitespace-nowrap rounded-full bg-card px-2.5 py-1 text-xs font-bold">{DELIVERY_LABEL[p.delivery]}</span>
        <button
          onClick={() => toggleWish(p.id)}
          aria-pressed={saved}
          aria-label={`Save ${p.name}`}
          className="absolute right-2 top-2 grid h-11 w-11 place-items-center rounded-full bg-card/85"
        >
          <HeartIcon filled={saved} width={20} height={20} />
        </button>
      </ProductImage>
      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:px-4 sm:pb-4 sm:pt-3.5">
        <h3 className="text-base sm:text-lg">{p.name}</h3>
        <p className="hidden text-sm text-mute sm:block">{p.desc}</p>
        <div className="mt-auto flex flex-col items-stretch gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <span className="price">
            {rupees(p.price)}
            {p.was && <s>{rupees(p.was)}</s>}
          </span>
          <button onClick={() => addToCart(p.id)} className="min-h-[44px] whitespace-nowrap rounded-full bg-skin px-4 py-2.5 font-bold text-on transition hover:bg-skin2">
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
