import Image from "next/image";
import { Lock } from "lucide-react";
import { INTERMEDIARIO, tempo } from "@/lib/curso";

// As 10 aulas com uma tela de cada uma. O toque leva pro pedido de acesso.
// O módulo do meio tem 4 aulas e aparece maior: é onde estão as duas entradas.
export default function VitrineIntermediario() {
  return (
    <div className="mt-12 space-y-14">
      {INTERMEDIARIO.map((modulo) => {
        const maior = modulo.aulas.length === 4;
        return (
          <div key={modulo.titulo}>
            <h3 className="font-serif font-semibold text-bone text-[clamp(24px,2.6vw,32px)] leading-[1.12] text-balance">
              {modulo.titulo}
            </h3>
            <ol className={`mt-6 grid gap-x-6 gap-y-6 sm:gap-y-9 sm:grid-cols-2 ${maior ? "" : "lg:grid-cols-3"}`}>
              {modulo.aulas.map((aula) => (
                <li key={aula.numero}>
                  <a
                    href="#liberar"
                    className="group grid grid-cols-[132px_1fr] gap-4 sm:block"
                  >
                    <span className="relative block self-start overflow-hidden rounded-lg sm:rounded-xl border border-bone/15 group-hover:border-brass-soft transition-colors">
                      <Image
                        src={`/curso/inter-${aula.numero}-tela.jpg`}
                        alt=""
                        width={720}
                        height={404}
                        sizes={
                          maior
                            ? "(min-width: 1180px) 550px, (min-width: 640px) 48vw, 132px"
                            : "(min-width: 1180px) 360px, (min-width: 640px) 48vw, 132px"
                        }
                        className="w-full aspect-[16/9] object-cover"
                      />
                      <span className="absolute right-1.5 bottom-1.5 sm:right-3 sm:bottom-3 inline-flex items-center gap-1.5 rounded-md bg-[#0A1C15]/90 px-2 py-1 text-[13px] leading-none text-bone tabular-nums">
                        <Lock size={12} aria-hidden="true" />
                        {tempo(aula.segundos)}
                      </span>
                    </span>
                    <span className="block sm:mt-4">
                      <span className="block font-semibold text-[17px] sm:text-[19px] leading-snug text-bone group-hover:underline underline-offset-4 decoration-brass-soft">
                        <span className="text-brass-soft">{aula.numero}.</span> {aula.titulo}
                      </span>
                      <span className="block mt-1 text-[15px] sm:text-[16px] leading-snug text-[#A9BBB0]">
                        {aula.resumo}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        );
      })}
    </div>
  );
}
