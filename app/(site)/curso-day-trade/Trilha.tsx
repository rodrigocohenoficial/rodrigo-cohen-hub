"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { AULAS, CURSO_URL, MODULOS, tempo, urlAula, type Aula } from "@/lib/curso";
import { concluir, useFeitas, useLiberado } from "./acesso";

export function BotaoConcluir({ aula }: { aula: Aula }) {
  const router = useRouter();
  const liberado = useLiberado();
  const proxima = AULAS.find((a) => a.numero === aula.numero + 1);
  if (!liberado) return null;
  return (
    <button
      type="button"
      onClick={() => {
        concluir(aula.numero);
        router.push(proxima ? urlAula(proxima) : CURSO_URL);
      }}
      className="bg-brass-soft text-evergreen font-semibold text-[16px] px-6 py-3.5 rounded-lg transition-colors hover:bg-bone inline-flex gap-2 items-center"
    >
      {proxima ? `Concluir e ir pra aula ${proxima.numero}` : "Concluir o curso"}
      <ArrowRight size={18} aria-hidden="true" />
    </button>
  );
}

export function ListaDeAulas({ atual }: { atual: number }) {
  const feitas = useFeitas();
  return (
    <nav aria-label="Aulas do curso" className="bg-evergreen border border-bone/15 rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-bone/15">
        <p className="font-serif font-semibold text-bone text-[18px]">Aulas do curso</p>
        <p className="text-[13.5px] text-[#A9BBB0]">
          {feitas.length} de {AULAS.length} concluídas
        </p>
        <div className="h-1 bg-bone/15 rounded-full mt-2.5 overflow-hidden" aria-hidden="true">
          <div className="h-full bg-brass" style={{ width: `${(feitas.length / AULAS.length) * 100}%` }} />
        </div>
      </div>
      <div className="lg:max-h-[calc(100vh-230px)] overflow-y-auto pb-3">
        {MODULOS.map((modulo, i) => (
          <div key={modulo.titulo}>
            <p className="px-5 pt-4 pb-1.5 text-[13px] font-semibold text-[#A9BBB0] leading-snug">
              Módulo {i + 1}. {modulo.titulo}
            </p>
            <ol>
              {modulo.aulas.map((a) => {
                const aqui = a.numero === atual;
                return (
                  <li key={a.numero}>
                    <Link
                      href={urlAula(a)}
                      aria-current={aqui ? "page" : undefined}
                      className={`grid grid-cols-[24px_1fr_auto] gap-2 px-5 py-2 text-[14.5px] leading-snug ${
                        aqui ? "bg-brass-soft text-evergreen font-semibold" : "text-bone hover:bg-bone/10"
                      }`}
                    >
                      <span className={aqui ? "text-evergreen" : "text-brass-soft"}>
                        {feitas.includes(a.numero) ? (
                          <Check size={16} className="mt-0.5" aria-label="Concluída" />
                        ) : (
                          a.numero
                        )}
                      </span>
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
      </div>
    </nav>
  );
}
