import type { Metadata } from "next";
import { ProfileSection } from "@/components/sections/ProfileSection";
import { CandidateBanner } from "@/components/sections/CandidateBanner";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "পরিচিতি",
  description: `${site.name}-এর শিক্ষাগত যোগ্যতা, সামাজিক ও রাজনৈতিক পরিচয় এবং মাধবদী পৌরসভার মেয়র প্রার্থী হিসেবে তাঁর অঙ্গীকার।`,
  alternates: { canonical: "/about" },
};

const values = [
  { title: "সততা", text: "জনগণের আমানত রক্ষায় স্বচ্ছতা ও দায়বদ্ধতা আমার প্রথম অঙ্গীকার।" },
  { title: "সেবা", text: "ছাত্রজীবন থেকে সমাজসেবায় সক্রিয় থেকে মানুষের পাশে থাকাই আমার পরিচয়।" },
  { title: "উন্নয়ন", text: "পরিকল্পিত ও টেকসই উন্নয়নের মাধ্যমে মাধবদীকে একটি আদর্শ পৌরসভা গড়ে তোলা।" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="পরিচিতি" description={`${site.candidacy} — ${site.name}`} />
      <ProfileSection withLink={false} />
      <section className="bg-brand-50 py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="আদর্শ ও মূল্যবোধ" title="যে বিশ্বাস নিয়ে পথচলা" />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold text-brand-800">{v.title}</h3>
                <p className="mt-2 text-muted">{v.text}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-12 max-w-3xl space-y-4 text-lg text-ink">
            <p>
              ছাত্রজীবনে নরসিংদী সরকারি কলেজ ছাত্র সংসদের ক্রীড়া বিষয়ক সম্পাদক হিসেবে দায়িত্ব পালন এবং পরবর্তীতে নরসিংদী ছাত্র কল্যাণ ফাউন্ডেশনের চেয়ারম্যান হিসেবে শিক্ষার্থীদের কল্যাণে কাজ করার অভিজ্ঞতা তাঁর নেতৃত্বের ভিত্তি গড়ে দিয়েছে।
            </p>
            <p>
              বর্তমানে মাধবদী উন্নয়ন ফোরামের সভাপতি হিসেবে তিনি স্থানীয় সমস্যা চিহ্নিত করে সমাধানের উদ্যোগ নিচ্ছেন। একই সঙ্গে বাংলাদেশ জামায়াতে ইসলামীর মাধবদী শহর শাখার আমীর হিসেবে সংগঠনের মাধ্যমে মানুষের সেবায় নিয়োজিত আছেন।
            </p>
          </div>
        </Container>
      </section>
      <CandidateBanner />
    </>
  );
}
