/**
 * Páginas de entrada para pesquisas no Google: por especialidade e por cidade.
 * O texto só descreve o que a Linea já faz no site principal. Sem clientes,
 * números nem testemunhos inventados, e sem preços (ficam em /#precos).
 */

export type LandingKind = "hub" | "specialty" | "city";

export type Landing = {
  slug: string;
  kind: LandingKind;
  /** Nome curto para a navegação e os links. */
  label: string;
  /** Título da página (meta title, sem o sufixo do site). */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  /** Cidade, para o schema areaServed. */
  city?: string;
  callsTitle: string;
  /** Pedido de quem liga e o que a Linea faz com ele. */
  calls: readonly (readonly [string, string])[];
  pointsTitle: string;
  points: readonly (readonly [string, string])[];
  faq: readonly (readonly [string, string])[];
};

const AI_NOTICE: readonly [string, string] = [
  "Quem liga sabe que fala com um assistente de IA?",
  "Sim. Logo no início da chamada, a Linea avisa que é um assistente de inteligência artificial. Quem preferir pode deixar recado para a equipa.",
];

const HEALTH_DATA: readonly [string, string] = [
  "E os dados de saúde de quem liga?",
  "A Linea é configurada para pedir só o necessário para marcar ou encaminhar o pedido, e não para recolher informação clínica. Antes de começar, a clínica e a Linea assinam um acordo de tratamento de dados, como prevê o RGPD.",
];

const SAME_NUMBER: readonly [string, string] = [
  "A clínica tem de mudar de número?",
  "Não. A chamada entra no número que a clínica já usa. Para quem liga, nada muda.",
];

const NO_CLINICAL: readonly [string, string] = [
  "A Linea dá conselhos clínicos?",
  "Não. Marca, responde a perguntas práticas e deixa recados. Uma decisão clínica fica sempre com a equipa.",
];

function cityFaq(city: string): readonly (readonly [string, string])[] {
  return [
    [
      `É preciso uma reunião presencial em ${city}?`,
      "Não. Respondemos por email ao pedido e marcamos uma chamada de demonstração, por isso não precisa de nos receber na clínica.",
    ],
    [
      "Em que língua responde?",
      "Em português de Portugal, no número da clínica.",
    ],
    SAME_NUMBER,
    AI_NOTICE,
  ];
}

