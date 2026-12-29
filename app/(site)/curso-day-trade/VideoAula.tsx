"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { tempo } from "@/lib/curso";

// Capa com botão. O YouTube só carrega depois do clique.
export default function VideoAula({
  aula,
  video,
  capa,
  parametros = "",
}: {
  aula: { numero: number; titulo: string; segundos: number };
  video: string;
  capa: string;
  parametros?: string;
}) {
  const [tocando, setTocando] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-evergreen">
        {tocando ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1&rel=0&playsinline=1${parametros}`}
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
            <Image
              src={capa}
              alt=""
              fill
              sizes="(min-width: 1024px) 820px, 100vw"
              preload
              className="object-cover"
            />
            <span className="absolute right-4 bottom-7 sm:right-7 sm:bottom-10 rounded-full bg-paper text-evergreen font-semibold text-[15px] sm:text-[17px] pl-4 pr-5 py-2.5 sm:pl-5 sm:pr-6 sm:py-3.5 inline-flex gap-2 items-center transition-colors group-hover:bg-brass-soft">
              <Play size={20} fill="currentColor" aria-hidden="true" />
              Assistir, {tempo(aula.segundos)}
            </span>
          </button>
        )}
      </div>
    </figure>
  );
}
