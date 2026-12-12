import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export function CandidateBanner() {
  return (
    <section className="bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 py-10 text-brand-950">
      <Container className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <p className="text-sm font-bold tracking-wide">মাধবদী পৌরসভা নির্বাচন</p>
          <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">{site.candidacy}</h2>
          <p className="mt-1 text-lg font-semibold">{site.name}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/meetings" variant="primary">উঠান বৈঠকের আবেদন</ButtonLink>
          <ButtonLink href="/survey" variant="outline">জনমত জরিপ</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
