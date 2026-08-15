"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "brinquedos", label: "Brinquedos" },
  { href: "sobre", label: "Nossa história" },
  { href: "descobertas", label: "Descobertas" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="./" aria-label="Lurê — início" onClick={() => setOpen(false)}>
          <img src="lure-logo.svg" alt="Lurê" />
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a
          className="nav-cta"
          href="https://wa.me/?text=Ol%C3%A1%20Lur%C3%AA!%20Quero%20conhecer%20os%20brinquedos."
          target="_blank"
          rel="noreferrer"
        >
          Falar com a Lurê <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          className={`menu-button ${open ? "is-open" : ""}`}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu-inner">
          <span className="mini-label">Escolha um caminho</span>
          {links.map((link, index) => (
            <a href={link.href} key={link.href} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span> {link.label}
            </a>
          ))}
          <a
            className="mobile-whatsapp"
            href="https://wa.me/?text=Ol%C3%A1%20Lur%C3%AA!%20Quero%20conhecer%20os%20brinquedos."
            target="_blank"
            rel="noreferrer"
          >
            Conversar no WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
