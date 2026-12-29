import type { ReactNode } from "react";

// Texto de cada aula. A chave é o slug em lib/curso.ts.
export type Textos = Record<
  string,
  { respostaRapida: string; faq: { q: string; a: string }[]; corpo: ReactNode }
>;
