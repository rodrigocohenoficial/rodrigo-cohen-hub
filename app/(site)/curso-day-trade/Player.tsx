"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { tempo, type Aula } from "@/lib/curso";
import FormCurso from "./FormCurso";
import { useLiberado } from "./acesso";

// O vídeo da aula 1 termina convidando pro cadastro, que aqui já foi feito.
// Paramos logo antes desse trecho.
const FIM: Record<number, number> = { 1: 219 };

export default function Player({ aula }: { aula: Aula }) {
  const liberado = useLiberado();
  const [tocando, setTocando] = useState(false);
  const capa = (
    <Image
      src={`/curso/aula-${aula.numero}.jpg`}
      alt=""
      fill
      sizes="(min-width: 1024px) 820px, 100vw"
      preload
      className="object-cover"
    />
  );

  if (!liberado) {
    return (
      <div className="relative rounded-2xl overflow-hidden bg-evergreen p-5 sm:p-10">
        <div className="absolute inset-0 opacity-25" aria-hidden="true">
          {capa}
        </div>
        <div className="relative max-w-[440px] mx-auto bg-paper rounded-2xl p-6 sm:p-8">
          <FormCurso
            titulo="Libere esta aula de graça"
            texto="Deixe seu nome e WhatsApp. O vídeo abre aqui mesmo, na hora."
            inicio={aula.numero}
            nivel={`entrou pela aula ${aula.numero}`}
          />
        </div>
      </div>
    );
  }

  const fim = FIM[aula.numero] ? `&end=${FIM[aula.numero]}` : "";
  return (
    <figure>
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-evergreen">
        {tocando ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${aula.video}?autoplay=1&rel=0&playsinline=1${fim}`}
            title={aula.titulo}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setTocando(true)}
            aria-label={`Assistir à aula ${aula.numero}: ${aula.titulo}`}
            className="group absolute inset-0"
          >
            {capa}
            <span className="absolute right-4 bottom-7 sm:right-7 sm:bottom-10 rounded-full bg-paper text-evergreen font-semibold text-[15px] sm:text-[17px] pl-4 pr-5 py-2.5 sm:pl-5 sm:pr-6 sm:py-3.5 inline-flex gap-2 items-center transition-colors group-hover:bg-brass-soft">
              <Play size={20} fill="currentColor" aria-hidden="true" />
              Assistir, {tempo(aula.segundos)}
            </span>
          </button>
        )}
      </div>
      <figcaption className="text-[13px] text-muted mt-2">
        Voz e imagem geradas por inteligência artificial, com autorização de Rodrigo Cohen.
      </figcaption>
    </figure>
  );
}
