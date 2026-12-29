"use client";

import { useRef, useState } from "react";
import { Volume2 } from "lucide-react";

// Começa mudo, com legenda na imagem. No toque, volta ao início com som.
export default function Teaser() {
  const video = useRef<HTMLVideoElement>(null);
  const [comSom, setComSom] = useState(false);

  function ouvir() {
    const v = video.current;
    if (!v) return;
    v.muted = false;
    v.loop = false;
    v.currentTime = 0;
    v.play();
    setComSom(true);
  }

  return (
    <div className="relative w-full max-w-[340px] mx-auto aspect-[9/16] rounded-2xl overflow-hidden bg-black">
      <video
        ref={video}
        src="/curso/teaser.mp4"
        poster="/curso/teaser.jpg"
        autoPlay
        muted
        loop
        playsInline
        controls={comSom}
        preload="metadata"
        aria-label="Rodrigo Cohen apresenta o curso em 38 segundos"
        className="w-full h-full object-cover"
      />
      {!comSom && (
        <button
          type="button"
          onClick={ouvir}
          className="absolute inset-0 flex items-end justify-center pb-5"
        >
          <span className="bg-paper text-evergreen font-semibold text-[15px] rounded-full px-5 py-2.5 inline-flex gap-2 items-center">
            <Volume2 size={18} aria-hidden="true" />
            Ouvir com som
          </span>
        </button>
      )}
    </div>
  );
}
