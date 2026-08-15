import type { Metadata } from "next";
import { ProductGallery } from "./product-gallery";

export const metadata: Metadata = {
  title: "Brinquedos",
  description: "Conheça as linhas de brinquedos criativos Lurê: construir, equilibrar e imaginar.",
};

export default function ToysPage() {
  return (
    <>
      <section className="catalog-hero section-pad page-hero">
        <p className="eyebrow">Coleção Lurê · 2026</p>
        <div className="catalog-hero-grid">
          <h1>Um mundo para<br /><em>descobrir com as mãos.</em></h1>
          <p>Brinquedos de formas abertas para imaginar, montar e encontrar novas possibilidades a cada brincadeira.</p>
        </div>
        <div className="catalog-sculpture" aria-hidden="true">
          <i className="sculpture-arch" />
          <i className="sculpture-ball" />
          <i className="sculpture-block" />
        </div>
      </section>
      <section className="catalog section-pad">
        <ProductGallery />
      </section>
      <section className="catalog-note section-pad">
        <span>Não sabe por onde começar?</span>
        <h2>Conte um pouco sobre a criança.<br />A gente ajuda a descobrir.</h2>
        <a
          className="button button-dark"
          href="https://wa.me/?text=Ol%C3%A1%20Lur%C3%AA!%20Quero%20ajuda%20para%20escolher%20um%20brinquedo."
          target="_blank"
          rel="noreferrer"
        >
          Pedir uma sugestão <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  );
}
