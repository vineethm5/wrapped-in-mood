import { useState } from 'react';
import { productArt } from '../lib/art.js';

/**
 * Shows the product's real photo if one is set in products.js,
 * otherwise (or if the photo fails to load) its hand-drawn illustration.
 */
export default function ProductImage({ product, className = '', children }) {
  const [failed, setFailed] = useState(false);
  const usePhoto = product.photo && !failed;
  return (
    <div className={`pic ${className}`} style={{ background: product.tint }}>
      {usePhoto ? (
        <img src={product.photo} alt={product.name} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        // Our own static SVG strings, never user input.
        <span className="drawn" role="img" aria-label={product.name} dangerouslySetInnerHTML={{ __html: productArt(product) }} />
      )}
      {children}
    </div>
  );
}
