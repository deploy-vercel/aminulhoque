import type { Metadata } from "next";
import { NewsCard } from "@/components/cards/Cards";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { news } from "@/data/news";

export const metadata: Metadata = {
  title: "সংবাদ ও তথ্য",
  description: "মাধবদী পৌরসভা নির্বাচন ও মুহা. আমিনুল হক (আমিন)-এর সর্বশেষ কার্যক্রম, ঘোষণা ও সংবাদ।",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <>
      <PageHero title="সংবাদ ও তথ্য" description="সর্বশেষ কার্যক্রম ও ঘোষণাসমূহ" crumb="সংবাদ" />
      <section className="bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((n) => <NewsCard key={n.slug} item={n} />)}
          </div>
        </Container>
      </section>
    </>
  );
}
