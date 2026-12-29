import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FAQ from "@/components/FAQ";
import {
  AULAS,
  CURSO_NO_AR,
  CURSO_NOME,
  CURSO_URL,
  MINUTOS_TOTAIS,
  MODULOS,
  cursoVisivel,
  tempo,
  urlAula,
} from "@/lib/curso";
import { breadcrumbSchema, courseSchema } from "@/lib/schema";
import Entrada from "./Entrada";
import Teaser from "./Teaser";

const DESCRICAO = `Curso de day trade gratuito pra quem nunca abriu um gráfico: ${AULAS.length} aulas curtas, ${MINUTOS_TOTAIS} minutos no total, com Rodrigo Cohen, trader profissional desde 2009 e analista CNPI.`;

export const metadata: Metadata = {
  title: "Curso de day trade gratuito para iniciantes",
  description: DESCRICAO,
  alternates: { canonical: CURSO_URL },
  robots: CURSO_NO_AR ? undefined : { index: false, follow: false },
};

// Posição em % sobre public/curso/tela-tnt.jpg
const NA_TELA = [
  {
    x: 45,
    y: 49.5,
    titulo: "A média",
    texto: "A linha dourada mostra pra que lado o mercado está andando.",
  },
  {
    x: 34.6,
    y: 29.8,
    titulo: "O alvo",
    texto: "O preço em que a plataforma sai com o ganho que você buscou.",
  },
  {
    x: 30.8,
    y: 38.8,
    titulo: "O stop",
    texto: "O preço em que ela sai com uma perda pequena, já combinada.",
  },
  {
    x: 78.6,
    y: 67,
    titulo: "A boleta",
    texto: "Onde você compra e vende. No curso, sempre em Simulação.",
  },
];

const PERGUNTAS = [
  {
    q: "O curso de day trade é gratuito mesmo?",
    a: `Sim. Você deixa seu nome e WhatsApp e as ${AULAS.length} aulas abrem na hora, sem cartão e sem prazo.`,
  },
  {
    q: "Nunca investi. Consigo acompanhar?",
    a: "Sim. O curso parte do zero e explica cada palavra nova na hora em que ela aparece.",
  },
  {
    q: "Preciso colocar dinheiro pra fazer o curso?",
    a: "Não. Você aprende e treina na simulação, com o preço do mercado e dinheiro de mentira.",
  },
  {
    q: "Preciso abrir conta em corretora?",
    a: "Pra assistir às aulas, não. Pra usar o TNT, a plataforma do módulo 3, sim: ele é exclusivo pra conta da XP Investimentos aberta pela Itera Investimentos pelo meu link. Eu sou sócio da Itera.",
  },
  {
    q: "Dá pra fazer pelo celular?",
    a: "As aulas, sim. Pra instalar a plataforma e treinar, você precisa de um computador com Windows 10 ou 11.",
  },
  {
    q: "Vou ganhar dinheiro com day trade?",
    a: "Eu não prometo ganho. Day trade tem risco e a maioria das pessoas perde dinheiro. O curso ensina a operar com plano e proteção, pra você decidir com clareza se isso é pra você.",
  },
  {
    q: "As aulas são feitas com inteligência artificial?",
    a: "A minha voz e a minha imagem nas aulas são geradas por inteligência artificial, com a minha autorização. Eu revisei as aulas antes de publicar.",
  },
];

const H2 =
  "font-serif font-semibold text-evergreen text-[clamp(28px,3.6vw,42px)] leading-[1.1] tracking-[-0.015em] text-balance";

