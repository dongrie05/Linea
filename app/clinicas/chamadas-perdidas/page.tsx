import type { Metadata } from "next";
import { ActionBar, SiteFooter, SiteNav } from "@/components/site/chrome";
import { ArrowIcon } from "@/components/site/logo";
import { MissedCallsCalculator } from "@/components/site/missed-calls-calculator";
import { SiteMotion } from "@/components/site/motion";
import { asset } from "@/lib/asset";
import {
  CALC_LABEL,
  CALC_PATH,
  LANDING_LINKS,
  landingPath,
} from "@/lib/landing";
import { siteUrl } from "@/lib/site-url";

const home = asset("/");
const url = `${siteUrl}${CALC_PATH}`;
const title = "Calculadora de Chamadas Perdidas para Clínicas | Linea";
const description =
  "Quanto perde a sua clínica com as chamadas que ninguém atende? Ponha três números e veja a conta por semana, por mês e por ano.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "Linea",
    type: "website",
    locale: "pt_PT",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Calculadora de chamadas perdidas da Linea",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${siteUrl}/og-image.jpg`],
  },
};

const COUNT_TIPS = [
  [
    "Veja o registo do telefone",
    "Muitos telefones e centrais guardam a lista de chamadas não atendidas. Some as de uma semana normal.",
  ],
  [
    "Conte as que chegam fora de horas",
    "As chamadas à hora de almoço, ao fim do dia e ao fim de semana também contam, mesmo que ninguém as veja.",
  ],
  [
    "Pergunte à receção",
    "Quem atende sabe em que alturas o telefone toca sem ninguém poder pegar nele.",
  ],
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: "pt-PT",
      isPartOf: { "@id": `${siteUrl}/#website` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { name: "Linea", item: `${siteUrl}/` },
        { name: "Clínicas", item: `${siteUrl}${landingPath("clinicas")}` },
        { name: CALC_LABEL, item: url },
      ].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: c.item,
      })),
    },
  ],
};

export default function ChamadasPerdidasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteMotion />
      <SiteNav home={home} />
      <main id="top" className="landing">
        <div className="wrap" id="conteudo">
          <nav className="crumbs" aria-label="Caminho">
            <a href={home}>Linea</a>
            <span aria-hidden="true">/</span>
            <a href={asset(landingPath("clinicas"))}>Clínicas</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{CALC_LABEL}</span>
          </nav>
          <header className="landing__head">
            <h1>Calculadora de chamadas perdidas para clínicas.</h1>
            <p className="landing__lead">
              Quanto deixa de marcar a sua clínica com as chamadas que ninguém
              atende? Ponha três números e veja a conta por semana, por mês e
              por ano.
            </p>
          </header>
        </div>

        <section className="section landing__section">
          <div className="wrap">
            <MissedCallsCalculator
              headingId="calc-h"
              title="Faça a conta com os números da sua clínica."
            />
          </div>
        </section>

        <section className="section landing__section" aria-labelledby="tips-h">
          <div className="wrap">
            <h2 id="tips-h" className="landing__h2">
              Como saber quantas chamadas ficam por atender.
            </h2>
            <ul className="landing__points">
              {COUNT_TIPS.map(([tip, text]) => (
                <li key={tip}>
                  <h3>{tip}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section landing__section" aria-labelledby="how-h">
          <div className="wrap">
            <h2 id="how-h" className="landing__h2">
              Como é feita a conta.
            </h2>
            <p className="landing__lead">
              Multiplicamos as chamadas por atender numa semana pela parte que
              seria uma marcação e pelo valor médio de uma consulta. O mês usa
              52 semanas a dividir por 12. A conta não inclui as consultas
              seguintes de quem marca, nem quem desiste e liga para outra
              clínica.
            </p>
          </div>
        </section>

        <section className="section landing__section" aria-labelledby="more-h">
          <div className="wrap">
            <h2 id="more-h" className="landing__h2">
              A Linea nas clínicas.
            </h2>
            <ul className="landing__more">
              {LANDING_LINKS.map(link => (
                <li key={link.id}>
                  <a className="link" href={asset(landingPath(link.id))}>
                    {link.label} <ArrowIcon />
                  </a>
                </li>
              ))}
              <li>
                <a className="link" href={asset("/precos/")}>
                  Preços <ArrowIcon />
                </a>
              </li>
              <li>
                <a className="link" href={asset("/comparacao/")}>
                  Comparação <ArrowIcon />
                </a>
              </li>
              <li>
                <a className="link" href={asset("/rgpd/")}>
                  RGPD <ArrowIcon />
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter home={home} />
      <ActionBar home={home} />
    </>
  );
}
