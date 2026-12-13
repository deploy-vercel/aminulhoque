import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 text-white">
      <Image src="/images/hero/hero-bg.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-950/90 to-brand-900/60" aria-hidden />
      <div className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl" aria-hidden />

      <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <p className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-gold-400/60 bg-gold-500/15 px-4 py-1.5 text-left text-sm font-semibold text-gold-300 sm:rounded-full sm:text-base">
            <span className="h-2 w-2 animate-pulse rounded-full bg-gold-400" aria-hidden />
            {site.candidacy}
          </p>
          <h1 className="mt-5 text-3xl font-extrabold leading-tight min-[24rem]:text-4xl sm:text-5xl lg:text-6xl">{site.name}</h1>
          <p className="mt-4 text-lg font-semibold text-gold-300 sm:text-xl">{site.tagline}</p>
          <p className="mx-auto mt-4 max-w-xl text-base text-brand-100 sm:text-lg lg:mx-0">
            {site.role}। মাধবদী পৌরসভাকে একটি পরিকল্পিত, পরিচ্ছন্ন ও জনসেবামুখী শহর হিসেবে গড়ার অঙ্গীকার নিয়ে আপনাদের দোয়া ও সমর্থন প্রার্থনা করছি।
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <ButtonLink href="/about" variant="gold">বিস্তারিত জানুন</ButtonLink>
            <ButtonLink href="/vision" variant="outline-light">আমাদের লক্ষ্য ও রোডম্যাপ</ButtonLink>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-xs sm:max-w-sm lg:order-2 lg:max-w-md">
          <div className="relative">
            <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-gold-500/30" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-white/20 shadow-2xl">
              <Image src="/images/profile/aminul_hoque.jpeg" alt={`${site.name} - মেয়র প্রার্থী`} fill priority sizes="(min-width:1024px) 40vw, 80vw" className="object-cover object-top" />
            </div>
            <div className="absolute -bottom-4 left-1/2 w-[88%] -translate-x-1/2 rounded-2xl bg-white px-4 py-3 text-center shadow-xl">
              <p className="text-sm font-bold text-brand-900 sm:text-base">মেয়র প্রার্থী</p>
              <p className="text-xs text-muted sm:text-sm">মাধবদী পৌরসভা, নরসিংদী</p>
              <p className="text-xs text-muted sm:text-sm">আমীর, মাধবদী শহর, বাংলাদেশ জামায়াতে ইসলামী</p>
            </div>
          </div>
        </div>
      </Container>

      <a href="#profile" className="mx-auto mb-6 hidden w-fit flex-col items-center text-sm text-brand-200 hover:text-white sm:flex">
        নিচে স্ক্রোল করুন
        <span className="animate-float-down mt-1" aria-hidden>↓</span>
      </a>
    </section>
  );
}
