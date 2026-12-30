"use client";

import { useEffect } from "react";
import Image from "next/image";
import type { Aula } from "@/lib/curso";
import FormCurso from "./FormCurso";
import VideoAula from "./VideoAula";
import { enviarPendente, useLiberado } from "./acesso";

// O vídeo da aula 1 termina convidando pro cadastro, que aqui já foi feito.
// Paramos logo antes desse trecho.
const FIM: Record<number, number> = { 1: 224 };

export default function Player({ aula }: { aula: Aula }) {
  const liberado = useLiberado();
  const capa = `/curso/aula-${aula.numero}.jpg`;

  useEffect(() => {
    void enviarPendente();
  }, []);

  if (!liberado) {
    return (
      <div className="relative rounded-2xl overflow-hidden bg-evergreen p-5 sm:p-10">
        <div className="absolute inset-0 opacity-25" aria-hidden="true">
          <Image
            src={capa}
            alt=""
            fill
            sizes="(min-width: 1024px) 820px, 100vw"
            preload
            className="object-cover"
          />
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

  return (
    <VideoAula
      aula={aula}
      video={aula.video}
      capa={capa}
      parametros={FIM[aula.numero] ? `&end=${FIM[aula.numero]}` : ""}
    />
  );
}
