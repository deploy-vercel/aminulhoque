import Image from "next/image";
import { ProjectCard, NewsCard } from "@/components/cards/Cards";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { news } from "@/data/news";
import { projects } from "@/data/projects";
import { gallery } from "@/data/gallery";

export function ProjectsPreview() {
  return (
    <section className="bg-brand-50 py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="উন্নয়ন পরিকল্পনা" title="জনগণের পাশে আমরা" description="সমাজের প্রতিটি স্তরে ইতিবাচক পরিবর্তন আনতে আমরা নিরলস কাজ করে যাব।" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p) => <ProjectCard key={p.title} item={p} />)}
        </div>
        <div className="mt-10 text-center"><ButtonLink href="/projects">সব প্রকল্প দেখুন</ButtonLink></div>
      </Container>
    </section>
  );
}

export function NewsPreview() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="সংবাদ" title="সাম্প্রতিক সংবাদ" description="সর্বশেষ কার্যক্রম ও ঘোষণাসমূহ" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {news.slice(0, 3).map((n) => <NewsCard key={n.slug} item={n} />)}
        </div>
        <div className="mt-10 text-center"><ButtonLink href="/news" variant="outline">সব সংবাদ দেখুন</ButtonLink></div>
      </Container>
    </section>
  );
}

export function GalleryPreview() {
  const items = gallery.slice(0, 6);
  return (
    <section className="bg-brand-50 py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="ফটো গ্যালারি" title="কর্মসূচির মুহূর্ত" description="গণসংযোগ, উঠান বৈঠক ও জনসেবার বিভিন্ন কর্মসূচির ছবি।" />
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {items.map((g) => (
            <li key={g.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={g.src} alt={g.alt} fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover" />
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center"><ButtonLink href="/gallery">সব ছবি দেখুন</ButtonLink></div>
      </Container>
    </section>
  );
}
