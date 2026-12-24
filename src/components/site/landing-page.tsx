import type { Metadata } from "next";
import { ActionBar, SiteFooter, SiteNav } from "@/components/site/chrome";
import { ArrowIcon, CheckIcon, PhoneIcon } from "@/components/site/logo";
import { MissedCallsCalculator } from "@/components/site/missed-calls-calculator";
import { SiteMotion } from "@/components/site/motion";
import { asset } from "@/lib/asset";
import {
  CALC_LABEL,
  CALC_PATH,
  LANDINGS,
  LANDING_LINKS,
  type Landing,
  type LandingId,
  landingPath,
} from "@/lib/landing";
import { PLANS_PRICES_CTA, TRIAL_CTA } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";

const home = asset("/");

/** Metadados de cada página: título curto, canónico e Open Graph. */
export function landingMetadata(id: LandingId): Metadata {
  const page: Landing = LANDINGS[id];
  const url = `${siteUrl}${landingPath(id)}`;
  const title = `${page.metaTitle} | Linea`;
  return {
    title: { absolute: title },
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: page.metaDescription,
      url,
      siteName: "Linea",
      type: "website",
      locale: "pt_PT",
      images: [
        {
          url: `${siteUrl}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: "Linea, atendedor de chamadas com IA para clínicas",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.metaDescription,
      images: [`${siteUrl}/og-image.jpg`],
    },
  };
}

function structuredData(id: LandingId, page: Landing) {
  const url = `${siteUrl}${landingPath(id)}`;
  const crumbs = [
    { name: "Linea", item: `${siteUrl}/` },
    ...(id === "clinicas"
      ? []
      : [{ name: "Clínicas", item: `${siteUrl}${landingPath("clinicas")}` }]),
    { name: page.label, item: url },
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: "pt-PT",
        isPartOf: { "@id": `${siteUrl}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: c.item,
        })),
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.metaTitle,
        serviceType: "Atendimento telefónico automático",
        description: page.metaDescription,
        url,
        provider: { "@id": `${siteUrl}/#organization` },
        audience: {
          "@type": "BusinessAudience",
          audienceType: page.kind === "specialty" ? page.label : "Clínicas",
        },
        areaServed: { "@type": "Country", name: "Portugal" },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        inLanguage: "pt-PT",
        isPartOf: { "@id": `${url}#webpage` },
        mainEntity: page.faq.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        })),
      },
    ],
  };
}

/** Página de entrada por especialidade, com o mesmo cabeçalho e rodapé do site. */
export function LandingPage({ id }: { id: LandingId }) {
  const page: Landing = LANDINGS[id];
  const others = LANDING_LINKS.filter(link => link.id !== id);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(id, page)),
        }}
      />
      <SiteMotion />
      <SiteNav home={home} />
      <main id="top" className="landing">
        <div className="wrap" id="conteudo">
          <nav className="crumbs" aria-label="Caminho">
            <a href={home}>Linea</a>
            {id !== "clinicas" ? (
              <>
                <span aria-hidden="true">/</span>
                <a href={asset(landingPath("clinicas"))}>Clínicas</a>
              </>
            ) : null}
            <span aria-hidden="true">/</span>
            <span aria-current="page">{page.label}</span>
          </nav>

          <header className="landing__head">
            <h1>{page.h1}</h1>
            <p className="landing__lead">{page.lead}</p>
            <div className="landing__actions">
              <a className="btn btn--primary btn--lg" href={`${home}#pedido`}>
                <PhoneIcon />
                {TRIAL_CTA}
              </a>
              <a className="btn btn--ghost btn--lg" href={asset("/precos/")}>
                {PLANS_PRICES_CTA}
              </a>
            </div>
          </header>
        </div>

        <section className="section landing__section" aria-labelledby="calls-h">
          <div className="wrap">
            <h2 id="calls-h" className="landing__h2">
              {page.callsTitle}
            </h2>
            <ul className="landing__calls">
              {page.calls.map(([said, does]) => (
                <li key={said} className="landing__call">
                  <p className="landing__said">«{said}»</p>
                  <p className="landing__does">
                    <CheckIcon />
                    {does}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section landing__section" id="calculadora">
          <div className="wrap">
            <MissedCallsCalculator headingId="calc-h" />
          </div>
        </section>

        <section
          className="section landing__section"
          aria-labelledby="points-h"
        >
          <div className="wrap">
            <h2 id="points-h" className="landing__h2">
              {page.pointsTitle}
            </h2>
            <ul className="landing__points">
              {page.points.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section landing__section" aria-labelledby="faq-h">
          <div className="wrap faq-wrap">
            <div className="faq-side">
              <h2 id="faq-h" className="landing__h2">
                Perguntas frequentes.
              </h2>
              <p className="head__text">
                Como a Linea trata os dados das chamadas está em{" "}
                <a className="link" href={asset("/rgpd/")}>
                  RGPD
                </a>{" "}
                e em{" "}
                <a className="link" href={asset("/protecao-de-dados/")}>
                  Segurança e Proteção de Dados
                </a>
                . Os planos estão em{" "}
                <a className="link" href={asset("/precos/")}>
                  preços
                </a>
                . A comparação com rececionista e call center está em{" "}
                <a className="link" href={asset("/comparacao/")}>
                  comparação
                </a>
                .
              </p>
            </div>
            <div className="faq">
              {page.faq.map(([q, a], i) => (
                <details className="faq__item" key={q} open={i === 0}>
                  <summary>
                    {q}
                    <span className="faq__icon" aria-hidden="true" />
                  </summary>
                  <div className="faq__body">
                    <p>{a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section landing__section" aria-labelledby="more-h">
          <div className="wrap">
            <h2 id="more-h" className="landing__h2">
              A Linea noutras clínicas.
            </h2>
            <ul className="landing__more">
              {others.map(link => (
                <li key={link.id}>
                  <a className="link" href={asset(landingPath(link.id))}>
                    {link.label} <ArrowIcon />
                  </a>
                </li>
              ))}
              <li>
                <a className="link" href={asset(CALC_PATH)}>
                  {CALC_LABEL} <ArrowIcon />
                </a>
              </li>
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
