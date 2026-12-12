import type { Metadata } from "next";
import { ProjectCard } from "@/components/cards/Cards";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "উন্নয়ন প্রকল্প ও জনসেবা",
  description: "মাধবদী পৌরসভার জন্য পরিকল্পিত উন্নয়ন প্রকল্প: ড্রেনেজ, সড়ক, শিক্ষা, ক্রীড়া, পরিবেশ ও স্বাস্থ্যসেবা।",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero title="উন্নয়ন প্রকল্প ও জনসেবা" description="সমাজের প্রতিটি স্তরে ইতিবাচক পরিবর্তন আনতে আমাদের পরিকল্পনা।" crumb="প্রকল্প" />
      <section className="bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => <ProjectCard key={p.title} item={p} />)}
          </div>
        </Container>
      </section>
    </>
  );
}
