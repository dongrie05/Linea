/**
 * Páginas de pesquisa: preços, comparação e RGPD.
 * O texto só descreve o que já está no site, nos termos e nas páginas legais.
 * Sem concorrentes, certificações nem números inventados.
 */

export const PRECOS_PATH = "/precos/";
export const COMPARACAO_PATH = "/comparacao/";
export const RGPD_PATH = "/rgpd/";

export const PRECOS_LABEL = "Preços";
export const COMPARACAO_LABEL = "Comparação";
export const RGPD_LABEL = "RGPD";

export const PRECOS_META_TITLE =
  "Preço do Atendedor de Chamadas com IA em Portugal";
export const PRECOS_META_DESCRIPTION =
  "Quanto custa um atendedor de chamadas automático em Portugal. Planos da Linea desde 99 € por mês, com minutos incluídos, preço especial e período experimental de 2 semanas.";

export const COMPARACAO_META_TITLE =
  "Atendedor de Chamadas com IA, Rececionista ou Call Center";
export const COMPARACAO_META_DESCRIPTION =
  "Comparação prática para PMEs em Portugal: atendedor de chamadas com IA, rececionista e call center. Disponibilidade, língua, agenda e quando cada opção faz sentido.";

export const RGPD_META_TITLE =
  "Atendedor de Chamadas com IA e RGPD em Portugal";
export const RGPD_META_DESCRIPTION =
  "Como a Linea trata os dados das chamadas ao abrigo do RGPD em Portugal: aviso no início, minimização, conservação, eliminação e direitos de quem liga.";

export const PRECOS_FAQ = [
  [
    "Quanto custa um atendedor de chamadas automático em Portugal?",
    "Na Linea, o Starter custa 99 € por mês com 400 minutos, o Growth 249 € por mês com 1000 minutos e o Pro 499 € por mês com 2500 minutos. Nos primeiros 3 meses o preço especial é 74 €, 189 € e 374 €. Os valores não incluem IVA.",
  ],
  [
    "O que está incluído em todos os planos?",
    "Todos os planos atendem no número que a empresa já usa, respondem em português, marcam consultas ou reservas e deixam o recado no painel e no email. Não há taxa de setup. As confirmações por WhatsApp ou SMS dependem do plano: o Starter não inclui mensagens.",
  ],
  [
    "Como funciona o período experimental de 2 semanas?",
    "Pode experimentar a Linea durante 2 semanas nas chamadas da empresa. A caução é 29 € no Starter, 89 € no Growth e 179 € no Pro. É devolvida se avançar para um plano. Depois do período experimental, paga o preço especial nos primeiros 3 meses.",
  ],
  [
    "Como são cobrados os minutos extra?",
    "Os minutos incluídos correspondem ao tempo de chamada atendido pela Linea. Se ultrapassar os minutos do plano, cada minuto adicional custa 0,30 € no Starter e 0,25 € no Growth e no Pro.",
  ],
  [
    "Os preços incluem IVA?",
    "Não. Os preços no site são mensais, em euros, e não incluem IVA, que acresce à taxa legal em vigor.",
  ],
  [
    "Posso cancelar quando quiser?",
    "Sim. O cancelamento fica disponível a qualquer momento, nas condições da proposta ou do contrato.",
  ],
] as const;

export const COMPARACAO_FAQ = [
  [
    "A Linea substitui a rececionista?",
    "Não substitui uma decisão que só uma pessoa da empresa pode tomar. Atende quando ninguém atende. Numa clínica ou numa PME, faz muitas vezes sentido complementar a receção: a pessoa continua no balcão e a Linea atende a chamada que ficaria por atender.",
  ],
  [
    "Quando faz sentido um call center?",
    "Um call center faz sentido quando a empresa precisa de uma equipa humana a atender em volume, com guião e horário definidos no contrato. O custo e a cobertura dependem desse contrato. A Linea é um atendedor automático no número da empresa, com planos mensais publicados.",
  ],
  [
    "A Linea atende fora de horas?",
    "Sim. A Linea atende de dia e de noite, incluindo almoço, fim do dia e fim de semana, quando a equipa não pode largar o que está a fazer.",
  ],
  [
    "Em que língua responde a Linea?",
    "Em português, no número da empresa. Quem liga ouve o aviso de que fala com um assistente de inteligência artificial e pode deixar recado para a equipa.",
  ],
  [
    "A Linea marca na agenda da empresa?",
    "Sim. A Linea consulta a agenda, propõe uma vaga e deixa a marcação ou o recado no painel e no email. As confirmações por WhatsApp ou SMS dependem do plano.",
  ],
] as const;

export const RGPD_FAQ = [
  [
    "Quem é o responsável pelos dados de quem liga?",
    "A empresa que usa a Linea é a responsável pelo tratamento. A Linea é subcontratante: trata os dados só para prestar o serviço e segundo as instruções do cliente. Antes de começar, as duas partes assinam um acordo de tratamento de dados.",
  ],
  [
    "Quem liga sabe que fala com um assistente de IA?",
    "Sim. Logo no início da chamada, a Linea avisa que é um assistente de inteligência artificial. Quem preferir pode deixar recado para a equipa.",
  ],
  [
    "Que dados a Linea pede durante a chamada?",
    "Pede só o necessário para tratar o pedido, como o nome, o motivo e a data pretendida. Numa clínica, não é configurada para recolher informação clínica.",
  ],
  [
    "Durante quanto tempo ficam guardados os dados das chamadas?",
    "Os dados das chamadas, incluindo as transcrições, são guardados até 3 meses e depois apagados, salvo instrução diferente do cliente. No fim do contrato, a Linea apaga ou devolve os dados, conforme o cliente escolher.",
  ],
  [
    "Como pode quem ligou exercer os seus direitos?",
    "Quem ligou pode pedir acesso, retificação, apagamento, limitação, portabilidade ou oposição junto da empresa para a qual ligou. Se contactar a Linea diretamente, o pedido é encaminhado para essa empresa. Também pode apresentar reclamação à CNPD.",
  ],
  [
    "Os dados das chamadas saem da União Europeia?",
    "As chamadas e as transcrições são tratadas pela Vapi, nos Estados Unidos. A Telnyx faz a ligação telefónica e o envio de SMS. Quando um fornecedor trata dados fora do Espaço Económico Europeu, a transferência assenta nas garantias do RGPD, como as cláusulas contratuais tipo aprovadas pela Comissão Europeia.",
  ],
] as const;

export const SEO_PAGE_LINKS = [
  { href: PRECOS_PATH, label: PRECOS_LABEL },
  { href: COMPARACAO_PATH, label: COMPARACAO_LABEL },
  { href: RGPD_PATH, label: RGPD_LABEL },
] as const;
