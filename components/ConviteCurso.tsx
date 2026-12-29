import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Convite pro curso gratuito: faixa grande na página inicial, cartão nos artigos de day trade
export default function ConviteCurso({ faixa = false }: { faixa?: boolean }) {
  const botao = (
    <Link
      href="/curso-day-trade"
      className="mt-6 self-start max-sm:self-stretch bg-brass-soft text-evergreen font-semibold text-[16px] px-7 py-4 rounded-lg transition-colors hover:bg-bone inline-flex gap-2 items-center justify-center"
    >
      Começar de graça
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );

  if (!faixa) {
    return (
      <aside className="my-11 bg-evergreen rounded-2xl p-6 sm:p-9 flex flex-col">
        <h2 className="font-serif font-semibold text-bone text-[clamp(24px,3.4vw,30px)] leading-[1.15]">
          Quer aprender day trade na ordem certa?
        </h2>
        <p className="text-[17px] text-[#D5DED7] mt-3 max-w-[52ch]">
          Eu juntei o começo inteiro em 20 aulas curtas, em vídeo. O curso se chama Day Trade do
          Zero e é grátis.
        </p>
        {botao}
      </aside>
    );
  }

  return (
    <section className="bg-evergreen">
      <div className="max-w-[1180px] mx-auto px-7 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-14 items-center">
        <div className="flex flex-col">
          <h2 className="font-serif font-semibold text-bone text-[clamp(30px,4.2vw,46px)] leading-[1.08] tracking-[-0.015em]">
            Aprenda day trade do zero. Grátis.
          </h2>
          <p className="text-[clamp(17px,1.6vw,19px)] text-[#D5DED7] mt-4 max-w-[46ch]">
            São 20 aulas curtas comigo, em vídeo: como o ganho acontece, quanto arriscar e o seu
            primeiro trade com plano, na simulação.
          </p>
          {botao}
          <p className="text-[13.5px] text-[#A9BBB0] mt-4">
            Conteúdo educativo. Day trade tem risco.
          </p>
        </div>
        <Link
          href="/curso-day-trade"
          aria-label="Ver o curso gratuito Day Trade do Zero"
          className="relative block aspect-[1200/646] rounded-2xl overflow-hidden max-lg:order-first"
        >
          <Image
            src="/curso/convite.jpg"
            alt="Rodrigo Cohen no estúdio do curso"
            fill
            sizes="(min-width: 1024px) 590px, 100vw"
            className="object-cover"
          />
        </Link>
      </div>
    </section>
  );
}
