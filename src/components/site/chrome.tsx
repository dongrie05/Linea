import { ArrowIcon, LogoMark, PhoneIcon } from "@/components/site/logo";
import { PLANS_CTA, TRIAL_CTA } from "@/lib/site";
import { CONTACT_EMAIL, CONTACT_PHONES } from "@/lib/contact";
import { LEGAL_LINKS } from "@/lib/legal";
import {
  CALC_LABEL,
  CALC_PATH,
  LANDING_LINKS,
  landingPath,
} from "@/lib/landing";
import { asset } from "@/lib/asset";
import {
  COMPARACAO_LABEL,
  COMPARACAO_PATH,
  PRECOS_LABEL,
  PRECOS_PATH,
  RGPD_LABEL,
  RGPD_PATH,
} from "@/lib/seo-pages";

const ACTION = TRIAL_CTA;

const LINKS = [
  ["chamadas", "Chamadas"],
  ["passos", "Como funciona"],
  ["demo", "Demonstração"],
  ["precos", "Preços"],
  ["piloto", "Período experimental"],
  ["perguntas", "Perguntas"],
] as const;

export function SiteNav({ home = "" }: { home?: string }) {
  const to = (id: string) => `${home}#${id}`;
  return (
    <header className="nav" data-nav>
      <span className="nav__progress" aria-hidden="true" />
      <div className="wrap nav__bar">
        <a className="skip-link" href="#conteudo">
          Saltar para o conteúdo
        </a>
        <a className="nav__logo" href={home || "#top"}>
          <LogoMark alt="Logótipo da Linea, atendedor de chamadas com IA" />
          <span aria-hidden="true">Linea</span>
        </a>
        <nav className="nav__links" id="nav-links" aria-label="Secções">
          {LINKS.map(([id, label]) => (
            <a key={id} className="nav__link" href={to(id)}>
              {label}
            </a>
          ))}
          <a className="btn btn--primary nav__mobile-cta" href={to("precos")}>
            {PLANS_CTA}
          </a>
        </nav>
        <a className="btn btn--primary btn--sm nav__cta" href={to("precos")}>
          {PLANS_CTA}
        </a>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded="false"
          aria-controls="nav-links"
          aria-label="Abrir menu"
          data-nav-toggle
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export function SiteFooter({ home = "" }: { home?: string }) {
  const to = (id: string) => `${home}#${id}`;
  return (
    <footer className="footer" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing" data-reveal>
          <span className="closing__glow" aria-hidden="true" />
          <h2 id="close-h">
            Experimente a Linea
            <br />
            nas suas chamadas.
          </h2>
          <p>Respondemos por email para marcar a chamada de demonstração.</p>
          <a className="btn btn--primary btn--lg" href={to("pedido")}>
            <PhoneIcon />
            {ACTION}
            <ArrowIcon />
          </a>
        </div>

        <p className="footer__word" aria-hidden="true">
          Linea
        </p>

        <div className="footer__grid">
          <div className="footer__brand">
            <a className="nav__logo" href={home || "#top"}>
              <LogoMark alt="Logótipo da Linea, atendedor de chamadas com IA" />
              <span aria-hidden="true">Linea</span>
            </a>
            <p>Atendedor de chamadas com IA em Portugal. De dia e de noite.</p>
          </div>
          <div className="footer__col">
            <h3>Produto</h3>
            <a href={to("chamadas")}>Painel de chamadas</a>
            <a href={to("passos")}>Como funciona</a>
            <a href={to("fluxo")}>Fluxo das chamadas</a>
          </div>
          <div className="footer__col">
            <h3>Clínicas</h3>
            {LANDING_LINKS.map(link => (
              <a key={link.id} href={asset(landingPath(link.id))}>
                {link.label}
              </a>
            ))}
            <a href={asset(CALC_PATH)}>{CALC_LABEL}</a>
          </div>
          <div className="footer__col">
            <h3>Preços</h3>
            <a href={asset(PRECOS_PATH)}>{PRECOS_LABEL}</a>
            <a href={asset(COMPARACAO_PATH)}>{COMPARACAO_LABEL}</a>
            <a href={to("piloto")}>Período experimental</a>
            <a href={to("perguntas")}>Perguntas frequentes</a>
          </div>
          <div className="footer__col">
            <h3>Confiança</h3>
            <a href={asset(RGPD_PATH)}>{RGPD_LABEL} e privacidade</a>
            <a href={asset("/protecao-de-dados/")}>Proteção de dados</a>
          </div>
          <div className="footer__col">
            <h3>Contacto</h3>
            <a href={to("pedido")}>Formulário de contacto</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            {CONTACT_PHONES.map(phone => (
              <a key={phone.e164} href={`tel:${phone.e164}`}>
                {phone.display}
              </a>
            ))}
          </div>
        </div>
        <div className="footer__legal">
          <span>
            © 2026 Linea. Um produto{" "}
            <a href="https://dongrielabs.com/">Dongrie Labs</a>.
          </span>
          <nav className="footer__legal-links" aria-label="Informação legal">
            {LEGAL_LINKS.map(link => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function ActionBar({ home = "" }: { home?: string }) {
  return (
    <nav className="actionbar" aria-label="Ação rápida" data-actionbar>
      <a className="btn btn--primary" href={`${home}#pedido`}>
        <PhoneIcon />
        {ACTION}
      </a>
    </nav>
  );
}
