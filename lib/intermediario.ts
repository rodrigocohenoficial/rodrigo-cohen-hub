import "server-only";
import { cookies, headers } from "next/headers";

// Acesso ao Intermediário 1. Quem libera é a Elaine, na tela de suporte do
// painel dos robôs. O site só pergunta pro painel se a pessoa pode entrar.
// Variáveis na Vercel:
// CURSO_SEGREDO: o mesmo valor aqui e no painel.
// CURSO_INT1_VIDEOS: os 10 códigos do YouTube, em ordem, separados por vírgula.
// CURSO_PAINEL_URL (opcional): endereço do painel.

const CURSO = "intermediario-1";
export const COOKIE = "curso-int1";

export const COOKIE_OPCOES = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/curso-day-trade",
  maxAge: 60 * 60 * 24 * 180,
} as const;

// Resposta do painel. Vira null quando ele não responde ou não está ligado.
type Resposta = Record<string, unknown> | null;

async function chamar(
  caminho: string,
  corpo?: Record<string, string>,
  esperaMs = 9000,
): Promise<Resposta> {
  const ip = await ipDoAluno();
  const segredo = process.env.CURSO_SEGREDO;
  if (!segredo) {
    console.error("[curso] CURSO_SEGREDO ausente");
    return null;
  }
  const base = process.env.CURSO_PAINEL_URL || "https://robos.tradernation.com.br";
  try {
    const res = await fetch(`${base}/api/v1/curso/${caminho}`, {
      method: corpo ? "POST" : "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${segredo}`,
        "x-aluno-ip": ip,
      },
      body: corpo ? JSON.stringify({ curso: CURSO, ip, ...corpo }) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(esperaMs),
    });
    const dados = await res.json();
    if (res.status === 401 || res.status >= 500 || typeof dados?.ok !== "boolean") {
      throw new Error(`status ${res.status}`);
    }
    return dados;
  } catch (err) {
    console.error(`[curso] painel não respondeu em ${caminho.split("?")[0]}`, err);
    return null;
  }
}

// O limite de tentativas do painel conta pelo endereço do aluno
async function ipDoAluno() {
  const h = await headers();
  return (h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "sem-ip").slice(0, 64);
}

export function avisarPedido(pedido: { nome: string; telefone: string; conta: string }) {
  // Antes de responder, o painel relê a planilha da Itera, o que pode levar uns segundos
  return chamar("pedido", pedido, 16000);
}

export function pedirCodigo(telefone: string) {
  return chamar("codigo", { telefone });
}

export function entrarComCodigo(telefone: string, codigo: string) {
  return chamar("entrar", { telefone, codigo });
}

// null quando o painel não respondeu
export async function conferirCodigo(codigo: string): Promise<{ ok: boolean; nome: string } | null> {
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(codigo)) return { ok: false, nome: "" };
  const r = await chamar(`acesso?${new URLSearchParams({ curso: CURSO, codigo })}`);
  return r && { ok: r.ok === true, nome: typeof r.nome === "string" ? r.nome : "" };
}

// Confere a cada visita, então tirar o acesso no painel vale na hora
export async function conferirAcesso(): Promise<
  { situacao: "liberado"; nome: string; videos: string[] } | { situacao: "fora" | "sem-resposta" }
> {
  const acesso = (await cookies()).get(COOKIE)?.value;
  if (!acesso) return { situacao: "fora" };
  const r = await conferirCodigo(acesso);
  if (!r) return { situacao: "sem-resposta" };
  if (!r.ok) return { situacao: "fora" };
  const videos = (process.env.CURSO_INT1_VIDEOS ?? "").split(",").map((v) => v.trim());
  if (videos.length < 10) {
    console.error("[curso] CURSO_INT1_VIDEOS incompleta");
    return { situacao: "sem-resposta" };
  }
  return { situacao: "liberado", nome: r.nome, videos };
}
