import { LINK_ELAINE, linkItera } from "@/lib/curso";

const BOTAO =
  "font-semibold text-[16px] px-6 py-3.5 rounded-lg transition-colors inline-flex items-center justify-center text-center !no-underline";

// Abrir a conta sozinho ou com a ajuda da Elaine. Sem aula, é a página do curso.
export default function BotoesItera({ aula }: { aula?: number }) {
  return (
    <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap gap-3">
      <a
        href={linkItera(aula)}
        target="_blank"
        rel="noopener"
        className={`${BOTAO} bg-brass-soft !text-evergreen hover:bg-bone`}
      >
        Abrir minha conta na Itera
      </a>
      <a
        href={LINK_ELAINE}
        target="_blank"
        rel="noopener noreferrer"
        className={`${BOTAO} bg-[#187540] !text-white hover:bg-[#115a30]`}
      >
        Abrir com a ajuda da Elaine
      </a>
    </div>
  );
}
