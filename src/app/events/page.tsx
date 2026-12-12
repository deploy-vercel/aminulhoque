import type { Metadata } from "next";
import { EventCard } from "@/components/cards/Cards";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { events } from "@/data/events";

export const metadata: Metadata = {
  title: "ইভেন্ট ও কার্যক্রম",
  description: "মাধবদী পৌরসভা এলাকায় আসন্ন ও সম্পন্ন গণসংযোগ, উঠান বৈঠক ও মতবিনিময় সভাসমূহ।",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  const upcoming = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past");
  return (
    <>
      <PageHero title="ইভেন্ট ও কার্যক্রম" description="গণসংযোগ, উঠান বৈঠক ও মতবিনিময় সভার সময়সূচি।" crumb="ইভেন্ট" />
      <section className="bg-white py-14 sm:py-20">
        <Container>
          <SectionHeading eyebrow="সময়সূচি" title="আসন্ন কর্মসূচি" />
          <div className="grid gap-6 lg:grid-cols-2">{upcoming.map((e) => <EventCard key={e.title} item={e} />)}</div>
          <div className="mt-10 text-center"><ButtonLink href="/meetings" variant="outline">আপনার এলাকায় উঠান বৈঠকের আবেদন করুন</ButtonLink></div>
        </Container>
      </section>
      <section className="bg-brand-50 py-14 sm:py-20">
        <Container>
          <SectionHeading eyebrow="আর্কাইভ" title="সম্পন্ন কর্মসূচি" />
          <div className="grid gap-6 lg:grid-cols-2">{past.map((e) => <EventCard key={e.title} item={e} />)}</div>
        </Container>
      </section>
    </>
  );
}
