"use client";

import { linkItera } from "@/lib/curso";
import { useLiberado } from "./acesso";

const WHATSAPP_ELAINE = "5511934078388";
const BOTAO =
  "font-semibold text-[16px] px-6 py-3.5 rounded-lg transition-colors inline-flex items-center justify-center text-center";

// Aparece pra quem já fez o cadastro: TNT com a ajuda da Elaine e conta na Itera
export default function ProximoPasso({ aula }: { aula: number }) {
  const liberado = useLiberado();
  if (!liberado) return null;
  const mensagem = encodeURIComponent(
    "Oi, Elaine! Estou no curso Day Trade do Zero, do Cohen, e quero usar o TNT. Como eu começo?",
  );
  return (
    <section className="mt-7 bg-paper border border-line rounded-2xl p-5 sm:p-7">
      <h2 className="font-serif font-semibold text-evergreen text-[22px] leading-[1.2]">
        Treine na mesma tela que eu uso nas aulas
      </h2>
      <p className="text-[16px] text-muted mt-2 max-w-[60ch]">
        Ela se chama TNT e é liberada pra quem abre a conta pela Itera Investimentos, a casa em que
        eu sou sócio, com o meu link. A Elaine, do meu time, te ajuda em cada passo no WhatsApp.
      </p>
      <div className="mt-5 flex flex-col sm:flex-row gap-3">
        <a
          href={`https://wa.me/${WHATSAPP_ELAINE}?text=${mensagem}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BOTAO} bg-[#187540] text-white hover:bg-[#115a30]`}
        >
          Quero o TNT, Elaine!
        </a>
        <a
          href={linkItera(aula)}
          target="_blank"
          rel="noopener"
          className={`${BOTAO} border border-evergreen text-evergreen hover:bg-bone`}
        >
          Abrir minha conta agora
        </a>
      </div>
    </section>
  );
}
