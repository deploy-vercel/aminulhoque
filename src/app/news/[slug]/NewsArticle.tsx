import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsCard } from "@/components/cards/Cards";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { formatBnDate } from "@/data/misc";
import { getNewsBySlug, news } from "@/data/news";

export async function NewsArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) notFound();
  const related = news.filter((n) => n.slug !== item.slug).slice(0, 3);

  return (
    <>
      <PageHero title={item.title} crumb={item.category} />
      <article className="bg-white py-12 sm:py-16">
        <Container className="max-w-3xl">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-lg">
            <Image src={item.image} alt="" fill priority sizes="(min-width:768px) 768px, 100vw" className="object-cover" />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="rounded-full bg-brand-50 px-3 py-0.5 font-semibold text-brand-700">{item.category}</span>
            <time dateTime={item.date} className="text-muted">{formatBnDate(item.date)}</time>
          </div>
          <div className="mt-6 space-y-5 text-base text-ink sm:text-lg">
            {item.body.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <Link href="/news" className="mt-10 inline-block font-semibold text-brand-700 hover:text-brand-900">← সব সংবাদ</Link>
        </Container>
      </article>
      <section className="bg-brand-50 py-14">
        <Container>
          <h2 className="mb-8 text-2xl font-bold text-brand-900">আরও সংবাদ</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((n) => <NewsCard key={n.slug} item={n} />)}
          </div>
        </Container>
      </section>
    </>
  );
}
