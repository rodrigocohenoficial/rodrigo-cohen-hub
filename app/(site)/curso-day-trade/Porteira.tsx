"use client";

import FormCurso from "./FormCurso";
import { useLiberado } from "./acesso";

// Mostra a aula pra quem já se cadastrou e o cadastro pra quem ainda não
export default function Porteira({
  hrefDepois,
  children,
}: {
  hrefDepois: string;
  children: React.ReactNode;
}) {
  if (useLiberado()) return children;
  return (
    <div className="bg-paper border border-line rounded-[20px] p-7 sm:p-8 my-8">
      <FormCurso
        titulo="Libere esta aula de graça"
        texto="Deixe seu nome e WhatsApp. A aula abre aqui mesmo, na hora."
        hrefDepois={hrefDepois}
      />
    </div>
  );
}
