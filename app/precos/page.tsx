import {
  SeoPageShell,
  breadcrumbSchema,
  faqSchema,
  seoPageMetadata,
  webPageSchema,
} from "@/components/site/seo-page";
import { asset } from "@/lib/asset";
import {
  COMPARACAO_LABEL,
  COMPARACAO_PATH,
  PRECOS_FAQ,
  PRECOS_META_DESCRIPTION,
  PRECOS_META_TITLE,
  PRECOS_PATH,
  RGPD_LABEL,
  RGPD_PATH,
} from "@/lib/seo-pages";
import {
  MESSAGES_NOTE,
  PILOT,
  PLANS,
  formatEuro,
  planMessagesLabel,
} from "@/lib/site";
import { siteUrl } from "@/lib/site-url";

const url = `${siteUrl}${PRECOS_PATH}`;

export const metadata = seoPageMetadata({
  path: PRECOS_PATH,
  title: PRECOS_META_TITLE,
  description: PRECOS_META_DESCRIPTION,
  imageAlt: "Linea, atendedor de chamadas com IA em Portugal",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    webPageSchema({
      url,
      name: PRECOS_META_TITLE,
      description: PRECOS_META_DESCRIPTION,
    }),
    breadcrumbSchema(url, [
      { name: "Linea", item: `${siteUrl}/` },
      { name: "Preços", item: url },
    ]),
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "Linea, atendedor de chamadas com IA",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: siteUrl,
      inLanguage: "pt-PT",
      description: PRECOS_META_DESCRIPTION,
      provider: { "@id": `${siteUrl}/#organization` },
      offers: PLANS.map(plan => ({
        "@type": "Offer",
        name: `${plan.name}: atendedor de chamadas`,
        price: String(plan.priceEur),
        priceCurrency: "EUR",
        description: `${plan.minutesPerMonth} minutos por mês. ${plan.messagesPerMonth > 0 ? `${plan.messagesPerMonth} mensagens por WhatsApp ou SMS por mês.` : "Sem mensagens incluídas."} Minuto extra a ${formatEuro(plan.extraMinuteEur)} €. Preço especial de ${plan.founderPriceEur} € por mês nos primeiros ${PILOT.specialMonths} meses. Período experimental de ${PILOT.trialWeeks} semanas.`,
        availability: "https://schema.org/InStock",
        url,
      })),
    },
    faqSchema(url, PRECOS_FAQ),
  ],
};

const INCLUDED = [
  [
    "No número da empresa",
    "A chamada entra no número que a empresa já usa. Não muda nada para quem liga.",
  ],
  [
    "Resposta em português",
    "A Linea pergunta o nome e o motivo, consulta a agenda e responde ao que lhe perguntam.",
  ],
  [
    "Marcação e recado",
    "A marcação ou o recado fica no painel e no email. As confirmações por WhatsApp ou SMS dependem do plano.",
  ],
  [
    "Sem taxa de setup",
    "Os três planos não têm taxa de setup. O volume conta em minutos incluídos em cada plano.",
  ],
] as const;

export default function PrecosPage() {
  return (
    <SeoPageShell
      crumb="Preços"
      h1="Quanto custa um atendedor de chamadas com IA em Portugal."
      lead="Os planos da Linea são mensais, com minutos incluídos. O Starter começa nos 99 € por mês. Há preço especial nos primeiros 3 meses e um período experimental de 2 semanas."
      faq={PRECOS_FAQ}
      faqLead={
        <>
          Faturação, minutos e cancelamento. Os planos também estão na{" "}
          <a className="link" href={asset("/#precos")}>
            página inicial
          </a>
          .
        </>
      }
      related={[
        { href: COMPARACAO_PATH, label: COMPARACAO_LABEL },
        { href: RGPD_PATH, label: RGPD_LABEL },
        { href: "/clinicas/", label: "Clínicas" },
      ]}
      jsonLd={jsonLd}
      secondaryHref={COMPARACAO_PATH}
      secondaryLabel="Comparar opções"
    >
      <section className="section landing__section" aria-labelledby="tabela-h">
        <div className="wrap">
          <h2 id="tabela-h" className="landing__h2">
            Planos e preços da Linea.
          </h2>
          <p className="landing__lead seo-lead">
            Valores mensais, em euros, sem IVA. {MESSAGES_NOTE} O minuto extra
            custa 0,30 € no Starter e 0,25 € no Growth e no Pro.
          </p>
          <div className="seo-table-wrap">
            <table className="seo-table">
              <caption>
                Planos oficiais da Linea. Preço especial nos primeiros 3 meses.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Plano</th>
                  <th scope="col">Preço mensal</th>
                  <th scope="col">Preço especial</th>
                  <th scope="col">Minutos</th>
                  <th scope="col">Minuto extra</th>
                  <th scope="col">Mensagens</th>
                  <th scope="col">Caução do teste</th>
                </tr>
              </thead>
              <tbody>
                {PLANS.map(plan => (
                  <tr key={plan.id}>
                    <th scope="row">{plan.name}</th>
                    <td>{plan.priceEur} €</td>
                    <td>{plan.founderPriceEur} €</td>
                    <td>{plan.minutesPerMonth}</td>
                    <td>{formatEuro(plan.extraMinuteEur)} €</td>
                    <td>{planMessagesLabel(plan.messagesPerMonth)}</td>
                    <td>{plan.depositEur} €</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        className="section landing__section"
        aria-labelledby="incluido-h"
      >
        <div className="wrap">
          <h2 id="incluido-h" className="landing__h2">
            O que está incluído em todos os planos.
          </h2>
          <ul className="landing__points">
            {INCLUDED.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section landing__section" aria-labelledby="teste-h">
        <div className="wrap">
          <h2 id="teste-h" className="landing__h2">
            Como funciona o período experimental.
          </h2>
          <div className="seo-prose">
            <p>
              O período experimental dura {PILOT.trialWeeks} semanas. Serve para
              experimentar a Linea nas chamadas da empresa antes de avançar para
              um plano.
            </p>
            <p>
              A caução depende do plano: Starter 29 €, Growth 89 € e Pro 179 €.
              É devolvida se avançar para um plano. As restantes condições
              constam da proposta.
            </p>
            <p>
              Depois do período experimental, o preço especial aplica-se aos
              primeiros {PILOT.specialMonths} meses: Starter 74 €, Growth 189 €
              e Pro 374 €. A seguir, o preço mensal é 99 €, 249 € e 499 €.
            </p>
          </div>
        </div>
      </section>
    </SeoPageShell>
  );
}
