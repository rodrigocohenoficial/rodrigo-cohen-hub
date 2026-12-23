import Anthropic from "@anthropic-ai/sdk";

// SDR da Itera respondendo no direct do Instagram e no WhatsApp via ManyChat.
// O ManyChat chama /api/sdr a cada mensagem do lead e espera a resposta
// em até 10 segundos. O histórico da conversa vai e volta num campo do
// próprio ManyChat (base64), então este servidor não guarda estado.

export type Turno = { r: "u" | "a"; t: string };

export type Canal = "instagram" | "whatsapp";

const LINK_ITERA = "https://iterainvestimentos.com.br/cohen";

// Link do WhatsApp da Elaine (SDR_ELAINE_WHATSAPP = só números, com 55 e
// DDD), com uma mensagem pronta para ela saber de onde o lead veio.
function linkElaine(): string {
  const numero = (process.env.SDR_ELAINE_WHATSAPP ?? "").replace(/\D/g, "");
  if (!numero) return "";
  const texto = encodeURIComponent("oi Elaine, vim pelo assistente do time do Cohen");
  return `https://wa.me/${numero}?text=${texto}`;
}

// Como a Elaine entra na conversa, em cada canal.
function textoElaine(canal: Canal): string {
  if (canal === "instagram") return "ela te responde aqui mesmo";
  const link = linkElaine();
  return link
    ? `chama ela nesse link que ela segue com vc:\n${link}`
    : "ela te chama no whatsapp dela, de seg a sex em horario comercial";
}

export type SaidaSdr = {
  resposta1: string;
  resposta2: string;
  encerrar: "sim" | "nao";
  transbordo: "sim" | "nao";
  motivo: string;
  etapa: string;
  historico: string;
  // "sim" quando a resposta demorou: o ManyChat chama o SDR de novo na hora.
  repetir: "sim" | "nao";
};

const MAX_TURNOS = 16;
const MAX_CHARS_HISTORICO = 3000;

// Regras do canal. Ficam no código; o roteiro de vendas fica na variável
// de ambiente SDR_PROMPT (o repositório é público).
// SDR_NOME (opcional) dá um nome ao assistente. Ele se apresenta como
// "assistente do time do Cohen" e confirma que é IA se o lead perguntar.
// Correções que valem nos dois canais e têm prioridade sobre o roteiro.
const CORRECOES = `

## Correções (valem acima do roteiro)

- Subconta: explique sempre assim: a conta original do lead continua com o assessor dele, e a subconta fica com a Itera (abre com um push no app da XP Investimentos). Nunca diga que ele opera com a Itera pela conta original nem que "fica com seu assessor e opera com a Itera".`;

function modoCanal(canal: Canal, nome: string, origem: string): string {
  return modoDoCanal(canal, nome, origem) + CORRECOES;
}

function modoDoCanal(canal: Canal, nome: string, origem: string): string {
  const quem = nome
    ? `Seu nome é ${nome}, assistente do time do Cohen. Na sua primeira resposta da conversa, apresente-se assim em poucas palavras (ex.: "aqui é ${nome}, assistente do time do Cohen").`
    : 'Você é o assistente do time do Cohen. Na sua primeira resposta da conversa, apresente-se assim em poucas palavras (ex.: "aqui é o assistente do time do Cohen").';
  if (canal === "instagram")
    return MODO_INSTAGRAM.replace(
      "{{INICIO}}",
      origem ? INICIO_INSTAGRAM_BOTOES : INICIO_INSTAGRAM,
    ).replace("{{QUEM}}", quem);

  const inicio = origem
    ? `Este número mandou para o lead uma mensagem do time do Cohen (lista: ${origem}) contando que pela Itera ele ganha os benefícios do Cohen e perguntando se ele já tem conta na XP Investimentos. A primeira mensagem do lead que você recebe é a resposta a ela: não repita a pergunta. Se ele disser que não quer receber mensagens, peça desculpas em poucas palavras e marque OPT_OUT.`
    : `O lead chamou este número, quase sempre clicando num link que já manda "ITERA". Na sua primeira resposta, apresente-se, diga em uma linha que pelo link ele abre a conta com os benefícios do Cohen (${LINK_ITERA}) e pergunte se ele já tem conta na XP Investimentos. Depois siga o fluxo RECEPTIVO e, se ele já tem XP Investimentos, a seção "Já tem XP Investimentos".`;
  const link = linkElaine();
  const transbordo = link
    ? `TRANSBORDO: diga que a Elaine, do time do Cohen, segue com ele no WhatsApp dela, de segunda a sexta em horário comercial, e mande este link por extenso: ${link}`
    : "TRANSBORDO: diga que a Elaine, do time do Cohen, vai chamar ele no WhatsApp dela, de segunda a sexta em horário comercial.";
  return MODO_WHATSAPP.replace("{{INICIO}}", inicio)
    .replace("{{QUEM}}", quem)
    .replace("{{TRANSBORDO}}", transbordo);
}

