import type { Metadata } from "next";
import Pagina15Dias from "./Pagina15Dias";

export const metadata: Metadata = {
  title: "15 dias de robô e Sala ao Vivo",
  description:
    "Pra quem ficou de fora da Black: abra sua conta na ITERA e libere 15 dias do robô CohenScalper, da Sala ao Vivo e dos cursos para iniciantes.",
  robots: { index: false, follow: false },
};

export default function QuinzeDiasPage() {
  return (
    <Pagina15Dias
      selo="Pra quem ficou de fora da Black"
      titulo="Ficou de fora da Black? Comece pelos 15 dias."
      intro={
        <>
          <p className="text-[17px] text-ink/80 mb-3">
            Muita gente que estava na Lista VIP não conseguiu entrar na turma.
            Na enquete dos grupos, mais da metade respondeu: &ldquo;não sei se
            tenho dinheiro pra começar&rdquo;.
          </p>
          <p className="text-[17px] text-ink/80 mb-3">
            Então abri um caminho sem comprar curso.
          </p>
        </>
      }
      campanhaPadrao="15dias"
      mensagemWhatsapp="Oi, Elaine! Sou {nome}. Vim pela página dos 15 dias do Rodrigo Cohen e quero liberar o robô e a Sala ao Vivo."
    />
  );
}
