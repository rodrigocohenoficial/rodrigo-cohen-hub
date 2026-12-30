"use client";

import { useSyncExternalStore } from "react";
import { AULAS, urlAula } from "@/lib/curso";

// Acesso leve: o cadastro libera as aulas neste navegador.
// Serve pra captar o contato, não pra proteger conteúdo pago.
const LIBERADO = "curso-day-trade";
const FEITAS = "curso-day-trade-feitas";
const INICIO = "curso-day-trade-inicio";
const EVENTO = "curso-day-trade-mudou";
const PENDENTE = "curso-day-trade-cadastro";

// Navegador sem armazenamento: vale só pra esta visita
const memoria = new Map<string, string>();

function ler(chave: string) {
  if (memoria.has(chave)) return memoria.get(chave)!;
  try {
    return localStorage.getItem(chave) ?? "";
  } catch {
    return "";
  }
}

function gravar(chave: string, valor: string) {
  memoria.set(chave, valor);
  try {
    localStorage.setItem(chave, valor);
  } catch {
    // Fica só na memória
  }
  window.dispatchEvent(new Event(EVENTO));
}

function assinar(avisar: () => void) {
  window.addEventListener(EVENTO, avisar);
  return () => window.removeEventListener(EVENTO, avisar);
}

function useGuardado(chave: string) {
  return useSyncExternalStore(
    assinar,
    () => ler(chave),
    () => "",
  );
}

export function useLiberado() {
  return useGuardado(LIBERADO) === "1";
}

export function liberar(inicio = 1) {
  gravar(INICIO, String(inicio));
  gravar(LIBERADO, "1");
}

// O cadastro fica guardado neste navegador até a planilha confirmar.
// Se não confirmar, a próxima página do curso manda de novo.
let envio: Promise<void> | null = null;

export function enviarPendente() {
  const cadastro = ler(PENDENTE);
  if (!cadastro) return Promise.resolve();
  envio ??= fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: cadastro,
    // Termina o envio mesmo se a pessoa trocar de página
    keepalive: true,
  })
    .then((res) => {
      // 400 é dado recusado: mandar de novo daria no mesmo
      if ((res.ok || res.status === 400) && ler(PENDENTE) === cadastro) gravar(PENDENTE, "");
    })
    .catch(() => {})
    .finally(() => {
      envio = null;
    });
  return envio;
}

// Espera no máximo 6 segundos: a pessoa entra no curso de qualquer jeito
export function cadastrar(dados: object) {
  gravar(PENDENTE, JSON.stringify(dados));
  return Promise.race([enviarPendente(), new Promise((r) => setTimeout(r, 6000))]);
}

export function useFeitas() {
  return useGuardado(FEITAS).split(",").filter(Boolean).map(Number);
}

export function concluir(numero: number) {
  const feitas = new Set(ler(FEITAS).split(",").filter(Boolean));
  feitas.add(String(numero));
  gravar(FEITAS, [...feitas].join(","));
}

// Primeira aula ainda não concluída, a partir do ponto de partida da pessoa
export function useProximaAula() {
  const feitas = useFeitas();
  const inicio = Number(useGuardado(INICIO)) || 1;
  const falta = (a: { numero: number }) => !feitas.includes(a.numero);
  const aula =
    AULAS.find((a) => a.numero >= inicio && falta(a)) ?? AULAS.find(falta) ?? AULAS[0];
  return { aula, href: urlAula(aula), feitas: feitas.length };
}
