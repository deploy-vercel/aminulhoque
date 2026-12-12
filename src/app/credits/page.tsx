import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "ছবির কৃতজ্ঞতা",
  description: "এই ওয়েবসাইটে ব্যবহৃত মুক্ত লাইসেন্সের ছবিগুলোর উৎস ও আলোকচিত্রীদের তালিকা।",
  alternates: { canonical: "/credits" },
  robots: { index: false },
};

type Credit = { file: string; title: string; source: string; author: string; license: string; licenseUrl: string };

function getCredits(): Credit[] {
  try {
    const raw = readFileSync(join(process.cwd(), "public", "images", "CREDITS.json"), "utf8");
    return Object.values(JSON.parse(raw) as Record<string, Credit>);
  } catch {
    return [];
  }
}

export default function CreditsPage() {
  const credits = getCredits();
  return (
    <>
      <PageHero title="ছবির কৃতজ্ঞতা" description="এই ওয়েবসাইটের কিছু ছবি উইকিমিডিয়া কমন্স থেকে মুক্ত লাইসেন্সের অধীনে ব্যবহার করা হয়েছে।" />
      <section className="bg-white py-14">
        <Container className="max-w-4xl">
          <ul className="divide-y divide-brand-100 rounded-2xl border border-brand-100">
            {credits.map((c) => (
              <li key={c.file} className="p-4 text-sm">
                <a href={c.source} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-800 hover:underline">
                  {c.title.replace(/^File:/, "")}
                </a>
                <p className="mt-1 text-muted">
                  ছবি: {c.author} ·{" "}
                  {c.licenseUrl ? (
                    <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {c.license}
                    </a>
                  ) : (
                    c.license
                  )}{" "}
                  · উইকিমিডিয়া কমন্স
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
