import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import FAQ from "@/components/FAQ";
import RespostaRapida from "@/components/RespostaRapida";
import { AULAS, CURSO_NO_AR, CURSO_URL, MODULOS, cursoVisivel } from "@/lib/curso";
import { courseSchema } from "@/lib/schema";
import FormCurso from "./FormCurso";

const DESCRICAO =
  "Curso de day trade gratuito pra quem nunca abriu um gráfico. 20 aulas curtas com Rodrigo Cohen, trader profissional desde 2009 e analista CNPI.";

export const metadata: Metadata = {
  title: "Curso de day trade gratuito para iniciantes",
  description: DESCRICAO,
  alternates: { canonical: CURSO_URL },
  robots: CURSO_NO_AR ? undefined : { index: false, follow: false },
};

const PERGUNTAS = [
  {
    q: "O curso é gratuito mesmo?",
    a: "Sim. A primeira aula é aberta. Pra liberar as outras, você deixa seu nome e WhatsApp.",
  },
  {
    q: "Nunca investi. Consigo acompanhar?",
    a: "Sim. O curso parte do zero e explica cada palavra nova na hora em que ela aparece.",
  },
  {
    q: "Preciso colocar dinheiro pra fazer o curso?",
    a: "Não. Você aprende primeiro e treina na Simulação, com o preço do mercado e dinheiro de mentira.",
  },
  {
    q: "Preciso abrir conta em corretora?",
    a: "Pra assistir às aulas, não. Pra usar o TNT, a plataforma do módulo 3, sim: ele é exclusivo pra conta da XP Investimentos aberta pela Itera Investimentos pelo meu link. Eu sou sócio da Itera.",
  },
  {
    q: "Vou ganhar dinheiro com day trade?",
    a: "Eu não prometo ganho. Day trade tem risco e a maioria das pessoas perde dinheiro. O curso ensina a operar com plano e proteção, pra você decidir com clareza se isso é pra você.",
  },
  {
    q: "As aulas são feitas com inteligência artificial?",
    a: "A minha voz e a minha imagem nas aulas são geradas por inteligência artificial, com a minha autorização. O conteúdo passa pela minha revisão.",
  },
];

export default function CursoPage() {
  if (!cursoVisivel) notFound();

  const [primeira, segunda] = AULAS;

  return (
    <div className="max-w-[1180px] mx-auto px-7 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            courseSchema({
              name: "Do Zero ao Primeiro Trade",
              description: DESCRICAO,
              url: CURSO_URL,
              modulos: MODULOS.map((m) => m.titulo),
            })
          ),
        }}
      />
      <Breadcrumb
        items={[
          { name: "Início", href: "/" },
          { name: "Curso de day trade", href: CURSO_URL },
        ]}
      />

      <section className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 lg:gap-14 items-center pb-12">
        <div>
          <span className="text-[12px] tracking-[0.16em] uppercase font-semibold text-brass">
            Curso de day trade gratuito
          </span>
          <h1 className="font-serif font-semibold text-evergreen text-[clamp(34px,5.4vw,58px)] leading-[1.05] tracking-[-0.015em] mt-3">
            Do Zero ao Primeiro Trade
          </h1>
          <p className="mt-5 text-[clamp(17px,1.9vw,20px)] text-muted max-w-[46ch]">
            Nunca abriu um gráfico? Comece aqui. São {AULAS.length} aulas curtas
            até você montar sua mesa, treinar e fazer seu primeiro trade com
            plano.
          </p>
          <div className="mt-7 flex gap-3.5 flex-wrap">
            <Link
              href={`${CURSO_URL}/${primeira.slug}`}
              className="bg-evergreen text-paper font-semibold text-[16px] px-[26px] py-3.5 rounded-lg transition-colors hover:bg-evergreen-700"
            >
              Começar pela aula 1 &rarr;
            </Link>
            <a
              href="#aulas"
              className="text-evergreen font-semibold text-[16px] px-[26px] py-3.5 rounded-lg border border-line transition-colors hover:border-brass hover:bg-paper"
            >
              Ver as aulas
            </a>
          </div>
        </div>
        <Image
          src="/img/rodrigo-hero.jpg"
          alt="Rodrigo Cohen"
          width={640}
          height={800}
          sizes="(min-width: 1024px) 320px, 100vw"
          priority
          className="w-full max-h-[420px] object-cover object-top rounded-2xl border border-brass/20 hidden lg:block"
        />
      </section>

      <div className="max-w-[720px]">
        <RespostaRapida texto="Day trade é comprar e vender no mesmo dia pra ganhar com a variação do preço. Pra começar, você aprende como o mercado anda, abre conta numa corretora, treina na simulação e só depois coloca dinheiro, com limite definido." />
      </div>

      <section id="aulas" className="pt-14 scroll-mt-20">
        <h2 className="font-serif font-semibold text-evergreen text-[clamp(26px,3vw,34px)] tracking-[-0.01em] mb-7">
          O que você vai aprender
        </h2>
        <div className="space-y-5">
          {MODULOS.map((modulo, i) => (
            <div key={modulo.titulo} className="bg-paper border border-line rounded-2xl p-6 sm:p-8">
              <span className="text-[12px] tracking-[0.16em] uppercase font-semibold text-brass">
                Módulo {i + 1}
              </span>
              <h3 className="font-serif font-semibold text-evergreen text-[23px] leading-tight mt-1.5 mb-4">
                {modulo.titulo}
              </h3>
              <ol className="divide-y divide-line">
                {modulo.aulas.map((aula) => (
                  <li key={aula.numero} className="grid grid-cols-[34px_1fr] gap-2 py-3.5">
                    <span className="font-serif text-[18px] text-brass">{aula.numero}</span>
                    <div>
                      {aula.slug ? (
                        <Link
                          href={`${CURSO_URL}/${aula.slug}`}
                          className="font-semibold text-[16.5px] text-evergreen underline decoration-brass-soft underline-offset-4 hover:text-brass"
                        >
                          {aula.titulo}
                        </Link>
                      ) : (
                        <span className="font-semibold text-[16.5px] text-ink">{aula.titulo}</span>
                      )}
                      {aula.aberta && (
                        <span className="ml-2.5 text-[12px] font-semibold text-evergreen bg-bone-2 border border-line rounded-full px-2.5 py-0.5 whitespace-nowrap">
                          Aberta
                        </span>
                      )}
                      <p className="text-[15px] text-muted mt-0.5">{aula.resumo}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-14 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        <div className="bg-paper border border-line rounded-[20px] p-7 sm:p-8 lg:sticky lg:top-24">
          <FormCurso
            titulo="Libere todas as aulas"
            texto="Deixe seu nome e WhatsApp. É grátis e você começa agora."
            hrefDepois={`${CURSO_URL}/${segunda.slug}`}
          />
        </div>
        <div className="[&>section]:my-0">
          <FAQ items={PERGUNTAS} />
        </div>
      </section>

      <p className="text-[13.5px] text-muted max-w-[72ch] mt-12">
        Conteúdo educativo, sem recomendação de compra ou venda. Day trade tem
        risco e você pode perder mais do que o valor separado para a operação.
        Resultado passado não garante resultado futuro.
      </p>
    </div>
  );
}
