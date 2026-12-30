"use client";

import { useEffect } from "react";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";

// Do endereço só interessa de onde a pessoa veio (utm). O resto pode trazer
// o código de acesso do aluno e não sai daqui.
function semDados(evento: BeforeSendEvent) {
  const url = new URL(evento.url);
  for (const chave of [...url.searchParams.keys()]) {
    if (!chave.startsWith("utm_")) url.searchParams.delete(chave);
  }
  return { ...evento, url: url.toString() };
}

// Vai só o nome do botão. O texto da mensagem pode ter o nome da pessoa.
function nomeDoClique(href: string, linkElaine: string) {
  const url = new URL(href);
  if (url.hostname === "iterainvestimentos.com.br") return "Abrir conta na Itera";
  if (url.hostname !== "wa.me") return null;
  return url.pathname === new URL(linkElaine).pathname ? "Chamar a Elaine" : "Chamar no WhatsApp";
}

export default function Medidor({ linkElaine }: { linkElaine: string }) {
  useEffect(() => {
    function aoClicar(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.("a[href^='http']");
      const nome = link && nomeDoClique((link as HTMLAnchorElement).href, linkElaine);
      if (nome) track(nome);
    }
    document.addEventListener("click", aoClicar);
    return () => document.removeEventListener("click", aoClicar);
  }, [linkElaine]);

  return <Analytics beforeSend={semDados} />;
}
