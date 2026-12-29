import type { NextRequest } from "next/server";
import { avisarPedido } from "@/lib/intermediario";
import { gravarLead, texto } from "@/lib/leads";
import { normalizarWhatsapp } from "@/lib/telefone";

// Pedido de acesso ao Intermediário 1: vai pra planilha e pra tela da Elaine.
// Basta um dos dois receber, porque ela olha os dois.
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ ok: false }, { status: 400 });
  if (texto(body.empresa, 100)) return Response.json({ ok: true });

  const nome = texto(body.nome, 120);
  const whatsapp = normalizarWhatsapp(body.whatsapp);
  const conta = typeof body.conta === "string" ? body.conta.replace(/\D/g, "") : "";
  if (
    nome.length < 2 ||
    !whatsapp ||
    conta.length < 4 ||
    conta.length > 12 ||
    body.operou !== true ||
    body.aceite !== true
  ) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const [planilha, painel] = await Promise.all([
    gravarLead({
      nome,
      whatsapp,
      origem: "site",
      campanha: "liberar-intermediario-1",
      conteudo: `conta ${conta} | disse que já fez 1 trade em conta real`,
    }),
    avisarPedido({ nome, telefone: whatsapp, conta }),
  ]);
  const ok = planilha === 200 || painel?.ok === true;
  return Response.json({ ok, liberado: painel?.liberado === true }, { status: ok ? 200 : 502 });
}
