// WhatsApp do cadastro: número do Brasil com máscara ou, começando com +, de qualquer país

export function mascararWhatsapp(valor: string) {
  if (valor.trim().startsWith("+")) return `+${valor.replace(/\D/g, "").slice(0, 15)}`;
  const d = valor.replace(/\D/g, "").slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10)
    return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

// Brasil: só DDD + número, 10 ou 11 dígitos. Outros países: + e o número completo.
// Devolve vazio quando o número não serve.
export function normalizarWhatsapp(valor: unknown) {
  if (typeof valor !== "string") return "";
  let digitos = valor.replace(/\D/g, "");
  if (valor.trim().startsWith("+") && !digitos.startsWith("55"))
    return digitos.length >= 8 && digitos.length <= 15 ? `+${digitos}` : "";
  if (digitos.length >= 12 && digitos.startsWith("55")) digitos = digitos.slice(2);
  if (digitos.length >= 11 && digitos.startsWith("0")) digitos = digitos.replace(/^0+/, "");
  return digitos.length === 10 || digitos.length === 11 ? digitos : "";
}

export function erroWhatsapp(valor: string) {
  if (normalizarWhatsapp(valor)) return "";
  return valor.trim().startsWith("+")
    ? "Confira o código do país e o número."
    : "Confira seu WhatsApp com DDD.";
}
