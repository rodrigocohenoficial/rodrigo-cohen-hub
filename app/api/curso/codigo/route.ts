import type { NextRequest } from "next/server";
import { pedirCodigo } from "@/lib/intermediario";
import { normalizarWhatsapp } from "@/lib/telefone";

// O painel manda o código de 6 números no WhatsApp de quem está liberado
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const telefone = normalizarWhatsapp(body?.whatsapp);
  if (!telefone) return Response.json({ ok: false }, { status: 400 });
  const r = await pedirCodigo(telefone);
  if (!r) return Response.json({ ok: false }, { status: 503 });
  return Response.json({ ok: r.ok, mensagem: typeof r.mensagem === "string" ? r.mensagem : "" });
}
