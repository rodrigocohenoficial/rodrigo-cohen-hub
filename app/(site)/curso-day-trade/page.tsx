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
import BotoesItera from "./BotoesItera";
import FormIntermediario from "./FormIntermediario";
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

// Intermediário 1: os vídeos existem, o acesso é liberado pela Elaine
const INTERMEDIARIO = [
  {
    titulo: "Leia o mercado como gente grande",
    aulas: ["Comece o dia na frente", "Os dias que valem o seu clique", "Dois gráficos a seu favor"],
  },
  {
    titulo: "Duas entradas pra chamar de suas",
    aulas: [
      "As duas linhas que eu não tiro da tela",
      "Compre no recuo: a entrada que eu uso de verdade",
      "VWAP: a linha que os grandes olham",
      "A sua segunda entrada: o retorno na VWAP",
    ],
  },
  {
    titulo: "Faça cada trade valer mais",
    aulas: ["A conta que vira o jogo", "Ganho no bolso e trade correndo", "O seu placar de trader"],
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
    q: "A plataforma do curso é o Profit?",
    a: "O curso usa o TNT, o Trader Nation Terminal. É a plataforma da Trader Nation, empresa que eu fundei, feita 100% com IA, com recursos novos chegando o tempo todo. A IA também está dentro dela: você pergunta pra Aura sobre o gráfico, o risco e o seu dia. O Profit é da Nelogica, outra empresa, e é bem conhecido no mercado.",
  },
  {
    q: "Já uso o Profit. O curso serve pra mim?",
    a: "Serve. Índice, dólar, stop, alvo, risco e plano funcionam igual em qualquer plataforma. Só os cliques das aulas são no TNT, e quem vem do Profit se acha rápido: clicar no gráfico pra comprar e arrastar o stop é bem parecido.",
  },
  {
    q: "Como eu libero o Intermediário?",
    a: "Abra a sua conta na Itera Investimentos pelo meu link, faça pelo menos 1 trade e preencha o pedido aqui na página. A Elaine, do meu time, confere e manda o seu acesso no WhatsApp. O Day Trade do Zero continua aberto pra todo mundo, com ou sem conta.",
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

// Imagem de uma aula de cada módulo (public/curso/modulo-Nb.jpg)
const CENAS = [
  "Tela do TNT com o preço do mini índice na hora",
  "Um candle verde com o preço de abertura e o de fechamento",
  "Gráfico do TNT com a média de 20",
  "A conta de quantos contratos usar",
  "Lista de conferência antes do primeiro trade",
];

const H2 =
  "font-serif font-semibold text-bone text-[clamp(32px,4.6vw,56px)] leading-[1.05] tracking-[-0.02em] text-balance";

export default function CursoPage() {
  if (!cursoVisivel) notFound();

  return (
    <div className="curso-escuro bg-[#0A1C15] text-bone">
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

      <section>
        <div className="max-w-[1180px] mx-auto px-5 sm:px-7 py-10 lg:py-16 grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_340px] lg:grid-rows-[auto_1fr]">
          <div>
            <p className="text-[16px] font-medium text-brass-soft">Curso gratuito com Rodrigo Cohen</p>
            <h1 className="font-serif font-semibold text-[clamp(38px,6vw,72px)] leading-[1.04] tracking-[-0.02em] mt-3 text-balance">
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

      <section className="bg-evergreen">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-7 py-20">
        <div className="max-w-[760px]">
          <h2 className={H2}>Hoje isso parece grego. Na aula 20, é a sua tela.</h2>
          <p className="mt-4 text-[17px] text-[#A9BBB0]">
            Esta é uma compra de mini índice no TNT, a plataforma da Trader Nation, feita 100% com
            IA. Quatro coisas contam a história inteira.
          </p>
        </div>
        <div className="relative mt-9 rounded-xl overflow-hidden border border-bone/15">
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
            <li key={p.titulo} className="border-t border-bone/25 pt-4">
              <p className="font-semibold text-[18px] text-bone">
                {i + 1}. {p.titulo}
              </p>
              <p className="text-[15.5px] text-[#A9BBB0] mt-1">{p.texto}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[13.5px] text-[#A9BBB0]">Imagem de exemplo, em conta de simulação.</p>
        <div className="mt-10 border-t border-bone/25 pt-8 max-w-[760px]">
          <h3 className="font-serif font-semibold text-bone text-[clamp(24px,2.6vw,32px)] leading-[1.12]">
            Quer essa tela pra treinar?
          </h3>
          <p className="mt-3 text-[17px] text-[#C5D1C9]">
            O TNT é liberado pra quem abre a conta pelo meu link na Itera Investimentos, a casa em
            que eu sou sócio. Se travar em algum passo, a Elaine, do meu time, abre com você.
          </p>
          <BotoesItera />
        </div>
        </div>
      </section>

      <section id="aulas" className="max-w-[1180px] mx-auto px-5 sm:px-7 pt-24 scroll-mt-10">
        <h2 className={H2}>As {AULAS.length} aulas, uma ideia por vez</h2>
        <div className="mt-8">
          {MODULOS.map((modulo, i) => (
            <div
              key={modulo.titulo}
              className="grid gap-x-14 gap-y-6 lg:grid-cols-2 items-center border-t border-bone/15 py-12"
            >
              <div className={i % 2 ? "lg:order-2" : ""}>
                <Image
                  src={`/curso/modulo-${i + 1}b.jpg`}
                  alt={CENAS[i]}
                  width={1200}
                  height={638}
                  sizes="(min-width: 1024px) 540px, 100vw"
                  className="w-full h-auto rounded-xl border border-bone/15"
                />
                <h3 className="font-serif font-semibold text-bone text-[clamp(24px,2.6vw,32px)] leading-[1.12] mt-5 text-balance">
                  <span className="text-brass-soft">Módulo {i + 1}.</span> {modulo.titulo}
                </h3>
              </div>
              <ol>
                {modulo.aulas.map((aula) => (
                  <li key={aula.numero} className="border-b border-bone/12 last:border-0">
                    <Link
                      href={urlAula(aula)}
                      className="group grid grid-cols-[30px_1fr_auto] gap-3 py-3.5"
                    >
                      <span className="font-serif text-[18px] leading-[1.45] text-brass-soft tabular-nums">
                        {aula.numero}
                      </span>
                      <span>
                        <span className="block font-semibold text-[17px] text-bone group-hover:underline underline-offset-4 decoration-brass-soft">
                          {aula.titulo}
                        </span>
                        <span className="block text-[15px] text-[#A9BBB0]">{aula.resumo}</span>
                      </span>
                      <span className="text-[15px] text-[#A9BBB0] tabular-nums pt-0.5">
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

      <section className="bg-evergreen mt-16">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-7 py-16 grid gap-10 md:grid-cols-[1fr_340px] items-center">
          <div>
            <h2 className={H2}>Você termina com o plano escrito, na sua mesa</h2>
            <p className="mt-4 text-[17px] text-[#A9BBB0] max-w-[54ch]">
              Na aula 18, você baixa esta folha e preenche com os seus números: quanto arriscar,
              onde entrar, onde sair e a hora de parar. Imprima uma por dia.
            </p>
            <a
              href="#comecar"
              className="mt-7 inline-block bg-brass-soft text-evergreen font-semibold text-[17px] px-8 py-4 rounded-lg transition-colors hover:bg-bone"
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
            className="w-full max-w-[340px] mx-auto h-auto border border-bone/15 rounded-sm"
          />
        </div>
      </section>

      <section id="intermediario" className="scroll-mt-10">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-7 py-20 grid gap-x-14 gap-y-12 lg:grid-cols-[1fr_minmax(0,460px)] items-start">
          <div>
            <h2 className={H2}>Depois do básico, a força do recuo</h2>
            <p className="mt-4 text-[17px] text-[#A9BBB0] max-w-[56ch]">
              O Intermediário 1 tem 10 aulas com duas entradas que eu uso: a compra no recuo e o
              retorno na VWAP. Ele abre pra quem já deu o primeiro passo:
            </p>
            <ol className="mt-7 space-y-5 max-w-[56ch]">
              {[
                ["Abra a sua conta na Itera", "Pelo meu link, ou com a Elaine ao seu lado."],
                ["Faça pelo menos 1 trade", "Do jeito que você aprendeu: com stop, alvo e a mão certa."],
                ["Peça o seu acesso", "A Elaine confere e manda as aulas no seu WhatsApp."],
              ].map(([titulo, texto], i) => (
                <li key={titulo} className="grid grid-cols-[30px_1fr] gap-3">
                  <span className="font-serif text-[22px] leading-[1.25] text-brass-soft">{i + 1}</span>
                  <span>
                    <span className="block font-semibold text-[18px] text-bone">{titulo}</span>
                    <span className="block text-[16px] text-[#A9BBB0]">{texto}</span>
                  </span>
                </li>
              ))}
            </ol>
            <BotoesItera />
            <details className="mt-9 border-t border-bone/15 pt-5 group">
              <summary className="cursor-pointer font-semibold text-[17px] text-bone hover:text-brass-soft">
                Ver as 10 aulas do Intermediário 1
              </summary>
              {INTERMEDIARIO.map((m, i) => (
                <div key={m.titulo} className="mt-5">
                  <h3 className="font-semibold text-[16px] text-brass-soft">{m.titulo}</h3>
                  <ol
                    start={1 + INTERMEDIARIO.slice(0, i).reduce((n, x) => n + x.aulas.length, 0)}
                    className="mt-1.5 list-decimal pl-6 space-y-1 text-[16px] text-[#D5DED7] marker:text-[#A9BBB0]"
                  >
                    {m.aulas.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </details>
          </div>
          <div className="bg-paper text-ink rounded-2xl p-6 sm:p-8">
            <FormIntermediario />
          </div>
        </div>
      </section>

      <section className="bg-[#2F2E2D]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-7 grid md:grid-cols-2 md:gap-14 items-center">
          <Image
            src="/img/rodrigo-cohen.jpg"
            alt="Rodrigo Cohen"
            width={2362}
            height={3543}
            sizes="(min-width: 768px) 560px, 100vw"
            className="w-full aspect-[1/1] md:aspect-[4/5] object-cover object-[50%_25%] [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]"
          />
        <div>
          <h2 className={`${H2} max-md:mt-8`}>Quem está do outro lado da tela</h2>
          <p className="mt-5 text-[17px] text-[#D5DED7] max-w-[58ch]">
            Eu sou Rodrigo Cohen. Estou no mercado desde 2000 e sou trader profissional desde 2009.
            Sou engenheiro, analista CNPI, embaixador da B3 e sócio da Itera Investimentos. Fundei a
            Trader Nation, que já passou de 61 mil alunos.
          </p>
          <p className="mt-4 text-[17px] text-[#D5DED7] max-w-[58ch]">
            Neste curso eu coloquei o começo em ordem: como o ganho acontece, quanto arriscar e a
            hora de desligar a tela.
          </p>
          <Link
            href="/sobre"
            className="mt-6 max-md:mb-10 inline-block font-semibold text-[16px] text-bone underline underline-offset-4 decoration-brass-soft hover:text-brass-soft"
          >
            Conheça a minha história
          </Link>
        </div>
        </div>
      </section>

      <section className="max-w-[1180px] mx-auto px-5 sm:px-7 pt-24">
        <h2 className={H2}>Vale pra você?</h2>
        <div className="mt-7 grid gap-8 md:grid-cols-2 md:gap-14 text-[17px]">
          <div>
            <h3 className="font-semibold text-bone text-[19px]">Comece hoje se você</h3>
            <ul className="mt-3 space-y-2.5 list-disc pl-5 marker:text-brass text-[#D5DED7]">
              <li>nunca operou e quer entender como funciona;</li>
              <li>tem uma ou duas horas por dia, mesmo à noite;</li>
              <li>topa treinar antes de colocar dinheiro.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-bone text-[19px]">Espere mais um pouco se você</h3>
            <ul className="mt-3 space-y-2.5 list-disc pl-5 marker:text-brass text-[#D5DED7]">
              <li>precisa desse dinheiro pra pagar as contas do mês;</li>
              <li>procura ganho garantido;</li>
              <li>ainda não montou a sua reserva de emergência.</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="max-w-[820px] mx-auto px-5 sm:px-7 pt-14 [&_h2]:!text-bone [&_h2]:!text-[32px] [&_h4]:!text-bone [&_p]:!text-[#A9BBB0] [&_.border]:!bg-evergreen [&_.border]:!border-bone/15">
        <FAQ items={PERGUNTAS} />
      </div>

      <section className="bg-brass-soft text-evergreen mt-12">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-7 py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <p className="font-serif font-semibold text-[clamp(28px,3.6vw,42px)] leading-[1.1] tracking-[-0.015em] max-w-[20ch] text-balance">
            Daqui a {MINUTOS_TOTAIS} minutos de aula, você lê um gráfico.
          </p>
          <a
            href="#comecar"
            className="shrink-0 self-start bg-evergreen text-bone font-semibold text-[17px] px-8 py-4 rounded-lg transition-colors hover:bg-evergreen-700"
          >
            Começar de graça
          </a>
        </div>
      </section>

      <p className="text-[13.5px] text-[#A9BBB0] max-w-[1180px] mx-auto px-5 sm:px-7 py-8">
        Conteúdo educativo, sem recomendação de compra ou venda. Day trade tem risco e você pode
        perder mais do que o valor separado pra operação. Resultado passado não garante resultado
        futuro.
      </p>
    </div>
  );
}