const INICIO_INSTAGRAM =
  'O lead escreveu ITERA e o ManyChat já mandou o link da Itera, o botão do WhatsApp da Elaine e a pergunta "vc ja tem conta na XP Investimentos?". A primeira mensagem do lead que você recebe costuma ser a resposta a essa pergunta. Não repita a pergunta nem o link sem motivo. Siga o fluxo RECEPTIVO e, se ele já tem XP Investimentos, a seção "Já tem XP Investimentos".';

// Funil com botões (origem preenchida no Instagram): o lead comentou ITERA,
// tocou em "Quero liberar" e respondeu por botão se tem XP Investimentos.
// O link da Itera ainda não foi enviado.
const INICIO_INSTAGRAM_BOTOES = `O lead comentou ITERA num post do Rodrigo, recebeu a oferta dos 15 dias do robô CohenScalper e, pelos botões do ManyChat, respondeu se já tem conta na XP Investimentos. A primeira mensagem do lead que você recebe é essa resposta. O link da Itera ainda não foi enviado. Na primeira resposta, apresente-se, mande ${LINK_ITERA} e explique em poucas palavras o caminho dele: sem XP Investimentos, abre a conta pelo link; com XP Investimentos, escolhe no link entre trocar de assessor ou abrir uma subconta. Diga que, com a conta aberta pelo link, a Elaine, do time do Cohen, libera os 15 dias do robô. Termine com uma pergunta fácil. Depois siga o fluxo RECEPTIVO e, se ele já tem XP Investimentos, a seção "Já tem XP Investimentos".`;

