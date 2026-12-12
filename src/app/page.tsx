import { CandidateBanner } from "@/components/sections/CandidateBanner";
import { Hero } from "@/components/sections/Hero";
import { GalleryPreview, NewsPreview, ProjectsPreview } from "@/components/sections/HomeSections";
import { ContactSection, FacebookSection, Testimonials } from "@/components/sections/HomeEngage";
import { ProfileSection } from "@/components/sections/ProfileSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProfileSection />
      <CandidateBanner />
      <ProjectsPreview />
      <NewsPreview />
      <GalleryPreview />
      <Testimonials />
      <FacebookSection />
      <ContactSection />
    </>
  );
}
