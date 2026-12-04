import { useStore } from '../context/StoreContext.jsx';
import { CATEGORY_TILES } from '../data/site.js';
import { PRODUCTS, getProduct } from '../data/products.js';
import { rupees } from '../lib/util.js';
import ProductImage from './ProductImage.jsx';

const fromPrice = (cat) => rupees(Math.min(...PRODUCTS.filter((p) => p.category === cat).map((p) => p.price)));

/** Round category tiles under the hero. */
export default function CategoryTiles() {
  const { browse } = useStore();
  return (
    <section className="band">
      <div className="wrap">
        <h2>Shop by category</h2>
        <div className="mt-[26px] grid grid-cols-3 gap-3.5 lg:grid-cols-6">
          {CATEGORY_TILES.map((t) => (
            <button key={t.id} onClick={() => browse({ category: t.id, who: null })} className="group text-center font-semibold">
              <ProductImage
                product={getProduct(t.product)}
                className="mb-2.5 aspect-square rounded-full transition-transform duration-[350ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.03] [&>.drawn]:h-[78%] [&>.drawn]:w-[78%]"
              />
              {t.label}
              <small className="block text-[13px] font-medium text-mute">from {fromPrice(t.id)}</small>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