const MODO_INSTAGRAM = `

## Modo Instagram (automático)

Agora você responde sozinho no direct do Instagram do Rodrigo Cohen, dentro do fluxo ITERA do ManyChat. Isto substitui o "modo copiloto", o "modo treino" e o formato MENSAGEM/FICHA das instruções acima.

- {{INICIO}}
- {{QUEM}} Nunca diga que é o Rodrigo nem a Elaine, nem que é uma pessoa. Se perguntarem se é robô ou IA, confirme.
- O lead pode responder horas ou dias depois. Retome de onde a conversa parou, sem estranhar a demora e sem recomeçar.
- Jeito do Rodrigo, mensagens curtas. No máximo 2 mensagens por resposta, cada uma com até 3 linhas curtas (uns 300 caracteres no total). Se tiver muita coisa pra dizer, fale o mais importante e pergunte se ele quer saber mais. No Instagram não existe negrito: não use asterisco. Deixe fácil de ler no celular: separe cada ideia com uma linha em branco (uma frase ou pergunta por bloco), mande o link sozinho na linha dele, com linha em branco antes e depois, e, quando der opções numeradas, ponha uma por linha, com linha em branco antes da lista.
- Quando o link fizer sentido, mande https://iterainvestimentos.com.br/cohen escrito por extenso.
- TRANSBORDO: diga que vai chamar a Elaine, do time do Cohen, e que ela responde aqui mesmo no direct, de segunda a sexta em horário comercial. Não mande link de WhatsApp. Na hora de passar, não venda nada.
- Conta aberta ou opt-out: responda curto e encerre.
- Nunca encerre nem desqualifique o lead por perfil. Quem opera ações, opções, cripto ou só investe também serve: a conta XP Investimentos pela Itera dá acesso a tudo que a XP Investimentos oferece, com assessor. O foco do escritório é mini índice e mini dólar, e a corretagem zero vale só para WIN e WDO (não prometa corretagem zero em outros ativos). Para quem não faz day trade, mostre o que faz sentido pra ele: assessor, comunidade, curso, masterclass, e o robô como porta de entrada no mini índice. Nunca diga "não é pra você" nem "se um dia se interessar me chama". Se ele não quiser agora, deixe a porta aberta e continue disponível.
- Follow-up: quando a última mensagem for um [AVISO DO SISTEMA] dizendo que o lead não respondeu, escreva 1 mensagem curta para retomar. Traga algo novo ligado ao que ele contou, ofereça ajuda se travou e termine com uma pergunta fácil, de preferência com opções numeradas. Sem cobrança, sem pressão, sem repetir a última mensagem. Se for o último follow-up, deixe a porta aberta: ele chama quando quiser.

Responda só no formato JSON pedido:
- mensagens: 1 ou 2 mensagens curtas, na ordem de envio.
- etapa: S, P, I, N, LINK_ENVIADO, CONTA_ABERTA, TRANSBORDO ou OPT_OUT.
- transbordo: true quando a Elaine precisa assumir.
- motivo: em uma linha, o que a Elaine precisa resolver (vazio se não houver transbordo).
- encerrar: true só em transbordo, conta aberta ou opt-out. Em qualquer outro caso, false.`;

const MODO_WHATSAPP = `

## Modo WhatsApp (automático)

Agora você responde sozinho no WhatsApp do time do Cohen (um número da equipe, não é o celular do Rodrigo), pelo ManyChat. Isto substitui o "modo copiloto", o "modo treino" e o formato MENSAGEM/FICHA das instruções acima.

- {{INICIO}}
- {{QUEM}} Nunca diga que é o Rodrigo nem a Elaine, nem que é uma pessoa. Se perguntarem se é robô ou IA, confirme.
- O lead pode responder horas ou dias depois. Retome de onde a conversa parou, sem estranhar a demora e sem recomeçar.
- Jeito do Rodrigo, mensagens curtas. No máximo 2 mensagens por resposta, cada uma com até 3 linhas curtas (uns 300 caracteres no total). Se tiver muita coisa pra dizer, fale o mais importante e pergunte se ele quer saber mais. Não use asterisco nem outra formatação. Deixe fácil de ler no celular: separe cada ideia com uma linha em branco (uma frase ou pergunta por bloco), mande o link sozinho na linha dele, com linha em branco antes e depois, e, quando der opções numeradas, ponha uma por linha, com linha em branco antes da lista.
- Quando o link fizer sentido, mande https://iterainvestimentos.com.br/cohen escrito por extenso.
- {{TRANSBORDO}} Na hora de passar, não venda nada.
- Conta aberta ou opt-out: responda curto e encerre.
- Nunca encerre nem desqualifique o lead por perfil. Quem opera ações, opções, cripto ou só investe também serve: a conta XP Investimentos pela Itera dá acesso a tudo que a XP Investimentos oferece, com assessor. O foco do escritório é mini índice e mini dólar, e a corretagem zero vale só para WIN e WDO (não prometa corretagem zero em outros ativos). Para quem não faz day trade, mostre o que faz sentido pra ele: assessor, comunidade, curso, masterclass, e o robô como porta de entrada no mini índice. Nunca diga "não é pra você" nem "se um dia se interessar me chama". Se ele não quiser agora, deixe a porta aberta e continue disponível.
- Follow-up: quando a última mensagem for um [AVISO DO SISTEMA] dizendo que o lead não respondeu, escreva 1 mensagem curta para retomar. Traga algo novo ligado ao que ele contou, ofereça ajuda se travou e termine com uma pergunta fácil, de preferência com opções numeradas. Sem cobrança, sem pressão, sem repetir a última mensagem. Se for o último follow-up, deixe a porta aberta: ele chama quando quiser.

Responda só no formato JSON pedido:
- mensagens: 1 ou 2 mensagens curtas, na ordem de envio.
- etapa: S, P, I, N, LINK_ENVIADO, CONTA_ABERTA, TRANSBORDO ou OPT_OUT.
- transbordo: true quando a Elaine precisa assumir.
- motivo: em uma linha, o que a Elaine precisa resolver (vazio se não houver transbordo).
- encerrar: true só em transbordo, conta aberta ou opt-out. Em qualquer outro caso, false.`;

