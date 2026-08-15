import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Descobertas",
  description: "Ideias, perguntas e caminhos para brincar de perto, com mais presença e menos tela.",
};

const articles = [
  {
    category: "Brincar junto",
    title: "Como entrar na brincadeira sem entregar todas as respostas",
    excerpt: "Estar perto não é dirigir cada passo. Às vezes, a melhor participação começa com uma pergunta simples.",
    read: "4 min",
    color: "yellow",
    form: "sun",
  },
  {
    category: "Menos tela",
    title: "Pequenos rituais para abrir espaço para o brincar livre",
    excerpt: "Transições gentis e convites visíveis ajudam a criança a encontrar outras formas de ocupar o tempo.",
    read: "3 min",
    color: "blue",
    form: "arch",
  },
  {
    category: "Autonomia",
    title: "O valor de tentar mais uma vez — do próprio jeito",
    excerpt: "Quando a solução não vem pronta, a criança observa, ajusta e descobre o que consegue fazer.",
    read: "5 min",
    color: "coral",
    form: "steps",
  },
  {
    category: "Imaginação",
    title: "Quando uma peça pode ser ponte, bicho ou caminho",
    excerpt: "Brinquedos de formas abertas acompanham a história que a criança decide contar naquele dia.",
    read: "4 min",
    color: "lilac",
    form: "pill",
  },
  {
    category: "Em família",
    title: "Cinco perguntas para começar uma brincadeira no chão",
    excerpt: "Perguntas curiosas aproximam sem tomar o protagonismo e ajudam a história a continuar.",
    read: "3 min",
    color: "teal",
    form: "circle",
  },
  {
    category: "Escolhas",
    title: "O que observar em um brinquedo que vai durar na imaginação",
    excerpt: "Versatilidade, simplicidade e espaço para novas combinações dizem mais do que uma lista de funções.",
    read: "6 min",
    color: "natural",
    form: "bridge",
  },
];

export default function DiscoveriesPage() {
  return (
    <>
      <section className="discoveries-hero section-pad page-hero">
        <div>
          <p className="eyebrow">Caderno Lurê</p>
          <h1>Ideias para uma infância<br />mais <em>presente e curiosa.</em></h1>
        </div>
        <p>Sem fórmulas prontas. Um espaço para trocar perguntas, observar de perto e abrir mais tempo para o brincar.</p>
      </section>

      <section className="featured-article section-pad">
        <div className="feature-art" aria-hidden="true">
          <i className="feature-arch" />
          <i className="feature-ball" />
          <span>?</span>
        </div>
        <div className="feature-copy">
          <span>Leitura em destaque · 5 min</span>
          <p className="eyebrow">Brincar de perto</p>
          <h2>Presença não é ter todas as respostas.</h2>
          <p>É sentar no chão, acompanhar o que a criança vê e oferecer espaço para que ela encontre o próximo caminho.</p>
          <button type="button" className="text-link">Ler descoberta <span aria-hidden="true">→</span></button>
        </div>
      </section>

      <section className="article-feed section-pad">
        <div className="feed-heading">
          <p className="eyebrow">Mais para descobrir</p>
          <span>06 histórias</span>
        </div>
        <div className="article-grid">
          {articles.map((article, index) => (
            <article className={`article-card article-${article.color}`} key={article.title}>
              <div className="article-art" aria-hidden="true"><i className={`form-${article.form}`} /><span>0{index + 1}</span></div>
              <div className="article-card-copy">
                <div><span>{article.category}</span><span>{article.read}</span></div>
                <h2>{article.title}</h2>
                <p>{article.excerpt}</p>
                <button type="button" aria-label={`Ler ${article.title}`}>Ler <span aria-hidden="true">↗</span></button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="newsletter section-pad">
        <span className="newsletter-mark" aria-hidden="true">✦</span>
        <p className="eyebrow light">Uma descoberta de cada vez</p>
        <h2>Receba perguntas, não notificações demais.</h2>
        <p>Uma carta ocasional da Lurê com ideias simples para brincar mais perto.</p>
        <form>
          <label className="sr-only" htmlFor="newsletter-email">Seu e-mail</label>
          <input id="newsletter-email" type="email" placeholder="seu@email.com" />
          <button type="submit">Quero receber <span aria-hidden="true">→</span></button>
        </form>
        <small>Envio demonstrativo nesta versão.</small>
      </section>
    </>
  );
}
