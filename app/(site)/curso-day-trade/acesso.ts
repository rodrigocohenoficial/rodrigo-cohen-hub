"use client";

import { useSyncExternalStore } from "react";
import { AULAS, urlAula } from "@/lib/curso";

// Acesso leve: o cadastro libera as aulas neste navegador.
// Serve pra captar o contato, não pra proteger conteúdo pago.
const LIBERADO = "curso-day-trade";
const FEITAS = "curso-day-trade-feitas";
const INICIO = "curso-day-trade-inicio";
const EVENTO = "curso-day-trade-mudou";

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
