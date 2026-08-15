export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-intro">
        <p className="eyebrow light">Uma marca criada dentro de uma família</p>
        <h2>Vamos brincar<br />mais perto?</h2>
        <a
          className="footer-cta"
          href="https://wa.me/?text=Ol%C3%A1%20Lur%C3%AA!%20Quero%20descobrir%20os%20brinquedos."
          target="_blank"
          rel="noreferrer"
        >
          <span>Conversar no WhatsApp</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="footer-grid">
        <div className="footer-brand">
          <img src="lure-logo.svg" alt="Lurê" />
          <p>Brinquedos criativos para uma infância mais presente, autônoma e cheia de descobertas.</p>
        </div>
        <div>
          <span className="footer-label">Explorar</span>
          <a href="brinquedos">Brinquedos</a>
          <a href="sobre">Nossa história</a>
          <a href="descobertas">Descobertas</a>
        </div>
        <div>
          <span className="footer-label">Acompanhar</span>
          <a href="#">Instagram</a>
          <a href="#">Pinterest</a>
          <a href="mailto:oi@lure.com.br">oi@lure.com.br</a>
        </div>
        <div className="footer-note">
          <span className="footer-label">Nesta versão</span>
          <p>Produtos, contatos e especificações são demonstrativos e serão atualizados antes do lançamento.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Lurê</span>
        <span>Brincar de perto faz crescer.</span>
        <a href="#top">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
