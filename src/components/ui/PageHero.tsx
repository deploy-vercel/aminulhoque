import Link from "next/link";
import { Container } from "./Container";

export function PageHero({ title, description, crumb }: { title: string; description?: string; crumb?: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-700 py-14 text-white sm:py-20">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl" aria-hidden />
      <Container>
        <nav aria-label="ব্রেডক্রাম্ব" className="mb-4 text-sm text-brand-200">
          <Link href="/" className="hover:text-white">
            হোম
          </Link>
          <span aria-hidden className="mx-2">
            /
          </span>
          <span aria-current="page" className="text-gold-300">
            {crumb ?? title}
          </span>
        </nav>
        <h1 className="text-2xl font-bold min-[24rem]:text-3xl sm:text-4xl lg:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-base text-brand-100 sm:text-lg">{description}</p>}
      </Container>
    </section>
  );
}
