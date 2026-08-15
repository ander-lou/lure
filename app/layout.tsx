import type { Metadata } from "next";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { WhatsappFloat } from "./components/whatsapp-float";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Lurê — Brincar de perto faz crescer",
    template: "%s — Lurê",
  },
  description:
    "Brinquedos criativos para descobrir com as próprias mãos. Menos tela, mais mundo e mais tempo para brincar de perto.",
  icons: {
    icon: "lure-logo.svg",
    shortcut: "lure-logo.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const baseHref = process.env.GITHUB_PAGES === "true" ? "/lure/" : "/";

  return (
    <html lang="pt-BR">
      <head>
        <base href={baseHref} />
      </head>
      <body id="top">
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
        <SiteHeader />
        <main id="conteudo">{children}</main>
        <SiteFooter />
        <WhatsappFloat />
      </body>
    </html>
  );
}
