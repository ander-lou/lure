"use client";

import { useState } from "react";
import { ProductCard } from "../components/product-card";
import { productLines, products } from "../lib/products";

export function ProductGallery() {
  const [activeLine, setActiveLine] = useState<(typeof productLines)[number]>("Todos");
  const visibleProducts = activeLine === "Todos"
    ? products
    : products.filter((product) => product.line === activeLine);

  return (
    <>
      <div className="catalog-toolbar">
        <div className="filter-tabs" role="group" aria-label="Filtrar por linha">
          {productLines.map((line) => (
            <button
              type="button"
              className={activeLine === line ? "active" : ""}
              aria-pressed={activeLine === line}
              onClick={() => setActiveLine(line)}
              key={line}
            >
              {line}
            </button>
          ))}
        </div>
        <span>{visibleProducts.length.toString().padStart(2, "0")} descobertas</span>
      </div>
      <div className="catalog-grid" aria-live="polite">
        {visibleProducts.map((product) => (
          <ProductCard product={product} index={products.indexOf(product)} key={product.slug} />
        ))}
      </div>
    </>
  );
}
