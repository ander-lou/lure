import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nossa história",
  description: "Conheça a família, o propósito e o manifesto que deram origem à Lurê.",
};

export default function AboutPage() {
  return (
    <>
      <section className="about-hero section-pad page-hero">
        <p className="eyebrow">De uma família para muitas outras</p>
        <h1>Uma marca que nasceu<br />sentada <em>no chão da sala.</em></h1>
        <div className="about-hero-bottom">
          <span className="about-year">2026</span>
          <p>A Lurê nasceu dentro da casa de Anderson e Kauany, acompanhando de perto as descobertas de Maria Clara e Francisco.</p>
          <div className="family-shapes" aria-hidden="true"><i /><i /><i /><i /></div>
        </div>
      </section>

      <section className="origin section-pad">
        <div className="origin-aside">
          <span>Lurê</span>
          <p>Lu-rê · duas sílabas, uma história de família.</p>
        </div>
        <div className="origin-copy">
          <p className="eyebrow">De Loureiro para Lurê</p>
          <h2>Um nome pequeno,<br />lúdico e afetivo.</h2>
          <div className="origin-columns">
            <p>O nome é uma releitura do sobrenome Loureiro — carregando Anderson, Kauany, Maria Clara e Francisco na origem da marca.</p>
            <p>“Lu” lembra luz, lúdico e descoberta. “Rê” traz musicalidade, carinho e proximidade. Um nome infantil sem ser excessivamente bebê, feito para acompanhar diferentes fases.</p>
          </div>
        </div>
      </section>

      <section className="story-band section-pad">
        <div className="story-image">
          <img src="lure-hero-toys.png" alt="Brinquedos criativos construindo um pequeno mundo" />
          <span>mãos ocupadas<br />imaginação acordada</span>
        </div>
        <div className="story-copy">
          <p className="eyebrow light">O começo</p>
          <h2>Foi olhando de perto<br />que tudo começou.</h2>
          <p>Acompanhando os filhos, Anderson e Kauany perceberam como brincadeiras simples, criativas e feitas com as próprias mãos podiam gerar concentração, autonomia e momentos especiais em família.</p>
          <p>Desse cotidiano nasceu o desejo de ajudar outras famílias a viver uma infância com menos dependência de telas e mais espaço para imaginar, experimentar e descobrir.</p>
        </div>
      </section>

      <section className="manifesto-page section-pad" id="manifesto">
        <div className="manifesto-heading">
          <p className="eyebrow">Manifesto Lurê</p>
          <span>Leia sem pressa ↓</span>
        </div>
        <div className="manifesto-text">
          <p>A infância não precisa acontecer depressa.</p>
          <p>Ela precisa de tempo para <em>tocar, montar, desmontar, imaginar</em> e começar outra vez.</p>
          <p>Acreditamos nas pequenas mãos que transformam uma peça em casa, ponte, bicho, caminho ou qualquer coisa que a imaginação permitir.</p>
          <p>Uma infância em que os pais não assistem de longe. <em>Sentam no chão, entram na história e crescem junto.</em></p>
          <p>Porque não queremos entregar todas as respostas.</p>
          <p><strong>Queremos despertar novas perguntas.</strong></p>
        </div>
        <div className="manifesto-signature">Lurê. Brincar de perto faz crescer.</div>
      </section>

      <section className="values section-pad">
        <div className="values-heading">
          <p className="eyebrow light">O que orienta cada escolha</p>
          <h2>Nosso jeito<br />de fazer.</h2>
        </div>
        <div className="values-grid">
          {[
            ["01", "Infância respeitada", "Cada criança tem seu tempo, suas preferências e sua maneira de descobrir o mundo."],
            ["02", "Brincar com propósito", "O aprendizado não precisa parecer uma aula. A descoberta acontece naturalmente."],
            ["03", "Autonomia infantil", "O brinquedo convida a experimentar, escolher, tentar e encontrar soluções próprias."],
            ["04", "Curiosidade sempre viva", "Perguntas, tentativas, erros e novas possibilidades fazem parte da brincadeira."],
            ["05", "Simplicidade inteligente", "Experiências intuitivas, bonitas e versáteis, sem excesso de estímulo."],
            ["06", "Verdade e cuidado", "Comunicação honesta, atenção aos detalhes e nenhum espaço para culpa ou promessa milagrosa."],
          ].map(([number, title, copy]) => (
            <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>
          ))}
        </div>
      </section>

      <section className="about-next section-pad">
        <p>Agora que você conhece a nossa história...</p>
        <h2>Vamos descobrir<br />os brinquedos?</h2>
        <a href="brinquedos" className="button button-dark">Ver coleção <span aria-hidden="true">↗</span></a>
      </section>
    </>
  );
}
