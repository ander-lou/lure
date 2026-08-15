import { PlayLab } from "./components/play-lab";
import { ProductCard } from "./components/product-card";
import { products } from "./lib/products";

export default function Home() {
  return (
    <>
      <section className="hero section-pad">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span>Brinquedos criativos</span><span>Feitos para descobrir</span></p>
          <h1>
            Pequenas mãos,<br />
            <em>grandes</em> descobertas.
          </h1>
          <p className="hero-description">
            Brinquedos que convidam a tocar, montar, imaginar, errar e tentar novamente — no tempo da criança e perto de quem ela ama.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="brinquedos">
              Descobrir brinquedos <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="sobre">
              Conheça a Lurê <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-image-frame">
            <img src="lure-hero-toys.png" alt="Composição de brinquedos criativos em madeira" />
            <span className="hero-stamp">feito para<br />imaginar</span>
            <div className="hero-caption">
              <span>01</span>
              <p>Formas abertas.<br />Possibilidades sem fim.</p>
            </div>
          </div>
          <div className="hero-swatch swatch-coral" />
          <div className="hero-swatch swatch-lilac" />
        </div>

        <div className="scroll-note">
          <span>Role para descobrir</span>
          <i />
        </div>
      </section>

      <div className="word-ribbon" aria-hidden="true">
        <div>
          <span>tocar</span><i>✦</i><span>montar</span><i>✦</i><span>imaginar</span><i>✦</i><span>tentar</span><i>✦</i><span>descobrir</span><i>✦</i>
          <span>tocar</span><i>✦</i><span>montar</span><i>✦</i><span>imaginar</span><i>✦</i><span>tentar</span><i>✦</i><span>descobrir</span><i>✦</i>
        </div>
      </div>

      <section className="intro section-pad">
        <div className="intro-number">02</div>
        <p className="eyebrow">A infância acontece no agora</p>
        <div className="intro-grid">
          <h2>Menos respostas prontas.<br /><em>Mais perguntas vivas.</em></h2>
          <div className="intro-copy">
            <p>A Lurê nasceu para aproximar crianças, famílias e descobertas por meio de brincadeiras criativas.</p>
            <p>Cada peça é um convite para a criança experimentar do próprio jeito — e para os adultos sentarem no chão e entrarem na história.</p>
            <a className="text-link" href="sobre">Nossa história <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="featured section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Escolhas para começar</p>
            <h2>Brinquedos que<br />crescem com a ideia.</h2>
          </div>
          <a className="button button-outline" href="brinquedos">Ver todos <span aria-hidden="true">↗</span></a>
        </div>
        <div className="featured-grid">
          {products.slice(0, 3).map((product, index) => (
            <ProductCard product={product} index={index} key={product.slug} />
          ))}
        </div>
      </section>

      <section className="manifesto-slice section-pad">
        <div className="manifesto-orbit" aria-hidden="true">
          <span>menos tela • mais mundo • menos tela • mais mundo •</span>
        </div>
        <div className="manifesto-inner">
          <p className="eyebrow light">Nosso jeito de ver a infância</p>
          <blockquote>
            “A infância não precisa<br />acontecer <em>depressa.</em>”
          </blockquote>
          <p>Ela precisa de tempo para tocar, montar, desmontar, imaginar e começar outra vez.</p>
          <a href="sobre#manifesto">Ler o manifesto completo <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <PlayLab />

      <section className="principles section-pad">
        <div className="principles-title">
          <p className="eyebrow">Cuidado em cada escolha</p>
          <h2>Por trás<br />de cada peça.</h2>
        </div>
        <div className="principles-list">
          <article>
            <span>01</span>
            <h3>Infância respeitada</h3>
            <p>Sem apressar etapas. Cada criança encontra o próprio jeito e o próprio tempo de brincar.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Simplicidade inteligente</h3>
            <p>Formas intuitivas e versáteis que não entregam todas as respostas — abrem possibilidades.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Presença que aproxima</h3>
            <p>Brincadeiras pensadas para criar memórias dentro de casa, com adultos por perto e mãos em movimento.</p>
          </article>
        </div>
      </section>

      <section className="journal-preview section-pad">
        <div className="journal-title">
          <p className="eyebrow">Para continuar descobrindo</p>
          <h2>Ideias para<br /><em>brincar de perto.</em></h2>
        </div>
        <div className="journal-cards">
          <a href="descobertas" className="journal-card journal-yellow">
            <span className="article-index">Ler em 4 min</span>
            <div className="article-shape shape-sun" aria-hidden="true" />
            <div><p>Brincar junto</p><h3>Como entrar na brincadeira sem entregar todas as respostas</h3></div>
            <span className="circle-arrow" aria-hidden="true">↗</span>
          </a>
          <a href="descobertas" className="journal-card journal-blue">
            <span className="article-index">Ler em 3 min</span>
            <div className="article-shape shape-arch" aria-hidden="true" />
            <div><p>Menos tela</p><h3>Pequenos rituais para abrir mais espaço para o brincar livre</h3></div>
            <span className="circle-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
