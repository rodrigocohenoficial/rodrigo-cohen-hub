import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { INTERMEDIARIO_URL } from "@/lib/curso";
import { COOKIE, COOKIE_OPCOES, conferirCodigo } from "@/lib/intermediario";

// Abre o link do WhatsApp: confere o código, guarda no aparelho e tira do endereço
export async function GET(request: NextRequest) {
  const codigo = request.nextUrl.searchParams.get("acesso") ?? "";
  const r = await conferirCodigo(codigo);
  if (!r) redirect(`${INTERMEDIARIO_URL}?erro=painel`);
  if (!r.ok) redirect(`${INTERMEDIARIO_URL}?erro=link`);
  (await cookies()).set(COOKIE, codigo, COOKIE_OPCOES);
  redirect(INTERMEDIARIO_URL);
}
