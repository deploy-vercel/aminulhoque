import type { Metadata } from "next";
import { SurveyForm } from "@/components/forms/SurveyForm";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "জনমত জরিপ",
  description: "মাধবদী পৌরসভার অগ্রাধিকার নির্ধারণে আপনার মতামত জানান।",
  alternates: { canonical: "/survey" },
};

export default function SurveyPage() {
  return (
    <>
      <PageHero title="জনমত জরিপ" description="আপনার মতামতের ভিত্তিতে আমরা উন্নয়নের অগ্রাধিকার ঠিক করব।" />
      <section className="bg-brand-50 py-14 sm:py-20">
        <Container className="max-w-3xl">
          <SurveyForm />
        </Container>
      </section>
    </>
  );
}
