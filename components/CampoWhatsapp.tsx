"use client";

import { useRef } from "react";
import { mascararWhatsapp } from "@/lib/telefone";

export default function CampoWhatsapp({
  id,
  valor,
  aoMudar,
}: {
  id: string;
  valor: string;
  aoMudar: (valor: string) => void;
}) {
  const campo = useRef<HTMLInputElement>(null);
  const deFora = valor.startsWith("+");
  return (
    <div>
      <label htmlFor={id} className="block text-[14px] font-medium text-ink mb-1.5">
        WhatsApp
      </label>
      <input
        ref={campo}
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete={deFora ? "tel" : "tel-national"}
        value={valor}
        onChange={(e) => aoMudar(mascararWhatsapp(e.target.value))}
        placeholder="(21) 99999-9999"
        aria-describedby={deFora ? `${id}-ajuda` : undefined}
        className="w-full py-3.5 px-4 rounded-lg border border-line bg-white text-[16px] text-ink placeholder:text-[#9C978A] focus:border-evergreen focus:outline-none"
      />
      {deFora && (
        <p id={`${id}-ajuda`} className="text-[13.5px] text-muted mt-1.5">
          Código do país e número. Exemplo: +351 912 345 678
        </p>
      )}
      <button
        type="button"
        onClick={() => {
          aoMudar(deFora ? "" : "+");
          campo.current?.focus();
        }}
        className="mt-1.5 text-[13.5px] text-muted underline underline-offset-4 decoration-line hover:text-evergreen"
      >
        {deFora ? "Meu número é do Brasil" : "Meu número é de outro país"}
      </button>
    </div>
  );
}
