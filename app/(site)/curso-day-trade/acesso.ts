"use client";

import { useSyncExternalStore } from "react";

// Acesso leve: o cadastro libera as aulas neste navegador.
// Serve pra captar o contato, não pra proteger conteúdo pago.
const CHAVE = "curso-day-trade";
const EVENTO = "curso-day-trade-liberado";

let liberadoNestaVisita = false;

function ler() {
  if (liberadoNestaVisita) return true;
  try {
    return localStorage.getItem(CHAVE) === "1";
  } catch {
    return false;
  }
}

function assinar(avisar: () => void) {
  window.addEventListener(EVENTO, avisar);
  return () => window.removeEventListener(EVENTO, avisar);
}

export function useLiberado() {
  return useSyncExternalStore(assinar, ler, () => false);
}

export function liberar() {
  liberadoNestaVisita = true;
  try {
    localStorage.setItem(CHAVE, "1");
  } catch {
    // Navegador sem armazenamento: vale só pra esta visita
  }
  window.dispatchEvent(new Event(EVENTO));
}
