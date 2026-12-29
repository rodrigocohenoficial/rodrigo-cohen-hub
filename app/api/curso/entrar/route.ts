import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { COOKIE, COOKIE_OPCOES, entrarComCodigo } from "@/lib/intermediario";
import { normalizarWhatsapp } from "@/lib/telefone";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const telefone = normalizarWhatsapp(body?.whatsapp);
  const codigo = typeof body?.codigo === "string" ? body.codigo : "";
  if (!telefone || !/^\d{6}$/.test(codigo)) return Response.json({ ok: false }, { status: 400 });

  const r = await entrarComCodigo(telefone, codigo);
  if (!r) return Response.json({ ok: false }, { status: 503 });
  if (!r.ok || typeof r.acesso !== "string" || !r.acesso) {
    return Response.json({ ok: false, mensagem: typeof r.mensagem === "string" ? r.mensagem : "" });
  }
  (await cookies()).set(COOKIE, r.acesso, COOKIE_OPCOES);
  return Response.json({ ok: true });
}
