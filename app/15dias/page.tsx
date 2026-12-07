import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, Bot, MonitorPlay, GraduationCap } from "lucide-react";
import FormItera from "../itera/FormItera";

export const metadata: Metadata = {
  title: "15 dias de robô e Sala ao Vivo",
  description:
    "Condição da Lista VIP da Black: abra sua conta na ITERA e libere 15 dias do robô CohenScalper, da Sala ao Vivo e dos cursos para iniciantes.",
  robots: { index: false, follow: false },
};

const beneficios = [
  {
    icone: Bot,
    titulo: "Robô CohenScalper",
    texto: "Veja na prática como ele entra e sai do mercado.",
    nota: "Margem para usar o robô com 2 contratos: no mínimo R$ 2.000.",
  },
  {
    icone: MonitorPlay,
    titulo: "Sala ao Vivo",
    texto: "Eu e meu time operando o mercado em tempo real.",
  },
  {
    icone: GraduationCap,
    titulo: "Cursos gratuitos",
    texto: "Do Zero ao Primeiro Trade + Setup, pra quem está começando.",
  },
];

const passos = [
  "Deixe seu nome e WhatsApp aqui embaixo.",
  "Abra sua conta pelo meu link da ITERA, que aparece no próximo passo. Não tem custo nem mensalidade.",
  "Chame a Elaine, do meu time, no WhatsApp. Ela te ajuda e libera seu acesso.",
  "Siga o passo a passo de instalação do robô em robos.tradernation.com.br.",
];

export default function QuinzeDiasPage() {
  return (
    <main className="min-h-screen px-4 py-10 sm:py-14">
      <div className="w-full max-w-[560px] mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Image
            src="/img/rodrigo-cohen.jpg"
            alt="Rodrigo Cohen"
            width={52}
            height={52}
            className="w-[52px] h-[52px] rounded-full object-cover object-top border-2 border-brass"
            priority
          />
          <div className="leading-tight">
            <span className="block font-serif font-semibold text-[18px] text-evergreen">
              Rodrigo Cohen
            </span>
            <span className="block text-[13px] text-muted">
              Analista CNPI · trader profissional desde 2009
            </span>
          </div>
        </div>

        <span className="inline-block text-[12px] tracking-[0.16em] uppercase font-semibold text-brass">
          Condição exclusiva da Lista VIP da Black
        </span>
        <h1 className="font-serif font-semibold text-evergreen text-[clamp(32px,8vw,46px)] leading-[1.05] tracking-[-0.02em] mt-3 mb-4">
          Ficou de fora da Black? Comece pelos 15 dias.
        </h1>
        <p className="text-[17px] text-ink/80 mb-3">
          Muita gente que estava na Lista VIP não conseguiu entrar na turma. Na
          enquete dos grupos, mais da metade respondeu: &ldquo;não sei se tenho
          dinheiro pra começar&rdquo;.
        </p>
        <p className="text-[17px] text-ink/80 mb-9">
          Então abri um caminho sem comprar curso. Abrindo sua conta na{" "}
          <strong className="text-evergreen">ITERA Investimentos</strong>,
          ligada à <strong className="text-evergreen">XP Investimentos</strong>,
          você libera por 15 dias:
        </p>

        <ul className="grid gap-3 mb-6">
          {beneficios.map(({ icone: Icone, titulo, texto, nota }) => (
            <li
              key={titulo}
              className="flex gap-4 items-start bg-paper border border-line rounded-2xl p-5"
            >
              <span className="shrink-0 w-11 h-11 rounded-full bg-evergreen text-bone flex items-center justify-center">
                <Icone size={20} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-serif font-semibold text-[19px] text-evergreen leading-tight">
                  {titulo}
                </h2>
                <p className="text-[15px] text-muted mt-1">{texto}</p>
                {nota && (
                  <p className="text-[12px] text-muted/90 mt-1.5">({nota})</p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <a
          href="#comecar"
          className="w-full mb-12 bg-evergreen text-bone font-semibold text-[16px] py-4 rounded-lg transition-colors hover:bg-evergreen-700 inline-flex gap-2 items-center justify-center"
        >
          Quero meus 15 dias
          <ArrowDown size={18} aria-hidden="true" />
        </a>

        <h2 className="font-serif font-semibold text-[24px] text-evergreen mb-4">
          Como funciona
        </h2>
        <ol className="grid gap-3 mb-4">
          {passos.map((passo, i) => (
            <li key={passo} className="flex gap-3 items-start">
              <span className="shrink-0 w-7 h-7 rounded-full border border-brass text-brass text-[14px] font-semibold flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-[16px] text-ink/85 pt-0.5">{passo}</span>
            </li>
          ))}
        </ol>
        <p className="text-[15px] text-muted mb-5">
          Os 15 dias só começam a contar quando o seu acesso é liberado.
        </p>
        <div className="rounded-xl border border-brass/40 bg-paper p-5 mb-10">
          <p className="text-[16px] text-ink/85">
            <strong className="text-evergreen">
              Já tem conta na XP Investimentos?
            </strong>{" "}
            Também vale. Você transfere sua conta ou abre uma subconta com a
            ITERA. A Elaine te ajuda.
          </p>
          <p className="text-[15px] text-ink/85 mt-3">
            <strong className="text-evergreen">Importante:</strong> conta nova,
            transferência ou subconta, tudo precisa ser feito pelo meu link da
            ITERA. Sem ele, os 15 dias não são liberados.
          </p>
        </div>

        <div
          id="comecar"
          className="scroll-mt-6 bg-paper border border-line rounded-[20px] p-7 sm:p-8 shadow-[0_18px_40px_-28px_rgba(18,46,36,0.45)] mb-10"
        >
          <FormItera
            titulo="Quero meus 15 dias."
            texto="Deixe seu nome e WhatsApp. No próximo passo aparecem o meu link da ITERA e o WhatsApp da Elaine, do meu time."
            botao="Quero meus 15 dias"
            campanhaPadrao="15dias"
            whatsappEquipe="5511934078388"
            nomeEquipe="Elaine"
            mensagemWhatsapp="Oi, Elaine! Sou {nome}. Vim pela página dos 15 dias do Rodrigo Cohen e quero liberar o robô e a Sala ao Vivo."
          />
        </div>

        <blockquote className="border-l-2 border-brass pl-4 mb-10">
          <p className="font-serif text-[19px] leading-snug text-evergreen">
            Um conselho de quem opera desde 2009: comece pelo simulador.
            Aprenda o processo antes de colocar dinheiro.
          </p>
          <footer className="text-[14px] text-muted mt-2">Rodrigo Cohen</footer>
        </blockquote>

        <footer className="text-[12px] leading-relaxed text-muted border-t border-line pt-5">
          <p className="mb-2">
            Transparência: Rodrigo Cohen é sócio da ITERA Investimentos.
          </p>
          <p>
            Day trade e renda variável envolvem risco de perda, inclusive
            superior ao capital investido. Resultado passado não garante
            resultado futuro. Conteúdo educacional, sem recomendação de
            investimento. Rodrigo Cohen, Analista CNPI.
          </p>
        </footer>
      </div>
    </main>
  );
}
