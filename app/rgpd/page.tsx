import {
  SeoPageShell,
  breadcrumbSchema,
  faqSchema,
  seoPageMetadata,
  webPageSchema,
} from "@/components/site/seo-page";
import { asset } from "@/lib/asset";
import { CONTACT_EMAIL } from "@/lib/contact";
import {
  COMPARACAO_LABEL,
  COMPARACAO_PATH,
  PRECOS_LABEL,
  PRECOS_PATH,
  RGPD_FAQ,
  RGPD_META_DESCRIPTION,
  RGPD_META_TITLE,
  RGPD_PATH,
} from "@/lib/seo-pages";
import { siteUrl } from "@/lib/site-url";

const url = `${siteUrl}${RGPD_PATH}`;

export const metadata = seoPageMetadata({
  path: RGPD_PATH,
  title: RGPD_META_TITLE,
  description: RGPD_META_DESCRIPTION,
  imageAlt: "Linea, atendedor de chamadas com IA em Portugal",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    webPageSchema({
      url,
      name: RGPD_META_TITLE,
      description: RGPD_META_DESCRIPTION,
    }),
    breadcrumbSchema(url, [
      { name: "Linea", item: `${siteUrl}/` },
      { name: "RGPD", item: url },
    ]),
    faqSchema(url, RGPD_FAQ),
  ],
};

const POINTS = [
  [
    "A empresa decide, a Linea trata",
    "Quando a Linea atende as chamadas de uma clínica ou de outra empresa, essa empresa é a responsável pelo tratamento. A Linea é subcontratante, nos termos do artigo 28.º do RGPD.",
  ],
  [
    "Aviso no início da chamada",
    "Logo no início, a Linea avisa que é um assistente de inteligência artificial. Quem preferir pode deixar recado para a equipa.",
  ],
  [
    "Só o necessário",
    "A Linea pede o nome, o motivo e o que for preciso para marcar ou encaminhar. Numa clínica, não é configurada para recolher informação clínica.",
  ],
  [
    "Conservação e eliminação",
    "Os dados das chamadas, incluindo as transcrições, ficam até 3 meses e depois são apagados, salvo instrução diferente do cliente.",
  ],
] as const;

