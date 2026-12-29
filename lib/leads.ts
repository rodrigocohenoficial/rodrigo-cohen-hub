import "server-only";

// Grava o contato na planilha "Itera" (Google Sheets) via Apps Script.
// LEADS_WEBHOOK_URL e LEADS_WEBHOOK_TOKEN ficam nas variáveis de ambiente da Vercel.

export function texto(valor: unknown, max: number) {
  if (typeof valor !== "string") return "";
  const limpo = valor.trim().slice(0, max);
  // Evita que a planilha interprete o texto como fórmula
  return /^[=+\-@]/.test(limpo) ? `'${limpo}` : limpo;
}

interface Lead {
  nome: string;
  whatsapp: string;
  origem: string;
  campanha: string;
  conteudo: string;
}

// Devolve o status HTTP que a rota deve responder: 200, 502 ou 503
export async function gravarLead(lead: Lead) {
  const url = process.env.LEADS_WEBHOOK_URL;
  const token = process.env.LEADS_WEBHOOK_TOKEN;
  if (!url || !token) {
    console.error("[leads] LEADS_WEBHOOK_URL ou LEADS_WEBHOOK_TOKEN ausente");
    return 503;
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token,
        ...lead,
        // Número de fora começa com +, então vai como texto
        whatsapp: texto(lead.whatsapp, 20),
        email: "",
        aceite: true,
      }),
      signal: AbortSignal.timeout(8000),
    });
    const resposta = (await res.text()).trim();
    if (!res.ok || resposta !== "ok") {
      throw new Error(`status ${res.status}: ${resposta.slice(0, 80)}`);
    }
    return 200;
  } catch (err) {
    console.error("[leads] falha ao gravar na planilha", err);
    return 502;
  }
}
