import { getArticleBySlug, getAllSlugs } from "@/lib/content";
import { imagemOG } from "@/lib/og";
import { getPilarBySlug } from "@/lib/pilares";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllSlugs();
}

export default async function OGImage({
  params,
}: {
  params: Promise<{ pilar: string; slug: string }>;
}) {
  const { pilar, slug } = await params;
  const article = getArticleBySlug(pilar, slug);
  const pilarData = getPilarBySlug(pilar);

  return imagemOG({
    eyebrow: pilarData?.nome ?? pilar,
    title: article?.frontmatter.title ?? slug,
    bg: pilarData?.ogBg,
    text: pilarData?.ogText,
  });
}
