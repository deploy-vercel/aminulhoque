import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { roadmap, visionGoals } from "@/data/misc";

export const metadata: Metadata = {
  title: "লক্ষ্য ও উদ্দেশ্য",
  description: "মাধবদী পৌরসভার উন্নয়নে মুহা. আমিনুল হক (আমিন)-এর লক্ষ্য, উদ্দেশ্য ও পাঁচ বছরের রোডম্যাপ।",
  alternates: { canonical: "/vision" },
};

export default function VisionPage() {
  return (
    <>
      <PageHero title="লক্ষ্য ও উদ্দেশ্য" description="একটি পরিকল্পিত, পরিচ্ছন্ন ও সেবামুখী মাধবদী গড়ার অঙ্গীকার।" />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="আমাদের লক্ষ্য" title="মাধবদীর জন্য আমাদের স্বপ্ন" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visionGoals.map((g, i) => (
              <div key={g.title} className="rounded-2xl border border-brand-100 bg-brand-50/50 p-6 transition-shadow hover:shadow-lg">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-700 font-bold text-gold-300">{String(i + 1).replace(/\d/g, (c) => "০১২৩৪৫৬৭৮৯"[Number(c)])}</span>
                <h3 className="mt-4 text-xl font-bold text-brand-900">{g.title}</h3>
                <p className="mt-2 text-muted">{g.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-900 py-16 text-white sm:py-20">
        <Container>
          <SectionHeading light eyebrow="রোডম্যাপ" title="আমাদের কর্মপরিকল্পনা" />
          <ol className="relative mx-auto max-w-3xl space-y-8 border-l-2 border-gold-500/60 pl-8">
            {roadmap.map((r) => (
              <li key={r.phase} className="relative">
                <span className="absolute -left-[2.6rem] top-1 h-4 w-4 rounded-full border-4 border-brand-900 bg-gold-500" aria-hidden />
                <h3 className="text-xl font-bold text-gold-300">{r.phase}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-brand-100">
                  {r.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center"><ButtonLink href="/projects" variant="gold">প্রকল্পসমূহ দেখুন</ButtonLink></div>
        </Container>
      </section>
    </>
  );
}
