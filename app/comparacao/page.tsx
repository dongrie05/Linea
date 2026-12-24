import {
  SeoPageShell,
  breadcrumbSchema,
  faqSchema,
  seoPageMetadata,
  webPageSchema,
} from "@/components/site/seo-page";
import { asset } from "@/lib/asset";
import {
  COMPARACAO_FAQ,
  COMPARACAO_META_DESCRIPTION,
  COMPARACAO_META_TITLE,
  COMPARACAO_PATH,
  PRECOS_LABEL,
  PRECOS_PATH,
  RGPD_LABEL,
  RGPD_PATH,
} from "@/lib/seo-pages";
import { siteUrl } from "@/lib/site-url";

const url = `${siteUrl}${COMPARACAO_PATH}`;

export const metadata = seoPageMetadata({
  path: COMPARACAO_PATH,
  title: COMPARACAO_META_TITLE,
  description: COMPARACAO_META_DESCRIPTION,
  imageAlt: "Linea, atendedor de chamadas com IA em Portugal",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    webPageSchema({
      url,
      name: COMPARACAO_META_TITLE,
      description: COMPARACAO_META_DESCRIPTION,
    }),
    breadcrumbSchema(url, [
      { name: "Linea", item: `${siteUrl}/` },
      { name: "Comparação", item: url },
    ]),
    faqSchema(url, COMPARACAO_FAQ),
  ],
};

const ROWS = [
  [
    "Disponibilidade",
    "De dia e de noite, no número da empresa.",
    "Em regra, no horário em que a receção está ao serviço.",
    "Depende do horário contratado com o prestador.",
  ],
  [
    "Quando ninguém pode atender",
    "Atende a chamada que ficaria por atender.",
    "A chamada espera ou fica por atender se a pessoa estiver ocupada.",
    "Atende se o contrato cobrir essa hora e houver capacidade.",
  ],
  [
    "Chamadas ao mesmo tempo",
    "Atende no número da empresa quando a equipa não pode largar o telefone.",
    "Uma pessoa atende, em regra, uma chamada de cada vez.",
    "Depende da capacidade contratada.",
  ],
  [
    "Português europeu",
    "Responde em português, no número da empresa.",
    "Sim, se a pessoa da receção o falar.",
    "Depende da equipa e do contrato.",
  ],
  [
    "Agenda e sistemas",
    "Consulta a agenda, marca e deixa o recado no painel e no email.",
    "Usa a agenda e os sistemas da empresa, com o critério de quem atende.",
    "Depende da integração prevista no contrato.",
  ],
  [
    "Custo",
    "Planos mensais publicados, com minutos incluídos. Sem taxa de setup.",
    "Salário, encargos e horário da pessoa. O valor varia com o contrato de trabalho.",
    "Em regra, mensalidade ou cobrança por chamada ou minuto, conforme o contrato.",
  ],
  [
    "Quando faz sentido",
    "Quando a empresa perde chamadas porque a equipa não pode atender, de dia ou fora de horas.",
    "Quando é preciso receber pessoas, decidir no momento ou tratar um caso que pede uma pessoa.",
    "Quando a empresa quer uma equipa humana a atender em volume, com guião definido.",
  ],
] as const;

export default function ComparacaoPage() {
  return (
    <SeoPageShell
      crumb="Comparação"
      h1="Atendedor de chamadas com IA, rececionista ou call center."
      lead="Para uma PME ou uma clínica em Portugal, a escolha depende de quem atende hoje, de quantas chamadas ficam por atender e do que só uma pessoa pode decidir. A comparação abaixo é qualitativa e não cita preços de terceiros."
      faq={COMPARACAO_FAQ}
      faqLead={
        <>
          Os planos da Linea estão na{" "}
          <a className="link" href={asset(PRECOS_PATH)}>
            página de preços
          </a>
          . O tratamento dos dados das chamadas está em{" "}
          <a className="link" href={asset(RGPD_PATH)}>
            RGPD
          </a>
          .
        </>
      }
      related={[
        { href: PRECOS_PATH, label: PRECOS_LABEL },
        { href: RGPD_PATH, label: RGPD_LABEL },
        { href: "/clinicas/", label: "Clínicas" },
      ]}
      jsonLd={jsonLd}
    >
      <section className="section landing__section" aria-labelledby="tabela-h">
        <div className="wrap">
          <h2 id="tabela-h" className="landing__h2">
            Comparação lado a lado.
          </h2>
          <p className="landing__lead seo-lead">
            A tabela descreve o funcionamento habitual de cada opção, com os
            planos e o modo de atendimento que a Linea já publica no site.
          </p>
          <div className="seo-table-wrap">
            <table className="seo-table seo-table--compare">
              <caption>
                Atendedor de chamadas com IA, rececionista e call center em
                Portugal.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Critério</th>
                  <th scope="col">Linea</th>
                  <th scope="col">Rececionista</th>
                  <th scope="col">Call center</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([criterion, linea, reception, callCenter]) => (
                  <tr key={criterion}>
                    <th scope="row">{criterion}</th>
                    <td>{linea}</td>
                    <td>{reception}</td>
                    <td>{callCenter}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section landing__section" aria-labelledby="pme-h">
        <div className="wrap">
          <h2 id="pme-h" className="landing__h2">
            O que isto muda numa PME portuguesa.
          </h2>
          <div className="seo-prose">
            <p>
              Num escritório, numa oficina, num restaurante ou numa loja, o
              telefone toca enquanto alguém está com um cliente. Se ninguém
              atender, a marcação ou o pedido segue muitas vezes para outro
              sítio. A Linea atende no número que a empresa já usa, responde em
              português e deixa o recado ou a marcação registados.
            </p>
            <p>
              Uma rececionista continua a ser a melhor opção para receber
              pessoas, esclarecer um caso fora do guião ou tomar uma decisão que
              só a empresa pode tomar. Um call center pode cobrir volume humano,
              com as regras e o preço do contrato. A Linea entra quando o
              problema é a chamada que ninguém consegue atender.
            </p>
          </div>
        </div>
      </section>

      <section className="section landing__section" aria-labelledby="clinica-h">
        <div className="wrap">
          <h2 id="clinica-h" className="landing__h2">
            Nas clínicas, complementar a receção em vez de a substituir.
          </h2>
          <div className="seo-prose">
            <p>
              Na receção de uma clínica, a mesma pessoa atende o balcão, o
              telefone e quem chega. A Linea atende quando a receção está
              ocupada, à hora de almoço ou depois de fechar. Marca consultas,
              responde a perguntas práticas e deixa à equipa o que precisa de
              uma pessoa.
            </p>
            <p>
              A Linea não dá conselhos clínicos e não faz triagem. Uma urgência
              fica registada e segue para a equipa. Por isso, em muitas clínicas
              faz sentido manter a rececionista e usar a Linea para as chamadas
              que ficariam por atender, em vez de a tratar como substituta da
              receção.
            </p>
            <p>
              Há páginas específicas para{" "}
              <a href={asset("/clinicas/")}>clínicas</a>,{" "}
              <a href={asset("/clinicas/dentarias/")}>clínicas dentárias</a> e{" "}
              <a href={asset("/clinicas/fisioterapia/")}>fisioterapia</a>.
            </p>
          </div>
        </div>
      </section>
    </SeoPageShell>
  );
}
