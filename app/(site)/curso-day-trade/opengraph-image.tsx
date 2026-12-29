import { imagemOG } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return imagemOG({
    eyebrow: "Curso gratuito de day trade",
    title: "Day Trade do Zero: do primeiro gráfico ao primeiro trade",
  });
}
