import type { Metadata } from "next";
import Pagina15Dias from "../15dias/Pagina15Dias";

// Funil B do ITERA no Instagram: o lead comenta ITERA, toca no botão do
// direct e cai aqui. O link do ManyChat leva utm_content=funil_b.
export const metadata: Metadata = {
  title: "15 dias do robô CohenScalper",
  description:
    "Abra sua conta na ITERA e libere 15 dias do robô CohenScalper, da Sala ao Vivo e dos cursos para iniciantes.",
  robots: { index: false, follow: false },
};

export default function RoboPage() {
  return (
    <Pagina15Dias
      selo="Acesso de 15 dias"
      titulo="Libere 15 dias do meu robô."
      intro={
        <p className="text-[17px] text-ink/80 mb-3">
          O CohenScalper é o robô que eu uso no mini índice. Ele já vem
          configurado: você instala no MetaTrader, que é gratuito, e dá play.
          Pode pausar quando quiser.
        </p>
      }
      campanhaPadrao="itera_dm"
      mensagemWhatsapp="Oi, Elaine! Sou {nome}. Vim pelo Instagram do Rodrigo Cohen e quero liberar os 15 dias do robô."
    />
  );
}
