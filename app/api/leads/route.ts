import type { NextRequest } from "next/server";
import { gravarLead, texto } from "@/lib/leads";
import { normalizarWhatsapp } from "@/lib/telefone";

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Campo invisível: só robô preenche
  if (texto(body.empresa, 100)) return Response.json({ ok: true });

  const nome = texto(body.nome, 120);
  const whatsapp = normalizarWhatsapp(body.whatsapp);

  if (nome.length < 2 || !whatsapp || body.aceite !== true) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const status = await gravarLead({
    nome,
    whatsapp,
    origem: texto(body.origem, 100),
    campanha: texto(body.campanha, 100),
    conteudo: texto(body.conteudo, 100),
  });
  return Response.json({ ok: status === 200 }, { status });
}
