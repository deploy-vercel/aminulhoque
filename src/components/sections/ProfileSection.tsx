import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CheckIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profileLines, site } from "@/data/site";

export function ProfileSection({ withLink = true }: { withLink?: boolean }) {
  return (
    <section id="profile" className="bg-white py-16 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto w-full max-w-sm sm:max-w-md">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-xl">
            <Image src="/images/about/about-main.jpeg" alt={site.name} fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover object-top" />
          </div>
          <div className="absolute -bottom-5 right-4 rounded-2xl bg-brand-700 px-5 py-3 text-white shadow-lg">
            <p className="text-sm text-brand-100">{site.role}</p>
          </div>
        </div>

        <div>
          <SectionHeading align="left" eyebrow="একজন সৎ নেতৃত্বের গল্প" title={site.name} />
          <p className="-mt-4 mb-5 font-semibold text-brand-700">{site.candidacy}</p>
          <ul className="space-y-3">
            {profileLines.map((line) => (
              <li key={line} className="flex items-start gap-3">
                <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                  <CheckIcon width={14} height={14} />
                </span>
                <span className="text-base text-ink sm:text-lg">{line}</span>
              </li>
            ))}
          </ul>
          {withLink && <ButtonLink href="/about" className="mt-8">বিস্তারিত পড়ুন</ButtonLink>}
        </div>
      </Container>
    </section>
  );
}
