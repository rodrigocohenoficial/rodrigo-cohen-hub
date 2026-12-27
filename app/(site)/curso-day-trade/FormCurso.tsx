"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { mascararWhatsapp } from "@/app/itera/FormItera";
import { liberar, useLiberado } from "./acesso";

const CAMPO =
  "w-full py-3.5 px-4 rounded-lg border border-line bg-white text-[16px] text-ink placeholder:text-[#9C978A] focus:border-evergreen focus:outline-none";
const BOTAO =
  "w-full bg-evergreen text-bone font-semibold text-[16px] py-4 rounded-lg transition-colors hover:bg-evergreen-700 disabled:opacity-70 inline-flex gap-2 items-center justify-center";

export default function FormCurso({
  titulo,
  texto,
  hrefDepois,
}: {
  titulo: string;
  texto: string;
  // Pra onde a pessoa vai depois do cadastro
  hrefDepois: string;
}) {
  const liberado = useLiberado();
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [aceite, setAceite] = useState(false);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");

    const digitos = whatsapp.replace(/\D/g, "");
    if (nome.trim().length < 2) return setErro("Escreva seu nome.");
    if (digitos.length < 10) return setErro("Confira seu WhatsApp com DDD.");
    if (!aceite) return setErro("Marque a autorização pra continuar.");

    setEnviando(true);
    const params = new URLSearchParams(window.location.search);
    const empresa = new FormData(e.currentTarget).get("empresa");

    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          whatsapp: digitos,
          aceite,
          empresa,
          origem: params.get("utm_source") ?? "site",
          campanha: params.get("utm_campaign") ?? "curso-day-trade",
          conteudo: params.get("utm_content") ?? "",
        }),
        signal: AbortSignal.timeout(6000),
      });
    } catch {
      // Se a planilha falhar, a pessoa entra no curso do mesmo jeito
    }

    setEnviando(false);
    liberar();
  }

  if (liberado) {
    return (
      <div role="status">
        <h2 className="font-serif font-semibold text-evergreen text-[26px] leading-[1.15] mb-3">
          Suas aulas estão liberadas.
        </h2>
        <p className="text-[16px] text-muted mb-6">
          O próximo passo é a sua porta de entrada no mercado.
        </p>
        <Link href={hrefDepois} className={BOTAO}>
          Ir pra próxima aula
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <>
      <h2 className="font-serif font-semibold text-evergreen text-[26px] leading-[1.15] mb-3">
        {titulo}
      </h2>
      <p className="text-[16px] text-muted mb-6">{texto}</p>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="nome" className="block text-[14px] font-medium text-ink mb-1.5">
            Nome
          </label>
          <input
            id="nome"
            type="text"
            autoComplete="name"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Seu nome e sobrenome"
            className={CAMPO}
          />
        </div>
        <div>
          <label htmlFor="whatsapp" className="block text-[14px] font-medium text-ink mb-1.5">
            WhatsApp
          </label>
          <input
            id="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            value={whatsapp}
            onChange={(e) => setWhatsapp(mascararWhatsapp(e.target.value))}
            placeholder="(21) 99999-9999"
            className={CAMPO}
          />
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

        <label className="flex gap-3 items-start text-[13.5px] text-muted leading-snug cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={aceite}
            onChange={(e) => {
              setAceite(e.target.checked);
              setErro("");
            }}
            className="mt-0.5 w-[18px] h-[18px] shrink-0 accent-evergreen"
          />
          <span>
            Autorizo Rodrigo Cohen a guardar meu nome e WhatsApp e a falar
            comigo sobre o curso e investimentos. Veja a{" "}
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

        <button type="submit" disabled={enviando} className={BOTAO}>
          {enviando ? "Um instante..." : "Liberar minhas aulas"}
          {!enviando && <ArrowRight size={18} aria-hidden="true" />}
        </button>
      </form>
    </>
  );
}
