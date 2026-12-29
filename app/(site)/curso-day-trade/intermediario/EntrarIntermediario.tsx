"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import CampoWhatsapp from "@/components/CampoWhatsapp";
import { CURSO_URL, linkElaine } from "@/lib/curso";
import { erroWhatsapp } from "@/lib/telefone";

const BOTAO =
  "w-full font-semibold text-[16px] py-4 px-5 rounded-lg transition-colors inline-flex items-center justify-center text-center";
const FALHOU = "Não consegui falar com o sistema agora. Tente de novo em um minuto ou chame a Elaine.";

async function enviar(rota: string, dados: Record<string, string>) {
  const res = await fetch(`/api/curso/${rota}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw new Error(String(res.status));
  return (await res.json()) as { ok: boolean; mensagem?: string };
}

// Entrada com o WhatsApp liberado: o código de 6 números chega na hora
export default function EntrarIntermediario({ linkVencido }: { linkVencido: boolean }) {
  const id = useId();
  const router = useRouter();
  const [whatsapp, setWhatsapp] = useState("");
  const [codigo, setCodigo] = useState("");
  const [mandou, setMandou] = useState(false);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function pedir() {
    setErro("");
    const erroNumero = erroWhatsapp(whatsapp);
    if (erroNumero) return setErro(erroNumero);
    setEnviando(true);
    try {
      const r = await enviar("codigo", { whatsapp });
      if (r.ok) setMandou(true);
      else setErro(r.mensagem || FALHOU);
    } catch {
      setErro(FALHOU);
    }
    setEnviando(false);
  }

  async function entrar() {
    setErro("");
    if (codigo.length !== 6) return setErro("O código tem 6 números.");
    setEnviando(true);
    try {
      const r = await enviar("entrar", { whatsapp, codigo });
      if (r.ok) return router.refresh();
      setErro(r.mensagem || "Código errado ou vencido. Peça um novo.");
    } catch {
      setErro(FALHOU);
    }
    setEnviando(false);
  }

  return (
    <>
      <h2 className="font-serif font-semibold text-evergreen text-[26px] leading-[1.15]">
        {mandou ? "Digite o código" : "Entre com o seu WhatsApp"}
      </h2>
      <p className="text-[16px] text-muted mt-3 mb-6" role={mandou ? "status" : undefined}>
        {mandou
          ? `Se o ${whatsapp} já foi liberado, o código chega nele agora. Vale por 10 minutos.`
          : (linkVencido ? "Esse link não vale mais. " : "") +
            "Use o mesmo número que você colocou no pedido. A gente manda um código de 6 números."}
      </p>
      <form
        noValidate
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (mandou) entrar();
          else pedir();
        }}
      >
        {mandou ? (
          <div>
            <label htmlFor={`${id}-codigo`} className="block text-[14px] font-medium text-ink mb-1.5">
              Código de 6 números
            </label>
            <input
              id={`${id}-codigo`}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
              value={codigo}
              onChange={(e) => setCodigo(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className="w-full py-3.5 px-4 rounded-lg border border-line bg-white text-[24px] tracking-[0.3em] tabular-nums text-ink focus:border-evergreen focus:outline-none"
            />
          </div>
        ) : (
          <CampoWhatsapp id={`${id}-whatsapp`} valor={whatsapp} aoMudar={setWhatsapp} />
        )}
        {erro && (
          <p role="alert" className="text-[14px] font-medium text-[#A33A2B]">
            {erro}
          </p>
        )}
        <button
          type="submit"
          disabled={enviando}
          className={`${BOTAO} bg-evergreen text-bone hover:bg-evergreen-700 disabled:opacity-70`}
        >
          {enviando ? "Um instante..." : mandou ? "Abrir as aulas" : "Receber meu código"}
        </button>
        {mandou && (
          <button
            type="button"
            onClick={() => {
              setMandou(false);
              setCodigo("");
              setErro("");
            }}
            className="text-[14px] text-muted underline underline-offset-4 decoration-line hover:text-evergreen"
          >
            Trocar o número ou pedir outro código
          </button>
        )}
      </form>
      <div className="mt-7 pt-5 border-t border-line text-[15px] text-muted space-y-2">
        <p>
          Ainda não pediu?{" "}
          <a href={`${CURSO_URL}#liberar`} className="text-evergreen underline underline-offset-2">
            Veja como liberar o seu acesso
          </a>
          .
        </p>
        <p>
          O código não chegou?{" "}
          <a
            href={linkElaine("Oi, Elaine! Não consegui entrar no Intermediário 1 do curso do Cohen. Pode me ajudar?")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-evergreen underline underline-offset-2"
          >
            Chame a Elaine
          </a>
          .
        </p>
      </div>
    </>
  );
}
