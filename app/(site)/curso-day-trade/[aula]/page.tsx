import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AuthorBox from "@/components/AuthorBox";
import FAQ from "@/components/FAQ";
import RespostaRapida from "@/components/RespostaRapida";
import { AULAS, CURSO_NO_AR, CURSO_URL, MODULOS, cursoVisivel, getAula } from "@/lib/curso";
import { breadcrumbSchema } from "@/lib/schema";
import Player from "../Player";
import ProximoPasso from "../ProximoPasso";
import { BotaoConcluir, ListaDeAulas } from "../Trilha";
import { CONTEUDO } from "./conteudo";

interface PageProps {
  params: Promise<{ aula: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return AULAS.map((a) => ({ aula: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { aula: slug } = await params;
  const aula = getAula(slug);
  if (!aula) return {};
  return {
    title: aula.titulo,
    description: aula.resumo,
    alternates: { canonical: `${CURSO_URL}/${slug}` },
    robots: CURSO_NO_AR ? undefined : { index: false, follow: false },
  };
}

// O vídeo pede cadastro. O texto fica aberto pra busca e pras IAs lerem.
export default async function AulaPage({ params }: PageProps) {
  const { aula: slug } = await params;
  const aula = getAula(slug);
  const conteudo = CONTEUDO[slug];
  if (!cursoVisivel || !aula || !conteudo) notFound();

  const modulo = MODULOS.findIndex((m) => m.aulas.includes(aula)) + 1;

  return (
    <div className="scroll-mt-24 max-w-[1240px] mx-auto px-5 sm:px-7 pt-6 pb-16 grid gap-10 lg:grid-cols-[1fr_340px] items-start">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Início", href: "/" },
              { name: "Curso de day trade", href: CURSO_URL },
              { name: `Aula ${aula.numero}`, href: `${CURSO_URL}/${slug}` },
            ])
          ),
        }}
      />
      <article className="min-w-0">
        <Link
          href={CURSO_URL}
          className="inline-block mb-4 text-[14.5px] font-medium text-muted hover:text-evergreen"
        >
          &larr; Curso de day trade
        </Link>
        <Player key={aula.numero} aula={aula} />

        <div className="mt-6 flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-[620px]">
            <p className="text-[15px] font-medium text-[#8A6428]">
              Aula {aula.numero} de {AULAS.length}, módulo {modulo}
            </p>
            <h1 className="font-serif font-semibold text-evergreen text-[clamp(28px,3.8vw,42px)] leading-[1.1] tracking-[-0.015em] mt-1.5 text-balance">
              {aula.titulo}
            </h1>
          </div>
          <BotaoConcluir aula={aula} />
        </div>
        <ProximoPasso aula={aula.numero} />

        <div className="max-w-[720px]">
          <RespostaRapida texto={conteudo.respostaRapida} />
          <div className="art-body">{conteudo.corpo}</div>
          <FAQ items={conteudo.faq} />
          <p className="text-[13.5px] text-muted my-8">
            Conteúdo educativo, sem recomendação de compra ou venda. Day trade tem risco. Resultado
            passado não garante resultado futuro.
          </p>
          <AuthorBox />
        </div>
      </article>
      <aside className="lg:sticky lg:top-[88px]">
        <ListaDeAulas atual={aula.numero} />
      </aside>
    </div>
  );
}
