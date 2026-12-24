import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ActionBar, SiteFooter, SiteNav } from "@/components/site/chrome";
import { ArrowIcon, PhoneIcon } from "@/components/site/logo";
import { SiteMotion } from "@/components/site/motion";
import { asset } from "@/lib/asset";
import { PLANS_PRICES_CTA, TRIAL_CTA } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";

const home = asset("/");

export function seoPageMetadata({
  path,
  title,
  description,
  imageAlt,
}: {
  path: string;
  title: string;
  description: string;
  imageAlt: string;
}): Metadata {
  const url = `${siteUrl}${path}`;
  const absoluteTitle = `${title} | Linea`;
  return {
    title: { absolute: absoluteTitle },
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: absoluteTitle,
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
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle,
      description,
      images: [`${siteUrl}/og-image.jpg`],
    },
  };
}

export function faqSchema(
  url: string,
  faq: readonly (readonly [string, string])[]
) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    inLanguage: "pt-PT",
    isPartOf: { "@id": `${url}#webpage` },
    mainEntity: faq.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function breadcrumbSchema(
  url: string,
  crumbs: readonly { name: string; item: string }[]
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  };
}

export function webPageSchema({
  url,
  name,
  description,
}: {
  url: string;
  name: string;
  description: string;
}) {
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "pt-PT",
    isPartOf: { "@id": `${siteUrl}/#website` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };
}

export function SeoPageShell({
  crumb,
  h1,
  lead,
  faq,
  faqLead,
  related,
  jsonLd,
  secondaryHref = "/precos/",
  secondaryLabel = PLANS_PRICES_CTA,
  children,
}: {
  crumb: string;
  h1: string;
  lead: string;
  faq: readonly (readonly [string, string])[];
  faqLead: ReactNode;
  related: readonly { href: string; label: string }[];
  jsonLd: unknown;
  secondaryHref?: string;
  secondaryLabel?: string;
  children: ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteMotion />
      <SiteNav home={home} />
      <main id="top" className="landing">
        <div className="wrap" id="conteudo">
          <nav className="crumbs" aria-label="Caminho">
            <a href={home}>Linea</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{crumb}</span>
          </nav>
          <header className="landing__head">
            <h1>{h1}</h1>
            <p className="landing__lead">{lead}</p>
            <div className="landing__actions">
              <a className="btn btn--primary btn--lg" href={`${home}#pedido`}>
                <PhoneIcon />
                {TRIAL_CTA}
              </a>
              <a className="btn btn--ghost btn--lg" href={asset(secondaryHref)}>
                {secondaryLabel}
              </a>
            </div>
          </header>
        </div>

        {children}

        <section className="section landing__section" aria-labelledby="faq-h">
          <div className="wrap faq-wrap">
            <div className="faq-side">
              <h2 id="faq-h" className="landing__h2">
                Perguntas frequentes.
              </h2>
              <p className="head__text">{faqLead}</p>
            </div>
            <div className="faq">
              {faq.map(([q, a], i) => (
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
              Continuar a ler.
            </h2>
            <ul className="landing__more">
              {related.map(link => (
                <li key={link.href}>
                  <a className="link" href={asset(link.href)}>
                    {link.label} <ArrowIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter home={home} />
      <ActionBar home={home} />
    </>
  );
}
