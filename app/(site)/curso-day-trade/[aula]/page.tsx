import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AuthorBox from "@/components/AuthorBox";
import Breadcrumb from "@/components/Breadcrumb";
import FAQ from "@/components/FAQ";
import RespostaRapida from "@/components/RespostaRapida";
import { AULAS, CURSO_NO_AR, CURSO_URL, cursoVisivel, getAula } from "@/lib/curso";
import FormCurso from "../FormCurso";
import Porteira from "../Porteira";
import { CONTEUDO } from "./conteudo";

interface PageProps {
  params: Promise<{ aula: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return AULAS.filter((a) => a.slug).map((a) => ({ aula: a.slug }));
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

export default async function AulaPage({ params }: PageProps) {
  const { aula: slug } = await params;
  const aula = getAula(slug);
  const conteudo = CONTEUDO[slug];
  if (!cursoVisivel || !aula || !conteudo) notFound();

  const proxima = AULAS.find((a) => a.numero === aula.numero + 1);
  const hrefProxima = proxima?.slug ? `${CURSO_URL}/${proxima.slug}` : CURSO_URL;

  const corpo = (
    <>
      {aula.video && (
        <figure className="my-8">
          <video
            src={aula.video}
            controls
            playsInline
            preload="metadata"
            className="w-full aspect-video rounded-xl bg-evergreen"
          />
          <figcaption className="text-[13px] text-muted mt-2">
            Voz e imagem geradas por inteligência artificial, com autorização e
            revisão de Rodrigo Cohen.
          </figcaption>
        </figure>
      )}
      <div className="art-body">{conteudo.corpo}</div>
      <FAQ items={conteudo.faq} />
    </>
  );

  return (
    <article className="max-w-[720px] mx-auto px-7 py-12">
      <Breadcrumb
        items={[
          { name: "Início", href: "/" },
          { name: "Curso de day trade", href: CURSO_URL },
          { name: `Aula ${aula.numero}`, href: `${CURSO_URL}/${slug}` },
        ]}
      />
      <span className="text-[12px] tracking-[0.16em] uppercase font-semibold text-brass">
        Aula {aula.numero} de {AULAS.length}
      </span>
      <h1 className="font-serif font-semibold text-evergreen text-[clamp(30px,4.4vw,46px)] leading-[1.08] tracking-[-0.015em] mt-2.5">
        {aula.titulo}
      </h1>
      <RespostaRapida texto={conteudo.respostaRapida} />

      {aula.aberta ? (
        <>
          {corpo}
          <div className="bg-paper border border-line rounded-[20px] p-7 sm:p-8 my-10">
            <FormCurso
              titulo="Continue pra aula 2"
              texto="Deixe seu nome e WhatsApp e libere o curso inteiro, de graça."
              hrefDepois={hrefProxima}
            />
          </div>
        </>
      ) : (
        <Porteira hrefDepois={hrefProxima}>{corpo}</Porteira>
      )}

      <p className="text-[13.5px] text-muted my-8">
        Conteúdo educativo, sem recomendação de compra ou venda. Day trade tem
        risco. Resultado passado não garante resultado futuro.
      </p>
      <AuthorBox />
      <Link
        href={CURSO_URL}
        className="inline-block mt-8 text-[14.5px] font-semibold text-brass hover:text-evergreen"
      >
        &larr; Ver todas as aulas
      </Link>
    </article>
  );
}
