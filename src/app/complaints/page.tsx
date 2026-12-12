import type { Metadata } from "next";
import { ComplaintForm } from "@/components/forms/ComplaintForm";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "অভিযোগ জানান",
  description: "মাধবদী পৌর এলাকার যেকোনো নাগরিক সমস্যা বা অভিযোগ সরাসরি জানান।",
  alternates: { canonical: "/complaints" },
};

export default function ComplaintsPage() {
  return (
    <>
      <PageHero title="অভিযোগ জানান" description="আপনার এলাকার সমস্যা আমাদের জানান। প্রতিটি অভিযোগ গুরুত্বের সঙ্গে দেখা হবে।" />
      <section className="bg-brand-50 py-14 sm:py-20">
        <Container className="max-w-3xl">
          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <ComplaintForm />
          </div>
        </Container>
      </section>
    </>
  );
}