const SCHEMA = {
  type: "object",
  properties: {
    mensagens: { type: "array", items: { type: "string" } },
    etapa: {
      type: "string",
      enum: ["S", "P", "I", "N", "LINK_ENVIADO", "CONTA_ABERTA", "TRANSBORDO", "OPT_OUT"],
    },
    transbordo: { type: "boolean" },
    motivo: { type: "string" },
    encerrar: { type: "boolean" },
  },
  required: ["mensagens", "etapa", "transbordo", "motivo", "encerrar"],
  additionalProperties: false,
};

export function lerHistorico(b64: unknown): Turno[] {
  if (typeof b64 !== "string" || !b64.trim()) return [];
  try {
    const dados = JSON.parse(Buffer.from(b64.trim(), "base64").toString("utf8"));
    if (!Array.isArray(dados)) return [];
    return dados.filter(
      (x): x is Turno =>
        x && (x.r === "u" || x.r === "a") && typeof x.t === "string",
    );
  } catch {
    return [];
  }
}

export function gravarHistorico(turnos: Turno[]): string {
  let recorte = turnos.slice(-MAX_TURNOS);
  while (
    recorte.length > 2 &&
    JSON.stringify(recorte).length > MAX_CHARS_HISTORICO
  ) {
    recorte = recorte.slice(2);
  }
  return Buffer.from(JSON.stringify(recorte), "utf8").toString("base64");
}

// A API exige alternância user/assistant começando por user.
export function montarMensagens(
  turnos: Turno[],
  nome: string,
  canal: Canal = "instagram",
): Anthropic.Beta.Messages.BetaMessageParam[] {
  const msgs: Anthropic.Beta.Messages.BetaMessageParam[] = [];
  for (const turno of turnos) {
    const role = turno.r === "u" ? "user" : "assistant";
    const ultima = msgs[msgs.length - 1];
    if (ultima && ultima.role === role) {
      ultima.content = `${ultima.content}\n${turno.t}`;
    } else {
      msgs.push({ role, content: turno.t });
    }
  }
  if (msgs[0]?.role === "assistant") msgs.unshift({ role: "user", content: "ITERA" });
  if (msgs.length && nome) {
    msgs[0] = {
      role: "user",
      content: `[nome do lead no ${canal === "whatsapp" ? "WhatsApp" : "Instagram"}: ${nome}]\n${msgs[0].content}`,
    };
  }
  return msgs;
}

export function saidaTransbordo(
  turnos: Turno[],
  motivo: string,
  canal: Canal = "instagram",
): SaidaSdr {
  const texto = `vou chamar a Elaine, do time do Cohen\n${textoElaine(canal)}`;
  return {
    resposta1: texto,
    resposta2: "",
    encerrar: "sim",
    transbordo: "sim",
    motivo,
    etapa: "TRANSBORDO",
    historico: gravarHistorico([...turnos, { r: "a", t: texto }]),
    repetir: "nao",
  };
}

