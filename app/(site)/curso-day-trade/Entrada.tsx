"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AULAS, MODULOS, urlAula } from "@/lib/curso";
import FormCurso from "./FormCurso";
import { enviarPendente, useLiberado, useProximaAula } from "./acesso";

const PERGUNTAS = [
  {
    pergunta: "Você já abriu um gráfico de day trade?",
    opcoes: ["Nunca abri", "Já olhei, mas não entendi", "Sim, sei ler os candles"],
  },
  {
    pergunta: "O mini índice andou 100 pontos a seu favor, com 1 contrato. Quanto você ganhou?",
    opcoes: ["Não sei", "R$ 20", "R$ 100", "R$ 200"],
  },
  {
    pergunta: "Você já comprou ou vendeu numa plataforma?",
    opcoes: ["Nunca", "Só na simulação", "Sim, com dinheiro de verdade"],
  },
  {
    pergunta: "Antes de entrar num trade, o que você já deixa definido?",
    opcoes: ["Nada, ainda não opero", "Só o preço de entrada", "Stop, alvo e quantos contratos"],
  },
];

// A primeira lacuna que aparece define por onde começar
function calcular([grafico, ponto, plataforma, plano]: number[]) {
  if (grafico === 0) return { inicio: 1, nivel: "do zero" };
  if (grafico === 1 || ponto !== 1) return { inicio: 5, nivel: "conhece pouco" };
  if (plataforma === 0) return { inicio: 9, nivel: "lê gráfico, nunca operou" };
  if (plano !== 2) return { inicio: 13, nivel: "opera sem plano" };
  return { inicio: 17, nivel: "opera com plano" };
}

const EXPLICACAO: Record<number, string> = {
  1: "Você começa do começo, sem pular nada.",
  5: "Você já viu um gráfico. Agora vai entender o que ele mostra e quanto vale cada ponto.",
  9: "Você já lê o gráfico. Falta montar a sua mesa e dar o primeiro clique na simulação.",
  13: "Você já clica. Agora vai proteger o seu dinheiro e acertar o tamanho da mão.",
  17: "Você já opera com stop e alvo. Vá direto pro plano completo e pro replay.",
};

export default function Entrada() {
  const router = useRouter();
  const liberado = useLiberado();
  const proxima = useProximaAula();
  const [respostas, setRespostas] = useState<number[]>([]);
  const [pulou, setPulou] = useState(false);

  useEffect(() => {
    void enviarPendente();
  }, []);

  if (liberado) {
    return (
      <div role="status">
        <h2 className="font-serif font-semibold text-evergreen text-[26px] leading-[1.15]">
          Suas aulas estão liberadas.
        </h2>
        <p className="text-[16px] text-muted mt-3 mb-6">
          {proxima.feitas > 0
            ? `Você já concluiu ${proxima.feitas} de ${AULAS.length}. Continue de onde parou.`
            : "Comece agora. Leva poucos minutos."}
        </p>
        <Link
          href={proxima.href}
          className="w-full bg-evergreen text-bone font-semibold text-[16px] py-4 px-5 rounded-lg transition-colors hover:bg-evergreen-700 inline-flex gap-2 items-center justify-center"
        >
          Assistir à aula {proxima.aula.numero}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const passo = respostas.length;

  if (pulou || passo === PERGUNTAS.length) {
    const { inicio, nivel } = pulou
      ? { inicio: 1, nivel: "não respondeu" }
      : calcular(respostas);
    const modulo = MODULOS.findIndex((m) => m.aulas.some((a) => a.numero === inicio));
    const abrirAula = () => router.push(urlAula(AULAS[inicio - 1]));
    return (
      <div>
        <FormCurso
          titulo={pulou ? "Libere as 20 aulas" : `Comece pela aula ${inicio}`}
          texto={
            pulou
              ? "Deixe seu nome e WhatsApp. É grátis e abre na hora."
              : `${EXPLICACAO[inicio]} Seu ponto de partida é o módulo ${modulo + 1}, e as 20 aulas ficam abertas pra você.`
          }
          inicio={inicio}
          nivel={nivel}
          aoLiberar={abrirAula}
        />
        <button
          type="button"
          onClick={() => {
            setPulou(false);
            setRespostas([]);
          }}
          className="mt-4 text-[14px] font-medium text-muted inline-flex gap-1.5 items-center hover:text-evergreen"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          {pulou ? "Responder as perguntas" : "Refazer as perguntas"}
        </button>
      </div>
    );
  }

  const atual = PERGUNTAS[passo];
  return (
    <div>
      <p className="text-[14px] font-semibold text-[#8A6428]">
        Descubra por onde começar
        <span className="font-medium text-muted"> · {passo + 1} de {PERGUNTAS.length}</span>
      </p>
      <div className="h-1 bg-bone-2 rounded-full mt-3 overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-brass transition-[width] duration-300"
          style={{ width: `${((passo + 1) / PERGUNTAS.length) * 100}%` }}
        />
      </div>
      <fieldset key={passo} className="mt-6">
        <legend className="font-serif font-semibold text-evergreen text-[23px] leading-[1.2]">
          {atual.pergunta}
        </legend>
        <div className="mt-5 space-y-2.5">
          {atual.opcoes.map((opcao, i) => (
            <button
              key={opcao}
              type="button"
              onClick={() => setRespostas([...respostas, i])}
              className="w-full text-left text-[16px] font-medium text-ink bg-white border border-line rounded-lg px-4 py-3.5 transition-colors hover:border-evergreen hover:bg-bone"
            >
              {opcao}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-5 flex justify-between gap-4 text-[14px] font-medium text-muted">
        {passo > 0 ? (
          <button
            type="button"
            onClick={() => setRespostas(respostas.slice(0, -1))}
            className="hover:text-evergreen"
          >
            Voltar
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={() => setPulou(true)}
          className="underline underline-offset-4 decoration-line hover:text-evergreen"
        >
          Pular e ir pro cadastro
        </button>
      </div>
    </div>
  );
}
