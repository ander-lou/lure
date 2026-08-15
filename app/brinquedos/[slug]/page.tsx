import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCard } from "../../components/product-card";
import { getProduct, products, whatsappUrl } from "../../lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return {
    title: product?.name ?? "Brinquedo",
    description: product?.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((item) => item.slug !== product.slug).slice(0, 2);
  const message = `Olá, Lurê! Quero saber mais sobre ${product.name}.`;

  return (
    <>
      <section className="product-detail section-pad">
        <div className="breadcrumbs">
          <a href="brinquedos">Brinquedos</a><span>/</span><span>{product.name}</span>
        </div>
        <div className="product-detail-grid">
          <div className="product-gallery-main">
            <img
              src="lure-hero-toys.png"
              alt={`Imagem demonstrativa do brinquedo ${product.name}`}
              style={{ objectPosition: product.crop }}
            />
            <span className="image-disclaimer">Imagem conceitual · produto demonstrativo</span>
            <div className={`detail-color-block tone-${product.tone}`} />
          </div>
          <div className="product-info">
            <p className="eyebrow">Linha {product.line}</p>
            <h1>{product.name}</h1>
            <p className="product-eyebrow">{product.eyebrow}</p>
            <p className="product-long">{product.longDescription}</p>
            <div className="detail-meta">
              <div><span>Idade sugerida</span><strong>{product.age}</strong></div>
              <div><span>Composição</span><strong>{product.pieceCount}</strong></div>
            </div>
            <a className="button button-dark button-full" href={whatsappUrl(message)} target="_blank" rel="noreferrer">
              Quero conhecer pelo WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <p className="purchase-note">Atendimento próximo, dúvidas respondidas por pessoas e compra combinada diretamente pelo WhatsApp.</p>
          </div>
        </div>
      </section>

      <section className="product-question section-pad">
        <span className="question-mark" aria-hidden="true">?</span>
        <p>Uma pergunta para começar</p>
        <h2>{product.prompt}</h2>
      </section>

      <section className="product-discovery section-pad">
        <div>
          <p className="eyebrow">Enquanto brinca</p>
          <h2>Descobertas que<br />acontecem naturalmente.</h2>
        </div>
        <div className="skill-list">
          {product.skills.map((skill, index) => (
            <div key={skill}><span>0{index + 1}</span><strong>{skill}</strong></div>
          ))}
        </div>
      </section>

      <section className="ways-to-play section-pad">
        <p className="eyebrow light">Três jeitos de brincar de perto</p>
        <div className="ways-grid">
          {product.waysToPlay.map((way, index) => (
            <article key={way}>
              <span>0{index + 1}</span>
              <p>{way}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="related section-pad">
        <div className="section-heading">
          <div><p className="eyebrow">Continue descobrindo</p><h2>Outras ideias para<br />pequenas mãos.</h2></div>
          <a className="text-link" href="brinquedos">Ver coleção <span aria-hidden="true">→</span></a>
        </div>
        <div className="related-grid">
          {related.map((item) => <ProductCard product={item} index={products.indexOf(item)} key={item.slug} />)}
        </div>
      </section>
    </>
  );
}
