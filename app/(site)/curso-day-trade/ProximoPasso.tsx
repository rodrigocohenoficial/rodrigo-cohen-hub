"use client";

import { LINK_ELAINE, linkItera } from "@/lib/curso";
import BotoesItera from "./BotoesItera";
import { useLiberado } from "./acesso";

export default function ProximoPasso({ aula }: { aula: number }) {
  return (
    <section className="mt-7 bg-evergreen border border-bone/15 rounded-2xl p-5 sm:p-7">
      <h2 className="font-serif font-semibold text-bone text-[22px] leading-[1.2]">
        Treine na mesma tela que eu uso nas aulas
      </h2>
      <p className="text-[16px] text-[#C5D1C9] mt-2 max-w-[60ch]">
        Ela se chama TNT e é liberada pra quem abre a conta pelo meu link na Itera Investimentos, a
        casa em que eu sou sócio. Ficou com dúvida? A Elaine, do meu time, abre com você no WhatsApp.
      </p>
      <BotoesItera aula={aula} />
    </section>
  );
}

// No celular, os dois caminhos ficam sempre à mão pra quem já fez o cadastro
export function BarraConta({ aula }: { aula: number }) {
  if (!useLiberado()) return null;
  const botao =
    "flex-1 font-semibold text-[15px] py-3 rounded-lg inline-flex items-center justify-center";
  return (
    <div className="lg:hidden sticky bottom-0 z-40 bg-[#0A1C15] border-t border-bone/15 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] flex gap-3">
      <a
        href={linkItera(aula)}
        target="_blank"
        rel="noopener"
        className={`${botao} bg-brass-soft text-evergreen`}
      >
        Abrir minha conta
      </a>
      <a
        href={LINK_ELAINE}
        target="_blank"
        rel="noopener noreferrer"
        className={`${botao} bg-[#187540] text-white`}
      >
        Chamar a Elaine
      </a>
    </div>
  );
}
