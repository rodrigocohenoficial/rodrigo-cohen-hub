// Curso gratuito "Day Trade do Zero" (/curso-day-trade).
// Enquanto CURSO_NO_AR for false, as páginas só abrem fora da produção:
// dá pra revisar no preview da Vercel sem o público ver.
export const CURSO_NO_AR = true;

export const cursoVisivel =
  CURSO_NO_AR || process.env.VERCEL_ENV !== "production";

export const CURSO_URL = "/curso-day-trade";

export const CURSO_NOME = "Day Trade do Zero";

// Abertura de conta pelo link do Rodrigo, com a aula de origem marcada
export function linkItera(aula?: number) {
  return `https://iterainvestimentos.com.br/cohen?utm_source=site&utm_campaign=curso-day-trade&utm_content=${aula ? `aula-${aula}` : "pagina-do-curso"}`;
}

// WhatsApp da Elaine, que ajuda a abrir a conta e libera o Intermediário
export function linkElaine(mensagem: string) {
  return `https://wa.me/5511934078388?text=${encodeURIComponent(mensagem)}`;
}

export const LINK_ELAINE = linkElaine(
  "Oi, Elaine! Estou no curso Day Trade do Zero, do Cohen, e quero ajuda pra abrir minha conta na Itera.",
);

// Página de instalação do TNT, citada na aula 9
export const LINK_TNT = "https://tnt.tradernation.com.br";

// Folha pra imprimir, usada na aula 18
export const FOLHA_DO_PLANO = "/curso/folha-do-plano-de-trade.pdf";

