import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { AULAS_INTER, CURSO_URL, INTERMEDIARIO, INTERMEDIARIO_NOME, INTERMEDIARIO_URL, linkElaine, tempo } from "@/lib/curso";
import { conferirAcesso } from "@/lib/intermediario";
import VideoAula from "../VideoAula";
import EntrarIntermediario from "./EntrarIntermediario";

export const metadata: Metadata = {
  title: `Intermediário 1: ${INTERMEDIARIO_NOME}`,
  robots: { index: false, follow: false },
};

const H1 =
  "font-serif font-semibold text-bone text-[clamp(28px,3.8vw,42px)] leading-[1.1] tracking-[-0.015em] text-balance";

export default async function Intermediario({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const busca = await searchParams;
  // Link que chega no WhatsApp. A página não grava cookie, então passa pela rota.
  if (typeof busca.acesso === "string") {
    redirect(`/api/curso/abrir?acesso=${encodeURIComponent(busca.acesso)}`);
  }
  const acesso = busca.erro === "painel" ? { situacao: "sem-resposta" as const } : await conferirAcesso();

  if (acesso.situacao !== "liberado") {
    return (
      <div className="curso-escuro bg-[#0A1C15] text-bone">
        <div className="max-w-[1080px] mx-auto px-5 sm:px-7 pt-10 pb-20 grid gap-x-14 gap-y-9 lg:grid-cols-[1fr_minmax(0,440px)] items-center">
          <div>
            <p className="text-[15px] font-medium text-brass-soft mb-2">Intermediário 1</p>
            <h1 className={H1}>{INTERMEDIARIO_NOME}</h1>
            <p className="mt-4 text-[17px] text-[#A9BBB0] max-w-[46ch]">
              São 10 aulas com duas entradas que eu uso: a compra no recuo e o retorno na VWAP. Assista
              na ordem. Uma prepara a outra.
            </p>
          </div>
          <div className="bg-paper text-ink rounded-2xl p-6 sm:p-8">
            {acesso.situacao === "fora" ? (
              <EntrarIntermediario linkVencido={busca.erro === "link"} />
            ) : (
              <div role="alert">
                <h2 className="font-serif font-semibold text-evergreen text-[26px] leading-[1.15]">
                  Não consegui conferir o seu acesso agora
                </h2>
                <p className="text-[16px] text-muted mt-3">
                  O seu acesso continua valendo. <a href={INTERMEDIARIO_URL} className="text-evergreen underline underline-offset-2">
                    Tente de novo
                  </a>{" "}
                  em um minuto. Se não abrir,{" "}
                  <a
                    href={linkElaine("Oi, Elaine! O Intermediário 1 do curso do Cohen não está abrindo pra mim.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-evergreen underline underline-offset-2"
                  >
                    chame a Elaine
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  const pedida = Number(busca.aula);
  const aula = AULAS_INTER.find((a) => a.numero === pedida) ?? AULAS_INTER[0];
  const proxima = AULAS_INTER.find((a) => a.numero === aula.numero + 1);
  const url = (n: number) => `${INTERMEDIARIO_URL}?aula=${n}`;

  return (
    <div className="curso-escuro bg-[#0A1C15] text-bone">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-7 pt-6 pb-20 grid gap-10 lg:grid-cols-[1fr_340px] items-start">
        <div className="min-w-0">
          <Link
            href={CURSO_URL}
            className="inline-block mb-4 text-[14.5px] font-medium text-[#A9BBB0] hover:text-bone"
          >
            &larr; Curso de day trade
          </Link>
          <VideoAula
            key={aula.numero}
            aula={aula}
            video={acesso.videos[aula.numero - 1]}
            capa={`/curso/inter-${aula.numero}.jpg`}
          />
          <div className="mt-6 flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-[620px]">
              <p className="text-[15px] font-medium text-brass-soft mb-1.5">
                {acesso.nome && aula.numero === 1 ? `Boas-vindas, ${acesso.nome}! ` : ""}
                Aula {aula.numero} de {AULAS_INTER.length}
              </p>
              <h1 className={H1}>{aula.titulo}</h1>
            </div>
            {proxima && (
              <Link
                href={url(proxima.numero)}
                className="bg-brass-soft text-evergreen font-semibold text-[16px] px-6 py-3.5 rounded-lg transition-colors hover:bg-bone inline-flex gap-2 items-center"
              >
                Ir pra aula {proxima.numero}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
          <p className="text-[13.5px] text-[#A9BBB0] mt-10 max-w-[70ch]">
            Conteúdo educativo, sem recomendação de compra ou venda. Day trade tem risco. Resultado
            passado não garante resultado futuro.
          </p>
        </div>
        <nav
          aria-label="Aulas do Intermediário 1"
          className="lg:sticky lg:top-[88px] bg-evergreen border border-bone/15 rounded-2xl overflow-hidden pb-3"
        >
          <p className="px-5 py-4 border-b border-bone/15 font-serif font-semibold text-bone text-[18px]">
            {INTERMEDIARIO_NOME}
          </p>
          {INTERMEDIARIO.map((modulo) => (
            <div key={modulo.titulo}>
              <p className="px-5 pt-4 pb-1.5 text-[13px] font-semibold text-[#A9BBB0] leading-snug">
                {modulo.titulo}
              </p>
              <ol>
                {modulo.aulas.map((a) => {
                  const aqui = a.numero === aula.numero;
                  return (
                    <li key={a.numero}>
                      <Link
                        href={url(a.numero)}
                        aria-current={aqui ? "page" : undefined}
                        className={`grid grid-cols-[24px_1fr_auto] gap-2 px-5 py-2 text-[14.5px] leading-snug ${
                          aqui ? "bg-brass-soft text-evergreen font-semibold" : "text-bone hover:bg-bone/10"
                        }`}
                      >
                        <span className={aqui ? "text-evergreen" : "text-brass-soft"}>{a.numero}</span>
                        <span>{a.titulo}</span>
                        <span className={`tabular-nums ${aqui ? "text-evergreen" : "text-[#A9BBB0]"}`}>
                          {tempo(a.segundos)}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
