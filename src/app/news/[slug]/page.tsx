import type { Metadata } from "next";
import { getNewsBySlug, news } from "@/data/news";
import { NewsArticle } from "./NewsArticle";

type Props = { params: Promise<{ slug: string }> };

// All slugs are known at build time. Opting out of instant-navigation validation keeps
// unknown slugs returning a real HTTP 404 (a Suspense boundary would turn them into a soft 404).
export const instant = false;

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.excerpt,
    alternates: { canonical: `/news/${item.slug}` },
    openGraph: { type: "article", title: item.title, description: item.excerpt, publishedTime: item.date },
  };
}

export default function NewsDetailPage({ params }: Props) {
  return <NewsArticle params={params} />;
}