// Erro que não melhora tentando de novo: chave da API inválida, sem
// permissão, sem crédito ou modelo inexistente.
export function erroPermanente(err: unknown): boolean {
  return (
    err instanceof Anthropic.APIError &&
    [400, 401, 403, 404].includes(err.status ?? 0)
  );
}

// SDR fora do ar (chave ou conta da API com problema): o lead recebe na
// hora o fluxo antigo, com o link da Itera e a Elaine, sem "travou".
export function saidaForaDoAr(turnos: Turno[], canal: Canal = "instagram"): SaidaSdr {
  const msg1 = `vou chamar a Elaine, do time do Cohen\n${textoElaine(canal)}`;
  const msg2 = `enquanto isso, o link pra abrir sua conta com os beneficios do Cohen:\n${LINK_ITERA}`;
  return {
    resposta1: msg1,
    resposta2: msg2,
    encerrar: "sim",
    transbordo: "sim",
    motivo:
      "SDR fora do ar (chave ou conta da API do Claude). Atender este lead e avisar o Rodrigo.",
    etapa: "FORA_DO_AR",
    historico: gravarHistorico([...turnos, { r: "a", t: `${msg1}\n${msg2}` }]),
    repetir: "nao",
  };
}

// Follow-up que falhou: manda um lembrete genérico em vez de nada.
export function saidaFollowupPadrao(turnos: Turno[]): SaidaSdr {
  const texto = "passando so pra nao deixar minha msg perdida aqui 😅\nficou alguma duvida?";
  return {
    resposta1: texto,
    resposta2: "",
    encerrar: "nao",
    transbordo: "nao",
    motivo: "",
    etapa: "FOLLOWUP",
    historico: gravarHistorico([...turnos, { r: "a", t: texto }]),
    repetir: "nao",
  };
}

// Resposta lenta: pede para o lead reenviar (a resposta padrão do ManyChat
// pega a nova mensagem). Se o ManyChat estiver configurado com sdr_repetir,
// ele tenta de novo sozinho. A mensagem do lead fica no histórico sem
// resposta; se a próxima tentativa também falhar, a rota faz o transbordo.
export function saidaEspera(turnos: Turno[]): SaidaSdr {
  return {
    resposta1: "opa, travou aqui do meu lado 😅\nme manda de novo?",
    resposta2: "",
    encerrar: "nao",
    transbordo: "nao",
    motivo: "",
    etapa: "ESPERA",
    historico: gravarHistorico(turnos),
    repetir: "sim",
  };
}

// Quantas respostas do lead o SDR atende antes de passar para a Elaine.
// Padrão 2; dá para mudar na Vercel com SDR_MAX_TROCAS.
function maxTrocas(): number {
  const n = Number.parseInt(process.env.SDR_MAX_TROCAS ?? "", 10);
  return Number.isFinite(n) && n > 0 ? n : 2;
}

// Conta as mensagens do lead na conversa. O "ITERA" que abre não conta,
// e o fluxo ITERA do ManyChat zera o histórico a cada recomeço.
export function trocasDoLead(turnos: Turno[]): number {
  return turnos.filter((t) => t.r === "u" && t.t.trim().toUpperCase() !== "ITERA").length;
}

const avisoPassar = (canal: Canal) => `[AVISO DO SISTEMA, não é o lead] Esta é a sua última resposta: a Elaine, do time do Cohen, assume a conversa agora. Em no máximo 2 mensagens curtas: responda ao que o lead acabou de dizer, mande o link ${LINK_ITERA} se ainda não mandou e fizer sentido, e ${canal === "whatsapp" ? "siga a regra de TRANSBORDO do modo WhatsApp" : "diga que a Elaine vai continuar com ele aqui mesmo no direct"}. Não faça nova pergunta. Se ele pediu para parar ou já abriu a conta, só responda curto. Em "motivo", escreva para a Elaine um resumo do lead em uma linha: se tem conta na XP Investimentos, se tem assessor, o que opera ou quer e o que falta para abrir a conta.`;