export default function RgpdPage() {
  return (
    <SeoPageShell
      crumb="RGPD"
      h1="Atendedor de chamadas com IA e RGPD em Portugal."
      lead="Esta página explica, em linguagem prática, como a Linea trata os dados das chamadas que atende por conta de empresas em Portugal. A política legal do site continua em Privacidade. O detalhe contratual está em Segurança e Proteção de Dados."
      faq={RGPD_FAQ}
      faqLead={
        <>
          Os dados de quem visita o site estão na{" "}
          <a className="link" href={asset("/privacidade/")}>
            Política de Privacidade
          </a>
          . O texto legal do serviço está em{" "}
          <a className="link" href={asset("/protecao-de-dados/")}>
            Segurança e Proteção de Dados
          </a>
          .
        </>
      }
      related={[
        { href: PRECOS_PATH, label: PRECOS_LABEL },
        { href: COMPARACAO_PATH, label: COMPARACAO_LABEL },
        { href: "/clinicas/", label: "Clínicas" },
      ]}
      jsonLd={jsonLd}
    >
      <section className="section landing__section" aria-labelledby="dados-h">
        <div className="wrap">
          <h2 id="dados-h" className="landing__h2">
            Como funcionam os dados das chamadas.
          </h2>
          <ul className="landing__points">
            {POINTS.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section landing__section" aria-labelledby="trata-h">
        <div className="wrap">
          <h2 id="trata-h" className="landing__h2">
            Que dados entram no atendimento.
          </h2>
          <div className="seo-prose">
            <p>Nas chamadas, a Linea trata:</p>
            <ul>
              <li>o número de telefone de quem liga e a data e hora;</li>
              <li>
                o que a pessoa diz e que é preciso para tratar o pedido, como o
                nome, o motivo e a data pretendida;
              </li>
              <li>
                os dados da marcação ou do recado que fica para a empresa;
              </li>
              <li>
                o número para onde seguem as confirmações por SMS ou WhatsApp,
                quando o plano as inclui.
              </li>
            </ul>
            <p>
              As chamadas são transcritas. A transcrição fica guardada para a
              empresa ver o que foi dito e o que ficou marcado. O áudio só é
              usado na medida necessária para o assistente aceder à chamada e a
              tratar.
            </p>
            <p>
              Estes dados servem só para prestar o serviço: atender, marcar,
              confirmar e registar. A Linea não os vende e não os usa para
              publicidade.
            </p>
          </div>
        </div>
      </section>

      <section className="section landing__section" aria-labelledby="saude-h">
        <div className="wrap">
          <h2 id="saude-h" className="landing__h2">
            Dados de saúde numa clínica.
          </h2>
          <div className="seo-prose">
            <p>
              O motivo de uma consulta pode revelar informação sobre a saúde de
              quem liga, que o RGPD protege de forma reforçada no artigo 9.º. A
              Linea é configurada para pedir apenas o necessário para marcar ou
              encaminhar o pedido.
            </p>
            <p>
              Antes de começar, a clínica e a Linea assinam um acordo de
              tratamento de dados, como prevê o RGPD. Esse acordo define o que
              se trata, durante quanto tempo, com que medidas de segurança e com
              que subcontratantes.
            </p>
          </div>
        </div>
      </section>

      <section className="section landing__section" aria-labelledby="prazo-h">
        <div className="wrap">
          <h2 id="prazo-h" className="landing__h2">
            Conservação, eliminação e fornecedores.
          </h2>
          <div className="seo-prose">
            <p>
              Os dados das chamadas, incluindo as transcrições, são guardados
              até 3 meses e depois apagados, salvo instrução diferente do
              cliente. No fim do contrato, a Linea apaga ou devolve os dados,
              conforme o cliente escolher.
            </p>
            <p>
              Para funcionar, a Linea recorre a fornecedores de telefonia, de
              reconhecimento de voz e de inteligência artificial, de envio de
              mensagens e de alojamento. As chamadas e as transcrições são
              tratadas pela Vapi, nos Estados Unidos. A ligação telefónica e o
              envio de SMS são feitos pela Telnyx. As confirmações por WhatsApp,
              quando o plano as inclui, seguem pelo WhatsApp Business, da Meta.
            </p>
            <p>
              Quando um fornecedor trata dados fora do Espaço Económico Europeu,
              a transferência assenta nas garantias previstas no RGPD, como as
              cláusulas contratuais tipo aprovadas pela Comissão Europeia. Na
              Vapi, os dados em bruto de cada chamada são apagados
              automaticamente no fim do prazo de retenção do plano contratado.
            </p>
            <p>
              O site da Linea é servido por ligação cifrada. O acesso aos dados
              fica limitado a quem precisa deles para prestar o serviço. As
              medidas em vigor estão descritas no acordo de tratamento de dados
              com cada cliente.
            </p>
          </div>
        </div>
      </section>

      <section
        className="section landing__section"
        aria-labelledby="direitos-h"
      >
        <div className="wrap">
          <h2 id="direitos-h" className="landing__h2">
            Direitos de quem liga e enquadramento em Portugal.
          </h2>
          <div className="seo-prose">
            <p>
              O RGPD aplica-se em Portugal e no resto da União Europeia. Quem
              ligou para uma empresa que usa a Linea pode pedir o acesso, a
              retificação, o apagamento, a limitação, a portabilidade e opor-se
              a um tratamento baseado no interesse legítimo, junto dessa
              empresa.
            </p>
            <p>
              Se contactar a Linea diretamente, o pedido é encaminhado e a
              empresa recebe ajuda para responder. A autoridade de controlo em
              Portugal é a Comissão Nacional de Proteção de Dados (
              <a href="https://www.cnpd.pt/">www.cnpd.pt</a>).
            </p>
            <p>
              Questões de clientes sobre proteção de dados:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Os dados
              de quem visita o site estão na{" "}
              <a href={asset("/privacidade/")}>Política de Privacidade</a>.
            </p>
          </div>
        </div>
      </section>
    </SeoPageShell>
  );
}
