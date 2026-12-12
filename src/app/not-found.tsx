import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "পেজ পাওয়া যায়নি", robots: { index: false } };

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="font-display text-7xl font-extrabold text-brand-700">৪০৪</p>
      <h1 className="mt-4 text-2xl font-bold text-brand-900">দুঃখিত, পেজটি খুঁজে পাওয়া যায়নি</h1>
      <p className="mt-2 text-muted">আপনি যে পেজটি খুঁজছেন তা সরানো হয়েছে বা ঠিকানাটি সঠিক নয়।</p>
      <ButtonLink href="/" className="mt-8">হোমে ফিরে যান</ButtonLink>
    </Container>
  );
}