export default function CursoPage() {
  if (!cursoVisivel) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            courseSchema({
              name: CURSO_NOME,
              description: DESCRICAO,
              url: CURSO_URL,
              modulos: MODULOS.map((m) => m.titulo),
              minutos: MINUTOS_TOTAIS,
            }),
            breadcrumbSchema([
              { name: "Início", href: "/" },
              { name: "Curso de day trade", href: CURSO_URL },
            ]),
          ]),
        }}
      />

      <section className="bg-evergreen text-bone">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-7 py-10 lg:py-16 grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_340px] lg:grid-rows-[auto_1fr]">
          <div>
            <p className="text-[16px] font-medium text-brass-soft">Curso gratuito com Rodrigo Cohen</p>
            <h1 className="font-serif font-semibold text-[clamp(34px,5.2vw,60px)] leading-[1.04] tracking-[-0.02em] mt-3 text-balance">
              Aprenda day trade do zero e faça o seu primeiro trade com plano
            </h1>
            <p className="mt-5 text-[clamp(17px,1.8vw,20px)] leading-[1.5] text-[#C5D1C9] max-w-[52ch]">
              São {AULAS.length} aulas curtas, {MINUTOS_TOTAIS} minutos no total. Você treina na
              simulação, com preço de mercado, sem arriscar um centavo.
            </p>
          </div>
          <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <Teaser />
          </div>
          <div
            id="comecar"
            className="scroll-mt-24 bg-paper text-ink rounded-2xl p-6 sm:p-8 w-full max-w-[540px] mx-auto lg:mx-0 self-start min-h-[430px]"
          >
            <Entrada />
          </div>
        </div>
      </section>

      <section className="max-w-[1180px] mx-auto px-5 sm:px-7 pt-20">
        <div className="max-w-[640px]">
          <h2 className={H2}>Hoje isso parece grego. Na aula 20, é a sua tela.</h2>
          <p className="mt-4 text-[17px] text-muted">
            Esta é uma compra de mini índice no TNT, a plataforma usada no curso. Quatro coisas
            contam a história inteira.
          </p>
        </div>
        <div className="relative mt-9 rounded-xl overflow-hidden border border-evergreen/30">
          <Image
            src="/curso/tela-tnt.jpg"
            alt="Tela do TNT com o gráfico do mini índice, a média de 20, o alvo, o stop e a boleta em Simulação"
            width={1920}
            height={940}
            sizes="(min-width: 1180px) 1124px, 100vw"
            className="w-full h-auto"
          />
          {NA_TELA.map((p, i) => (
            <span
              key={p.titulo}
              aria-hidden="true"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-9 sm:h-9 rounded-full bg-brass-soft text-evergreen border-2 border-evergreen font-bold text-[12px] sm:text-[16px] grid place-items-center"
            >
              {i + 1}
            </span>
          ))}
        </div>
        <ol className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {NA_TELA.map((p, i) => (
            <li key={p.titulo} className="border-t-2 border-evergreen pt-4">
              <p className="font-semibold text-[17px] text-evergreen">
                {i + 1}. {p.titulo}
              </p>
              <p className="text-[15.5px] text-muted mt-1">{p.texto}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[13.5px] text-muted">Imagem de exemplo, em conta de simulação.</p>
      </section>

      <section id="aulas" className="max-w-[1180px] mx-auto px-5 sm:px-7 pt-24 scroll-mt-10">
        <h2 className={H2}>As {AULAS.length} aulas, uma ideia por vez</h2>
        <div className="mt-8">
          {MODULOS.map((modulo, i) => (
            <div
              key={modulo.titulo}
              className="grid gap-x-12 gap-y-4 lg:grid-cols-[320px_1fr] border-t border-line py-9"
            >
              <div>
                <p className="text-[15px] font-medium text-[#8A6428]">Módulo {i + 1}</p>
                <h3 className="font-serif font-semibold text-evergreen text-[24px] leading-[1.18] mt-1 text-balance">
                  {modulo.titulo}
                </h3>
              </div>
              <ol>
                {modulo.aulas.map((aula) => (
                  <li key={aula.numero} className="border-b border-line/70 last:border-0">
                    <Link
                      href={urlAula(aula)}
                      className="group grid grid-cols-[30px_1fr_auto] gap-3 py-3.5"
                    >
                      <span className="font-serif text-[18px] leading-[1.45] text-[#8A6428] tabular-nums">
                        {aula.numero}
                      </span>
                      <span>
                        <span className="block font-semibold text-[17px] text-ink group-hover:text-evergreen group-hover:underline underline-offset-4 decoration-brass-soft">
                          {aula.titulo}
                        </span>
                        <span className="block text-[15px] text-muted">{aula.resumo}</span>
                      </span>
                      <span className="text-[15px] text-muted tabular-nums pt-0.5">
                        {tempo(aula.segundos)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper border-y border-line mt-16">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-7 py-16 grid gap-10 md:grid-cols-[1fr_340px] items-center">
          <div>
            <h2 className={H2}>Você termina com o plano escrito, na sua mesa</h2>
            <p className="mt-4 text-[17px] text-muted max-w-[54ch]">
              Na aula 18, você baixa esta folha e preenche com os seus números: quanto arriscar,
              onde entrar, onde sair e a hora de parar. Imprima uma por dia.
            </p>
            <a
              href="#comecar"
              className="mt-7 inline-block bg-evergreen text-bone font-semibold text-[16px] px-7 py-4 rounded-lg transition-colors hover:bg-evergreen-700"
            >
              Liberar as {AULAS.length} aulas
            </a>
          </div>
          <Image
            src="/curso/folha-do-plano.jpg"
            alt="Folha do plano de trade pra imprimir, com cinco linhas pra preencher"
            width={1270}
            height={1797}
            sizes="340px"
            className="w-full max-w-[340px] mx-auto h-auto border border-line rounded-sm"
          />
        </div>
      </section>

      <section className="max-w-[1180px] mx-auto px-5 sm:px-7 pt-20 grid gap-10 md:grid-cols-[360px_1fr] md:gap-16 items-center">
        <Image
          src="/img/rodrigo-cohen.jpg"
          alt="Rodrigo Cohen"
          width={720}
          height={900}
          sizes="(min-width: 768px) 360px, 100vw"
          className="w-full aspect-[4/5] object-cover object-top rounded-2xl"
        />
        <div>
          <h2 className={H2}>Quem está do outro lado da tela</h2>
          <p className="mt-5 text-[17px] text-[#2a2823] max-w-[58ch]">
            Eu sou Rodrigo Cohen. Estou no mercado desde 2000 e sou trader profissional desde 2009.
            Sou engenheiro, analista CNPI, embaixador da B3 e sócio da Itera Investimentos. Fundei a
            Trader Nation, que já passou de 61 mil alunos.
          </p>
          <p className="mt-4 text-[17px] text-[#2a2823] max-w-[58ch]">
            Neste curso eu coloquei o começo em ordem: como o ganho acontece, quanto arriscar e a
            hora de desligar a tela.
          </p>
          <Link
            href="/sobre"
            className="mt-6 inline-block font-semibold text-[16px] text-evergreen underline underline-offset-4 decoration-brass-soft hover:text-[#8A6428]"
          >
            Conheça a minha história
          </Link>
        </div>
      </section>

      <section className="max-w-[1180px] mx-auto px-5 sm:px-7 pt-24">
        <h2 className={H2}>Vale pra você?</h2>
        <div className="mt-7 grid gap-8 md:grid-cols-2 md:gap-14 text-[17px]">
          <div>
            <h3 className="font-semibold text-evergreen text-[18px]">Comece hoje se você</h3>
            <ul className="mt-3 space-y-2.5 list-disc pl-5 marker:text-brass text-[#2a2823]">
              <li>nunca operou e quer entender como funciona;</li>
              <li>tem uma ou duas horas por dia, mesmo à noite;</li>
              <li>topa treinar antes de colocar dinheiro.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-evergreen text-[18px]">Espere mais um pouco se você</h3>
            <ul className="mt-3 space-y-2.5 list-disc pl-5 marker:text-brass text-[#2a2823]">
              <li>precisa desse dinheiro pra pagar as contas do mês;</li>
              <li>procura ganho garantido;</li>
              <li>ainda não montou a sua reserva de emergência.</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="max-w-[820px] mx-auto px-5 sm:px-7 pt-14">
        <FAQ items={PERGUNTAS} />
      </div>

      <section className="bg-evergreen text-bone mt-12">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-7 py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <p className="font-serif font-semibold text-[clamp(28px,3.6vw,42px)] leading-[1.1] tracking-[-0.015em] max-w-[20ch] text-balance">
            Daqui a {MINUTOS_TOTAIS} minutos de aula, você lê um gráfico.
          </p>
          <a
            href="#comecar"
            className="shrink-0 self-start bg-brass-soft text-evergreen font-semibold text-[17px] px-8 py-4 rounded-lg transition-colors hover:bg-bone"
          >
            Começar de graça
          </a>
        </div>
      </section>

      <p className="text-[13.5px] text-muted max-w-[1180px] mx-auto px-5 sm:px-7 py-8">
        Conteúdo educativo, sem recomendação de compra ou venda. Day trade tem risco e você pode
        perder mais do que o valor separado pra operação. Resultado passado não garante resultado
        futuro.
      </p>
    </>
  );
}
