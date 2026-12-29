"use client";

import { linkItera } from "@/lib/curso";
import { useLiberado } from "./acesso";

const WHATSAPP_ELAINE = "5511934078388";
const BOTAO =
  "font-semibold text-[16px] px-6 py-3.5 rounded-lg transition-colors inline-flex items-center justify-center text-center";

// Aparece pra quem já fez o cadastro: contato com a Elaine e conta na Itera
export default function ProximoPasso({ aula }: { aula: number }) {
  const liberado = useLiberado();
  if (!liberado) return null;
  const mensagem = encodeURIComponent(
    "Oi, Elaine! Me cadastrei no curso Day Trade do Zero, do Cohen, e quero uma ajuda pra começar.",
  );
  return (
    <section className="mt-7 bg-paper border border-line rounded-2xl p-5 sm:p-7">
      <h2 className="font-serif font-semibold text-evergreen text-[22px] leading-[1.2]">
        Quer uma ajuda pra começar?
      </h2>
      <p className="text-[16px] text-muted mt-2 max-w-[60ch]">
        A Elaine, do meu time, tira suas dúvidas no WhatsApp. E, se você quer abrir sua conta, eu
        indico a Itera Investimentos, a casa em que eu sou sócio.
      </p>
      <div className="mt-5 flex flex-col sm:flex-row gap-3">
        <a
          href={`https://wa.me/${WHATSAPP_ELAINE}?text=${mensagem}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BOTAO} bg-[#187540] text-white hover:bg-[#115a30]`}
        >
          Falar com a Elaine
        </a>
        <a
          href={linkItera(aula)}
          target="_blank"
          rel="noopener"
          className={`${BOTAO} border border-evergreen text-evergreen hover:bg-bone`}
        >
          Abrir minha conta na Itera
        </a>
      </div>
    </section>
  );
}