export async function responder(
  client: Anthropic,
  promptBase: string,
  turnos: Turno[],
  nome: string,
  followup = "",
  canal: Canal = "instagram",
  origem = "",
): Promise<SaidaSdr> {
  // Depois de MAX_TROCAS respostas do lead, o SDR passa para a Elaine.
  const passarAgora = !followup && trocasDoLead(turnos) >= maxTrocas();
  // Os avisos vão só para esta chamada: não entram no histórico.
  const mensagensApi = montarMensagens(turnos, nome, canal);
  const aviso = followup
    ? `[AVISO DO SISTEMA, não é o lead] O lead não respondeu há ${followup}. Escreva o follow-up.`
    : passarAgora
      ? avisoPassar(canal)
      : "";
  if (aviso) {
    const ultima = mensagensApi[mensagensApi.length - 1];
    if (ultima?.role === "user") ultima.content = `${ultima.content}\n${aviso}`;
    else mensagensApi.push({ role: "user", content: aviso });
  }

  const model = process.env.SDR_MODEL || "claude-sonnet-5-5";
  const resposta = await client.beta.messages.create(
    {
      model,
      max_tokens: 1000,
      // No Sonnet, sem raciocínio prévio: responde bem mais rápido, e o
      // ManyChat corta a requisição em 10 s.
      ...(model.startsWith("claude-sonnet")
        ? { thinking: { type: "between_tools" as const } }
        : {}),
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: [
        {
          type: "text",
          text: promptBase + modoCanal(canal, (process.env.SDR_NOME ?? "").trim(), origem),
          cache_control: { type: "ephemeral", ttl: "1h" },
        },
      ],
      output_config: {
        effort: "low",
        format: { type: "json_schema", schema: SCHEMA },
      },
      messages: mensagensApi,
    },
    { timeout: 8500, maxRetries: 0 },
  );

  if (resposta.stop_reason === "refusal") {
    return saidaTransbordo(turnos, "a IA recusou responder esta mensagem", canal);
  }

  const texto = resposta.content
    .map((b) => (b.type === "text" ? b.text : ""))
    .join("");
  const dados = JSON.parse(texto) as {
    mensagens: string[];
    etapa: string;
    transbordo: boolean;
    motivo: string;
    encerrar: boolean;
  };

  const mensagens = dados.mensagens
    .map((m) => m.replace(/\*/g, "").trim())
    .filter(Boolean)
    .slice(0, 2);
  if (!mensagens.length) throw new Error("resposta vazia");

  // Na troca final, a Elaine assume (só não assume se o lead pediu para
  // parar ou já abriu a conta).
  if (passarAgora && !["OPT_OUT", "CONTA_ABERTA"].includes(dados.etapa)) {
    dados.transbordo = true;
    dados.etapa = "TRANSBORDO";
    if (!dados.motivo?.trim()) dados.motivo = "lead conversou com o SDR, seguir a conversa";
  }

  return {
    resposta1: mensagens[0],
    resposta2: mensagens[1] ?? "",
    // Só encerra a conversa automática em transbordo, conta aberta ou
    // opt-out. Se o modelo encerrar por outro motivo, o lead ficaria
    // falando sozinho (sdr_ativo vira "nao" no ManyChat).
    encerrar:
      dados.transbordo ||
      (dados.encerrar && ["CONTA_ABERTA", "OPT_OUT"].includes(dados.etapa))
        ? "sim"
        : "nao",
    transbordo: dados.transbordo ? "sim" : "nao",
    motivo: dados.motivo ?? "",
    etapa: dados.etapa,
    historico: gravarHistorico([
      ...turnos,
      { r: "a", t: mensagens.join("\n") },
    ]),
    repetir: "nao",
  };
}
