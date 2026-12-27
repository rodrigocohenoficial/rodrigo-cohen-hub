// Curso gratuito "Do Zero ao Primeiro Trade" (/curso-day-trade).
// Enquanto CURSO_NO_AR for false, as páginas só abrem fora da produção:
// dá pra revisar no preview da Vercel sem o público ver.
export const CURSO_NO_AR = false;

export const cursoVisivel =
  CURSO_NO_AR || process.env.VERCEL_ENV !== "production";

export const CURSO_URL = "/curso-day-trade";

// Abertura de conta pelo link do Rodrigo, com a origem marcada
export const LINK_ITERA_CURSO =
  "https://iterainvestimentos.com.br/cohen?utm_source=site&utm_campaign=curso-day-trade&utm_content=aula-2";

export interface Aula {
  numero: number;
  titulo: string;
  resumo: string;
  // Só aula com slug tem página própria
  slug?: string;
  // Aberta: assiste sem cadastro
  aberta?: boolean;
  // Endereço do vídeo (mp4). Sem ele, a página mostra só o texto.
  video?: string;
}

export interface Modulo {
  titulo: string;
  aulas: Aula[];
}

export const MODULOS: Modulo[] = [
  {
    titulo: "Como se ganha dinheiro no day trade",
    aulas: [
      {
        numero: 1,
        slug: "como-se-ganha-dinheiro-no-day-trade",
        aberta: true,
        titulo: "Como se ganha dinheiro no day trade",
        resumo:
          "De onde vem o ganho, quanto vale cada ponto e a conta que o trader faz antes de entrar.",
      },
      {
        numero: 2,
        slug: "sua-porta-de-entrada",
        titulo: "Sua porta de entrada: conta numa casa de confiança",
        resumo:
          "O que é uma corretora, como conferir se ela é séria e como abrir a sua conta.",
      },
      {
        numero: 3,
        titulo: "Quanto separar pra começar do jeito certo",
        resumo: "Como escolher um valor que deixa você aprender tranquilo.",
      },
      {
        numero: 4,
        titulo: "Um dia na vida de um trader",
        resumo: "O que fazer antes, durante e depois do pregão.",
      },
    ],
  },
  {
    titulo: "Índice e dólar: onde o jogo acontece",
    aulas: [
      {
        numero: 5,
        titulo: "Mini índice: o queridinho de quem começa",
        resumo: "O que é o WIN, por que ele sobe e desce e quanto vale o ponto.",
      },
      {
        numero: 6,
        titulo: "Mini dólar: opere a moeda mais forte do mundo",
        resumo: "O que é o WDO e o que muda em relação ao índice.",
      },
      {
        numero: 7,
        titulo: "Leia o gráfico pela primeira vez",
        resumo: "O que cada candle mostra, do verde ao vermelho.",
      },
      {
        numero: 8,
        titulo: "As melhores horas do pregão",
        resumo: "Quando o mercado anda e quando vale fechar a tela.",
      },
    ],
  },
  {
    titulo: "Sua mesa de operações pronta",
    aulas: [
      {
        numero: 9,
        titulo: "Instale o TNT e ligue a sua conta",
        resumo: "Do download até a plataforma conectada, clique a clique.",
      },
      {
        numero: 10,
        titulo: "Monte a sua tela de trader",
        resumo: "Uma tela limpa, só com o que você precisa.",
      },
      {
        numero: 11,
        titulo: "Compre e venda com um clique",
        resumo: "A boleta explicada, com dinheiro de mentira.",
      },
      {
        numero: 12,
        titulo: "Stop e alvo: ordens que trabalham por você",
        resumo: "Como deixar a saída pronta antes de entrar.",
      },
    ],
  },
  {
    titulo: "O escudo do trader: proteja e cresça",
    aulas: [
      {
        numero: 13,
        titulo: "O número que mantém você no jogo",
        resumo: "Quanto arriscar em cada trade.",
      },
      {
        numero: 14,
        titulo: "Quantos contratos usar",
        resumo: "A conta rápida que define o tamanho da sua mão.",
      },
      {
        numero: 15,
        titulo: "Trave o seu dia e guarde o seu ganho",
        resumo: "Como configurar o limite e a meta do dia na plataforma.",
      },
      {
        numero: 16,
        titulo: "Cabeça de quem ganha",
        resumo: "O que fazer com o medo, a pressa e a euforia.",
      },
    ],
  },
  {
    titulo: "Seu primeiro trade com plano",
    aulas: [
      {
        numero: 17,
        titulo: "Surfe a tendência",
        resumo: "Como ver pra que lado o mercado está indo.",
      },
      {
        numero: 18,
        titulo: "Seu plano em uma folha",
        resumo: "Onde entra, onde sai e quando para.",
      },
      {
        numero: 19,
        titulo: "Treine com o mercado de verdade",
        resumo: "Simulação e replay: a sua academia antes do dinheiro real.",
      },
      {
        numero: 20,
        titulo: "Seu primeiro trade",
        resumo: "Juntando tudo, do plano ao clique.",
      },
    ],
  },
];

export const AULAS = MODULOS.flatMap((m) => m.aulas);

export function getAula(slug: string) {
  return AULAS.find((a) => a.slug === slug);
}
