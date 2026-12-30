"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import CampoWhatsapp from "@/components/CampoWhatsapp";
import { INTERMEDIARIO_URL, linkElaine } from "@/lib/curso";
import { erroWhatsapp } from "@/lib/telefone";

const CAMPO =
  "w-full py-3.5 px-4 rounded-lg border border-line bg-white text-[16px] text-ink placeholder:text-[#9C978A] focus:border-evergreen focus:outline-none";
const BOTAO =
  "w-full font-semibold text-[16px] py-4 px-5 rounded-lg transition-colors inline-flex items-center justify-center text-center";
const TITULO = "font-serif font-semibold text-evergreen text-[26px] leading-[1.15]";
const MARCA =
  "flex gap-3 items-start text-[14.5px] text-muted leading-snug cursor-pointer";
const CAIXA = "mt-0.5 w-[18px] h-[18px] shrink-0 accent-evergreen";

// Pedido de acesso ao Intermediário 1. Sai na hora pra quem o painel já viu
// operar em conta real na XP Investimentos. O resto a Elaine confere e libera.
export default function FormIntermediario() {
  const id = useId();
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [conta, setConta] = useState("");
  const [operou, setOperou] = useState(false);
  const [aceite, setAceite] = useState(false);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [pronto, setPronto] = useState(false);
  const [liberado, setLiberado] = useState(false);

  // A resposta é bem menor que o formulário: sem isto, o celular para no bloco de baixo
  const resposta = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (pronto) resposta.current?.scrollIntoView({ block: "center" });
  }, [pronto]);

  const zap = linkElaine(
    `Oi, Elaine! ${nome.trim() ? `Aqui é ${nome.trim()}. ` : ""}Quero liberar o Intermediário 1 do curso do Cohen.${pronto ? " Já preenchi o pedido no site." : ""}`,
  );

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");
    if (nome.trim().length < 2) return setErro("Escreva seu nome.");
    const erroNumero = erroWhatsapp(whatsapp);
    if (erroNumero) return setErro(erroNumero);
    if (conta.length < 4) return setErro("Escreva o número da sua conta. São só números.");
    if (!operou) return setErro("Falta o primeiro trade em conta real. Treine na simulação, sem pressa, e volte aqui quando fizer.");
    if (!aceite) return setErro("Marque a autorização pra continuar.");

    const empresa = new FormData(e.currentTarget).get("empresa");
    setEnviando(true);
    try {
      const res = await fetch("/api/curso/pedido", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          whatsapp,
          conta,
          operou,
          aceite,
          empresa,
        }),
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) throw new Error(String(res.status));
      setLiberado((await res.json()).liberado === true);
      setPronto(true);
      track("Pedido do Intermediário");
    } catch {
      setErro("O pedido não foi enviado. Tente de novo ou chame a Elaine no botão verde.");
    }
    setEnviando(false);
  }

  if (liberado) {
    return (
      <div ref={resposta} role="status">
        <h3 className={TITULO}>Acesso liberado!</h3>
        <p className="text-[16px] text-muted mt-3 mb-6">
          A sua conta e o seu primeiro trade já estão confirmados. O link das aulas foi pro seu
          WhatsApp. Se preferir, entre por aqui com o seu número.
        </p>
        <Link
          href={INTERMEDIARIO_URL}
          className={`${BOTAO} bg-evergreen text-bone hover:bg-evergreen-700`}
        >
          Ir pras aulas
        </Link>
      </div>
    );
  }

  if (pronto) {
    return (
      <div ref={resposta} role="status">
        <h3 className={TITULO}>Pedido recebido.</h3>
        <p className="text-[16px] text-muted mt-3 mb-6">
          A Elaine vai conferir a sua conta e o seu primeiro trade. Quando ela liberar, o seu acesso
          chega neste WhatsApp. Quer adiantar? Mande um oi pra ela agora.
        </p>
        <a
          href={zap}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BOTAO} bg-[#187540] text-white hover:bg-[#115a30]`}
        >
          Avisar a Elaine no WhatsApp
        </a>
      </div>
    );
  }

  return (
    <>
      <h3 className={TITULO}>Já fez os dois primeiros passos?</h3>
      <p className="text-[16px] text-muted mt-3 mb-6">
        Peça aqui o seu acesso ao Intermediário 1. Já foi liberado?{" "}
        <Link href={INTERMEDIARIO_URL} className="text-evergreen underline underline-offset-2">
          Entre com o seu WhatsApp
        </Link>
        .
      </p>
      <form onSubmit={enviar} noValidate className="space-y-4">
        <div>
          <label htmlFor={`${id}-nome`} className="block text-[14px] font-medium text-ink mb-1.5">
            Nome
          </label>
          <input
            id={`${id}-nome`}
            type="text"
            autoComplete="name"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Seu nome e sobrenome"
            className={CAMPO}
          />
        </div>
        <CampoWhatsapp id={`${id}-whatsapp`} valor={whatsapp} aoMudar={setWhatsapp} />
        <div>
          <label htmlFor={`${id}-conta`} className="block text-[14px] font-medium text-ink mb-1.5">
            Número da sua conta na XP Investimentos
          </label>
          <input
            id={`${id}-conta`}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={conta}
            onChange={(e) => setConta(e.target.value.replace(/\D/g, "").slice(0, 12))}
            placeholder="Só os números"
            aria-describedby={`${id}-conta-ajuda`}
            className={CAMPO}
          />
          <p id={`${id}-conta-ajuda`} className="text-[13.5px] text-muted mt-1.5">
            Só o número da conta. Senha, nunca.
          </p>
        </div>

        {/* Campo invisível contra robôs */}
        <input
          type="text"
          name="empresa"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <label className={`${MARCA} pt-1`}>
          <input
            type="checkbox"
            checked={operou}
            onChange={(e) => {
              setOperou(e.target.checked);
              setErro("");
            }}
            className={CAIXA}
          />
          <span>Já fiz pelo menos 1 trade em conta real.</span>
        </label>
        <label className={MARCA}>
          <input
            type="checkbox"
            checked={aceite}
            onChange={(e) => {
              setAceite(e.target.checked);
              setErro("");
            }}
            className={CAIXA}
          />
          <span>
            Autorizo Rodrigo Cohen a guardar estes dados pra conferir a minha conta e a falar comigo
            sobre o curso e investimentos. Veja a{" "}
            <a
              href="/privacidade"
              target="_blank"
              rel="noopener"
              className="text-evergreen underline underline-offset-2"
            >
              política de privacidade
            </a>
            .
          </span>
        </label>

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
          {enviando ? "Conferindo a sua conta..." : "Pedir meu acesso"}
        </button>
        <a
          href={zap}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BOTAO} border border-[#187540] text-[#187540] hover:bg-[#187540] hover:text-white`}
        >
          Falar direto com a Elaine
        </a>
      </form>
    </>
  );
}