export const LANDINGS = {
  clinicas: {
    slug: "clinicas",
    kind: "hub",
    label: "Clínicas",
    metaTitle: "Atendedor de Chamadas com IA para Clínicas",
    metaDescription:
      "Atendedor de chamadas com IA para clínicas em Portugal. A Linea atende quando a receção não pode, marca consultas e deixa o recado à equipa.",
    h1: "Atendedor de chamadas para clínicas.",
    lead: "A Linea atende o telefone da clínica quando a receção está ao balcão, à hora de almoço ou depois de fechar. Marca consultas, responde a perguntas práticas e deixa à equipa o que precisa de uma pessoa.",
    callsTitle: "As chamadas de todos os dias numa clínica.",
    calls: [
      [
        "Queria marcar uma consulta para esta semana.",
        "Pergunta o nome e o motivo, consulta a agenda e propõe uma vaga.",
      ],
      [
        "Tenho de desmarcar a consulta de amanhã.",
        "Regista o pedido e envia o recado à equipa, que trata da agenda.",
      ],
      [
        "A que horas abrem ao sábado?",
        "Responde com os horários, a morada e o que a clínica lhe indicou.",
      ],
      [
        "Queria falar com a médica que me seguiu.",
        "Deixa o recado com o nome, o número e o motivo, e envia-o por email.",
      ],
    ],
    pointsTitle: "Porque uma clínica perde chamadas.",
    points: [
      [
        "A receção faz tudo ao mesmo tempo",
        "Quem está ao balcão a receber um paciente não consegue atender o telefone. A Linea atende a chamada que fica por atender.",
      ],
      [
        "Muita gente liga fora de horas",
        "Ao almoço, ao fim do dia ou ao fim de semana. A Linea atende de dia e de noite.",
      ],
      [
        "Um recado em papel perde-se",
        "Cada chamada fica no painel, com a transcrição do que foi dito e o que ficou marcado.",
      ],
    ],
    faq: [NO_CLINICAL, SAME_NUMBER, AI_NOTICE, HEALTH_DATA],
  },

  dentarias: {
    slug: "clinicas/dentarias",
    kind: "specialty",
    label: "Clínicas dentárias",
    metaTitle: "Assistente Telefónico com IA para Clínicas Dentárias",
    metaDescription:
      "Assistente telefónico com IA para clínicas dentárias. A Linea atende enquanto a equipa está na cadeira, marca consultas e passa as urgências à receção.",
    h1: "Atendedor de chamadas para clínicas dentárias.",
    lead: "Enquanto a equipa está na cadeira com um paciente, a Linea atende o telefone. Marca consultas de higiene, revisões e manutenções, e deixa à receção o que precisa de uma pessoa.",
    callsTitle: "O que se ouve ao telefone de uma clínica dentária.",
    calls: [
      [
        "Queria marcar uma higiene oral.",
        "Pergunta o nome, consulta a agenda e propõe a primeira vaga.",
      ],
      [
        "Estou com uma dor de dentes muito forte.",
        "Regista o pedido com o nome e o número, e envia o recado à equipa para decidir como encaixar a urgência.",
      ],
      [
        "Têm acordo com o meu seguro?",
        "Responde com o que a clínica lhe indicou sobre acordos e seguros. Se não souber, deixa o recado.",
      ],
      [
        "É a manutenção do aparelho. Pode ser ao fim da tarde?",
        "Procura vagas ao fim do dia e marca a que servir.",
      ],
    ],
    pointsTitle: "Pensada para a receção de uma clínica dentária.",
    points: [
      [
        "As mãos estão ocupadas",
        "A assistente está na cadeira ou a receber quem chega, e o telefone toca. A Linea atende sem ninguém largar o que está a fazer.",
      ],
      [
        "Pode ouvi-la antes de decidir",
        "A demonstração deste site é a receção de uma clínica dentária fictícia. Pergunte pelos horários ou simule uma marcação no navegador.",
      ],
      [
        "Cada chamada fica escrita",
        "A marcação ou o recado fica no painel e no email, com o que foi dito.",
      ],
    ],
    faq: [
      [
        "A Linea faz triagem de urgências?",
        "Não faz triagem clínica. Regista o pedido de quem tem dor ou outra urgência e passa-o à equipa, que decide o que fazer.",
      ],
      [
        "Posso ouvir como soa antes de experimentar?",
        "Sim. A demonstração do site é a receção de uma clínica dentária fictícia e funciona por convite. Peça-o pelo formulário.",
      ],
      SAME_NUMBER,
      HEALTH_DATA,
    ],
  },

  fisioterapia: {
    slug: "clinicas/fisioterapia",
    kind: "specialty",
    label: "Fisioterapia",
    metaTitle: "Atendedor de Chamadas com IA para Clínicas de Fisioterapia",
    metaDescription:
      "Atendedor de chamadas com IA para clínicas de fisioterapia. A Linea atende durante as sessões, marca avaliações e deixa o recado à equipa.",
    h1: "Atendedor de chamadas para clínicas de fisioterapia.",
    lead: "A meio de uma sessão, o fisioterapeuta não larga o paciente para atender o telefone. A Linea atende por ele, marca a avaliação e deixa o recado para quando a sessão acabar.",
    callsTitle: "O que se ouve ao telefone de uma clínica de fisioterapia.",
    calls: [
      [
        "Queria marcar uma primeira avaliação.",
        "Pergunta o nome e o motivo, consulta a agenda e propõe uma vaga.",
      ],
      [
        "Não posso ir à sessão de quinta.",
        "Regista o pedido e envia o recado à equipa, que pode dar a vaga a outra pessoa.",
      ],
      [
        "Que tratamentos fazem?",
        "Responde com o que a clínica lhe indicou: tratamentos, horários e morada.",
      ],
      [
        "Venho por indicação do médico. O que tenho de levar?",
        "Responde com a informação que a clínica lhe deu. Se não souber, deixa o recado.",
      ],
    ],
    pointsTitle: "Pensada para quem passa o dia em sessões.",
    points: [
      [
        "Sessões seguidas, telefone a tocar",
        "Entre uma sessão e a seguinte não há tempo para devolver chamadas. A Linea atende na hora.",
      ],
      [
        "Serve também quem trabalha sozinho",
        "Um fisioterapeuta sem receção tem na Linea quem atenda enquanto trabalha.",
      ],
      [
        "Tudo no mesmo sítio",
        "As marcações e os recados ficam no painel e chegam por email.",
      ],
    ],
    faq: [NO_CLINICAL, SAME_NUMBER, AI_NOTICE, HEALTH_DATA],
  },

  lisboa: {
    slug: "clinicas/lisboa",
    kind: "city",
    city: "Lisboa",
    label: "Lisboa",
    metaTitle: "Atendedor de Chamadas com IA para Clínicas em Lisboa",
    metaDescription:
      "Atendedor de chamadas com IA para clínicas em Lisboa. A Linea atende no número que a clínica já usa, marca consultas e deixa o recado.",
    h1: "Atendedor de chamadas para clínicas em Lisboa.",
    lead: "A Linea atende o telefone de clínicas em Lisboa no número que já usam, seja um fixo começado por 21 ou um telemóvel. Marca consultas e deixa à equipa o que precisa de uma pessoa.",
    callsTitle: "O que a Linea faz numa clínica em Lisboa.",
    calls: [
      [
        "Queria marcar uma consulta.",
        "Pergunta o nome e o motivo, consulta a agenda e propõe uma vaga.",
      ],
      [
        "Onde ficam e onde posso estacionar?",
        "Responde com a morada e as indicações que a clínica lhe deu.",
      ],
      [
        "Boa noite, ainda dá para marcar para amanhã?",
        "Atende de dia e de noite, mesmo com a receção fechada, e marca na agenda.",
      ],
      [
        "Preciso de falar com alguém da clínica.",
        "Deixa o recado com o nome, o número e o motivo, e envia-o por email.",
      ],
    ],
    pointsTitle: "Feita em Lisboa.",
    points: [
      [
        "Um produto da Dongrie Labs",
        "A Linea é feita pela Dongrie Labs, em Lisboa.",
      ],
      [
        "Para clínicas de várias especialidades",
        "Clínicas dentárias, de fisioterapia e policlínicas. A Linea responde com a informação que cada clínica lhe dá.",
      ],
      [
        "O número fixo não muda",
        "Quem liga para o número de sempre continua a ligar para ele.",
      ],
    ],
    faq: cityFaq("Lisboa"),
  },

  porto: {
    slug: "clinicas/porto",
    kind: "city",
    city: "Porto",
    label: "Porto",
    metaTitle: "Atendedor de Chamadas com IA para Clínicas no Porto",
    metaDescription:
      "Atendedor de chamadas com IA para clínicas no Porto. A Linea atende no número da clínica, marca consultas e envia o recado à equipa.",
    h1: "Atendedor de chamadas para clínicas no Porto.",
    lead: "A Linea atende o telefone de clínicas no Porto no número que já usam, seja um fixo começado por 22 ou um telemóvel. Marca consultas e envia à equipa o recado do que precisa de uma pessoa.",
    callsTitle: "O que a Linea faz numa clínica no Porto.",
    calls: [
      [
        "Queria marcar uma consulta para a próxima semana.",
        "Consulta a agenda e propõe as vagas que há.",
      ],
      [
        "Boa tarde, a esta hora ainda estão abertos?",
        "Atende à hora de almoço, ao fim do dia e ao fim de semana, e responde com os horários da clínica.",
      ],
      ["Que especialidades têm?", "Responde com o que a clínica lhe indicou."],
      [
        "Queria deixar um recado para o meu médico.",
        "Regista o recado e envia-o por email à equipa.",
      ],
    ],
    pointsTitle: "Como começar a partir do Porto.",
    points: [
      [
        "Sem deslocações",
        "O pedido é feito pelo formulário e a demonstração é marcada por email, por chamada.",
      ],
      [
        "Período experimental",
        "Experimente a Linea durante 2 semanas nas chamadas da clínica antes de escolher um plano.",
      ],
      [
        "Para várias especialidades",
        "Clínicas dentárias, de fisioterapia e policlínicas.",
      ],
    ],
    faq: cityFaq("Porto"),
  },

  braga: {
    slug: "clinicas/braga",
    kind: "city",
    city: "Braga",
    label: "Braga",
    metaTitle: "Atendedor de Chamadas com IA para Clínicas em Braga",
    metaDescription:
      "Atendedor de chamadas com IA para clínicas em Braga. A Linea atende no número da clínica, marca consultas e deixa o recado à equipa.",
    h1: "Atendedor de chamadas para clínicas em Braga.",
    lead: "A Linea atende o telefone de clínicas em Braga no número que já usam, seja um fixo começado por 253 ou um telemóvel. Marca consultas e deixa à equipa o que precisa de uma pessoa.",
    callsTitle: "O que a Linea faz numa clínica em Braga.",
    calls: [
      [
        "Queria marcar uma consulta.",
        "Pergunta o nome e o motivo, consulta a agenda e propõe uma vaga.",
      ],
      [
        "Estão abertos amanhã de manhã?",
        "Responde com os horários que a clínica lhe deu.",
      ],
      [
        "Tenho de mudar a hora da consulta.",
        "Regista o pedido e envia o recado à equipa, que trata da agenda.",
      ],
      [
        "Boa noite, queria deixar um recado para a clínica.",
        "Atende mesmo com a clínica fechada. O recado fica registado e chega à equipa por email.",
      ],
    ],
    pointsTitle: "Uma clínica pequena também perde chamadas.",
    points: [
      [
        "Uma pessoa na receção",
        "Quando a mesma pessoa recebe os pacientes e atende o telefone, há chamadas que ficam por atender. A Linea atende essas.",
      ],
      [
        "Sem deslocações",
        "O pedido é feito pelo formulário e a demonstração é marcada por email, por chamada.",
      ],
      [
        "Cada pedido por escrito",
        "As marcações e os recados ficam no painel e chegam por email.",
      ],
    ],
    faq: cityFaq("Braga"),
  },
} as const satisfies Record<string, Landing>;

export type LandingId = keyof typeof LANDINGS;

export const SPECIALTY_IDS = ["dentarias", "fisioterapia"] as const;
export const CITY_IDS = ["lisboa", "porto", "braga"] as const;

/** Caminho público, com barra final (o site usa trailingSlash). */
export function landingPath(id: LandingId): string {
  return `/${LANDINGS[id].slug}/`;
}

/** Links do rodapé e do bloco "Também atendemos". */
export const LANDING_LINKS = [
  { id: "clinicas", label: "Clínicas" },
  { id: "dentarias", label: "Clínicas dentárias" },
  { id: "fisioterapia", label: "Fisioterapia" },
  { id: "lisboa", label: "Clínicas em Lisboa" },
  { id: "porto", label: "Clínicas no Porto" },
  { id: "braga", label: "Clínicas em Braga" },
] as const satisfies readonly { id: LandingId; label: string }[];

/** Página da calculadora de chamadas perdidas. */
export const CALC_PATH = "/clinicas/chamadas-perdidas/";
export const CALC_LABEL = "Calculadora de chamadas perdidas";