export interface Aula {
  numero: number;
  titulo: string;
  resumo: string;
  slug: string;
  // Código do vídeo no YouTube (não listado)
  video: string;
  segundos: number;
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
        video: "rZYLLT4q6uI",
        segundos: 231,
        slug: "como-se-ganha-dinheiro-no-day-trade",
        titulo: "Como se ganha dinheiro no day trade",
        resumo:
          "De onde vem o ganho, quanto vale cada ponto e a conta que o trader faz antes de entrar.",
      },
      {
        numero: 2,
        video: "QmKozlyjrOc",
        segundos: 121,
        slug: "sua-porta-de-entrada",
        titulo: "Sua porta de entrada: conta numa casa de confiança",
        resumo:
          "O que é uma corretora, como conferir se ela é séria e como abrir a sua conta.",
      },
      {
        numero: 3,
        slug: "quanto-dinheiro-para-comecar",
        video: "g0hjcoYt7hs",
        segundos: 117,
        titulo: "Quanto separar pra começar do jeito certo",
        resumo: "Como escolher um valor que deixa você aprender tranquilo.",
      },
      {
        numero: 4,
        slug: "rotina-de-um-trader",
        video: "h_1K0c9Ezi8",
        segundos: 113,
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
        slug: "mini-indice-para-iniciantes",
        video: "qzyj8m9kZzU",
        segundos: 98,
        titulo: "Mini índice: o queridinho de quem começa",
        resumo: "O que é o WIN, por que ele sobe e desce e quanto vale o ponto.",
      },
      {
        numero: 6,
        slug: "mini-dolar-para-iniciantes",
        video: "idzZxAK2NPQ",
        segundos: 84,
        titulo: "Mini dólar: opere a moeda mais forte do mundo",
        resumo: "O que é o WDO e o que muda em relação ao índice.",
      },
      {
        numero: 7,
        slug: "como-ler-grafico-de-candles",
        video: "xkXTnGJXVUQ",
        segundos: 92,
        titulo: "Leia o gráfico pela primeira vez",
        resumo: "O que cada candle mostra, do verde ao vermelho.",
      },
      {
        numero: 8,
        slug: "melhor-horario-para-day-trade",
        video: "KCpqAq1FdSo",
        segundos: 88,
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
        slug: "instalar-o-tnt",
        video: "OnbBD9SZsEE",
        segundos: 106,
        titulo: "Instale o TNT e ligue a sua conta",
        resumo: "Do download até a plataforma conectada, clique a clique.",
      },
      {
        numero: 10,
        slug: "montar-tela-de-trader",
        video: "0GQWe1DXvtk",
        segundos: 88,
        titulo: "Monte a sua tela de trader",
        resumo: "Uma tela limpa, só com o que você precisa.",
      },
      {
        numero: 11,
        slug: "como-comprar-e-vender-mini-indice",
        video: "QYv9FAEwXk0",
        segundos: 88,
        titulo: "Compre e venda com um clique",
        resumo: "A boleta explicada, com dinheiro de mentira.",
      },
      {
        numero: 12,
        slug: "stop-e-alvo",
        video: "QAq1qN9io6k",
        segundos: 97,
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
        slug: "quanto-arriscar-por-trade",
        video: "yxyyI0mulC8",
        segundos: 83,
        titulo: "O número que mantém você no jogo",
        resumo: "Quanto arriscar em cada trade.",
      },
      {
        numero: 14,
        slug: "quantos-contratos-operar",
        video: "38gFSgzE3sw",
        segundos: 82,
        titulo: "Quantos contratos usar",
        resumo: "A conta rápida que define o tamanho da sua mão.",
      },
      {
        numero: 15,
        slug: "limite-de-perda-diaria",
        video: "IWUUn6lWPkg",
        segundos: 93,
        titulo: "Trave o seu dia e guarde o seu ganho",
        resumo: "Como configurar o limite e a meta do dia na plataforma.",
      },
      {
        numero: 16,
        slug: "controle-emocional-no-day-trade",
        video: "gAggJhL8Nfc",
        segundos: 98,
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
        slug: "como-identificar-tendencia",
        video: "xXLQhRzDEY8",
        segundos: 88,
        titulo: "Surfe a tendência",
        resumo: "Como ver pra que lado o mercado está indo.",
      },
      {
        numero: 18,
        slug: "plano-de-trade",
        video: "CwTdz-8yB70",
        segundos: 86,
        titulo: "Seu plano em uma folha",
        resumo: "Onde entra, onde sai e quando para.",
      },
      {
        numero: 19,
        slug: "replay-de-mercado",
        video: "RRKxdkKNFq0",
        segundos: 82,
        titulo: "Treine com o mercado de verdade",
        resumo: "Simulação e replay: a sua academia antes do dinheiro real.",
      },
      {
        numero: 20,
        slug: "primeiro-trade",
        video: "DAOBMu1JeCo",
        segundos: 96,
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

export function urlAula(aula: Aula) {
  return `${CURSO_URL}/${aula.slug}`;
}

// 226 -> "3:46"
export function tempo(segundos: number) {
  return `${Math.floor(segundos / 60)}:${String(segundos % 60).padStart(2, "0")}`;
}

export const MINUTOS_TOTAIS = Math.round(
  AULAS.reduce((soma, a) => soma + a.segundos, 0) / 60,
);

// ---------- Intermediário 1 ----------
// Abre só pra quem a Elaine liberou. Os códigos dos vídeos não ficam aqui,
// porque este repositório é público: veja lib/intermediario.ts.
export const INTERMEDIARIO_URL = `${CURSO_URL}/intermediario`;

export const INTERMEDIARIO_NOME = "O Simples que Funciona";

export interface AulaInter {
  numero: number;
  titulo: string;
  resumo: string;
  segundos: number;
}

export const INTERMEDIARIO: { titulo: string; aulas: AulaInter[] }[] = [
  {
    titulo: "Leia o mercado como gente grande",
    aulas: [
      {
        numero: 1,
        titulo: "Comece o dia na frente",
        resumo: "O mapa que eu monto antes de o mercado abrir. Leva 5 minutos.",
        segundos: 72,
      },
      {
        numero: 2,
        titulo: "Os dias que valem o seu clique",
        resumo: "Como reconhecer o dia em que o mercado escolheu um lado.",
        segundos: 74,
      },
      {
        numero: 3,
        titulo: "Dois gráficos a seu favor",
        resumo: "O de 5 minutos mostra a direção. O de 2 mostra a entrada.",
        segundos: 69,
      },
    ],
  },
  {
    titulo: "Duas entradas pra chamar de suas",
    aulas: [
      {
        numero: 4,
        titulo: "As duas linhas que eu não tiro da tela",
        resumo: "Médias de 8 e de 20: o que cada uma conta e como colocar na tela.",
        segundos: 73,
      },
      {
        numero: 5,
        titulo: "Compre no recuo: a entrada que eu uso de verdade",
        resumo: "Direção, recuo, gatilho e saídas. São 4 passos, do primeiro olhar até o fim do trade.",
        segundos: 97,
      },
      {
        numero: 6,
        titulo: "VWAP: a linha que os grandes olham",
        resumo: "O preço médio do dia numa linha só, e como ler o lado dela.",
        segundos: 64,
      },
      {
        numero: 7,
        titulo: "A sua segunda entrada: o retorno na VWAP",
        resumo: "A mesma lógica do recuo, agora com a VWAP.",
        segundos: 112,
      },
    ],
  },
  {
    titulo: "Faça cada trade valer mais",
    aulas: [
      {
        numero: 8,
        titulo: "A conta que vira o jogo",
        resumo: "Quanto arrisca e quanto busca, em 10 segundos, antes do clique.",
        segundos: 67,
      },
      {
        numero: 9,
        titulo: "Ganho no bolso e trade correndo",
        resumo: "Uma parte do ganho no bolso e o resto trabalhando.",
        segundos: 78,
      },
      {
        numero: 10,
        titulo: "O seu placar de trader",
        resumo: "Os 3 números que mostram como você está indo.",
        segundos: 81,
      },
    ],
  },
];

export const AULAS_INTER = INTERMEDIARIO.flatMap((m) => m.aulas);

export const MINUTOS_INTER = Math.round(AULAS_INTER.reduce((t, a) => t + a.segundos, 0) / 60);
