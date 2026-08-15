import type { Product } from "../lib/products";

export function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <article className={`product-card tone-${product.tone}`}>
      <a href={`brinquedos/${product.slug}`} aria-label={`Conhecer ${product.name}`}>
        <div className="product-visual">
          <img
            src="lure-hero-toys.png"
            alt="Composição demonstrativa de brinquedos em madeira"
            style={{ objectPosition: product.crop }}
          />
          <span className="product-index">0{index + 1}</span>
          <span className="product-line">{product.line}</span>
        </div>
        <div className="product-copy">
          <div>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
          </div>
          <span className="circle-arrow" aria-hidden="true">↗</span>
        </div>
        <div className="product-meta">
          <span>{product.age}</span>
          <span>{product.pieceCount}</span>
        </div>
      </a>
    </article>
  );
}
