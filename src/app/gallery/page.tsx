import type { Metadata } from "next";
import { PhotoGallery } from "@/components/gallery/PhotoGallery";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { gallery } from "@/data/gallery";

export const metadata: Metadata = {
  title: "ফটো গ্যালারি",
  description: "মুহা. আমিনুল হক (আমিন)-এর গণসংযোগ, উঠান বৈঠক ও জনসেবামূলক কর্মসূচির ছবি।",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="ফটো গ্যালারি" description="প্রতিটি কর্মসূচির ছবি। বড় করে দেখতে ছবিতে ক্লিক করুন।" />
      <section className="bg-white py-14 sm:py-20">
        <Container>
          <PhotoGallery items={gallery} />
        </Container>
      </section>
    </>
  );
}
