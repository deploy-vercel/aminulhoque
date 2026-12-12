import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactInfoList } from "@/components/sections/HomeEngage";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "যোগাযোগ করুন",
  description: "মুহা. আমিনুল হক (আমিন)-এর সঙ্গে যোগাযোগ করুন। আপনার প্রশ্ন, পরামর্শ বা মতামত জানান।",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="যোগাযোগ করুন" description="আপনার যেকোনো প্রশ্ন, পরামর্শ বা মতামত জানাতে নিচের ফর্মটি পূরণ করুন।" crumb="যোগাযোগ" />
      <section className="bg-brand-50 py-14 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-2">
          <ContactInfoList />
          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
