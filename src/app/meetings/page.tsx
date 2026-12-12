import type { Metadata } from "next";
import { MeetingForm } from "@/components/forms/MeetingForm";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "উঠান বৈঠকের আবেদন",
  description: "আপনার মহল্লায় উঠান বৈঠকের আয়োজন করতে আবেদন করুন।",
  alternates: { canonical: "/meetings" },
};

export default function MeetingsPage() {
  return (
    <>
      <PageHero title="উঠান বৈঠকের আবেদন" description="আপনার এলাকায় উঠান বৈঠকের মাধ্যমে সরাসরি মতবিনিময়ের সুযোগ নিন।" crumb="উঠান বৈঠক" />
      <section className="bg-brand-50 py-14 sm:py-20">
        <Container className="max-w-3xl">
          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <MeetingForm />
          </div>
        </Container>
      </section>
    </>
  );
}
