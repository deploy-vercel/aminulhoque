import Link from "next/link";
import { footerGroups, site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { ExternalIcon, FacebookIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";

async function getBnYear() {
  "use cache";
  return new Date().getFullYear().toString().replace(/\d/g, (c) => "০১২৩৪৫৬৭৮৯"[Number(c)]);
}

export async function Footer() {
  const year = await getBnYear();
  return (
    <footer className="mt-auto bg-brand-950 text-brand-100">
      <Container className="grid gap-8 py-10 sm:gap-10 sm:py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-bold text-white">{site.name}</p>
          <p className="mt-1 text-sm font-semibold text-gold-300">{site.candidacy}</p>
          <p className="mt-3 text-sm leading-relaxed text-brand-200">{site.tagline}। মাধবদীর উন্নয়নে জনগণের পাশে।</p>
          <div className="mt-4 flex gap-3">
            <a
              href={site.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ফেসবুক"
              className="inline-grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-[#1877f2]"
            >
              <FacebookIcon width={20} height={20} />
            </a>
            <a
              href={site.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="হোয়াটসঅ্যাপ"
              className="inline-grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-[#25d366]"
            >
              <WhatsAppIcon width={20} height={20} />
            </a>
            <a
              href={site.contact.phoneHref}
              aria-label="ফোন করুন"
              className="inline-grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-gold-500 hover:text-brand-950"
            >
              <PhoneIcon width={20} height={20} />
            </a>
          </div>
        </div>

        {footerGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="mb-4 font-display text-lg font-bold text-white">{group.title}</h2>
            <ul className="space-y-2">
              {group.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm hover:text-gold-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>

      <Container className="border-t border-white/10 py-6">
        <ul className="mb-4 flex flex-col gap-2 break-words text-sm text-brand-200 sm:flex-row sm:flex-wrap sm:gap-x-8 [&_svg]:shrink-0 [&>li]:min-w-0">
          <li className="flex items-center gap-2"><PinIcon width={18} height={18} />{site.contact.address}</li>
          <li className="flex items-center gap-2"><PhoneIcon width={18} height={18} /><a href={site.contact.phoneHref} className="hover:text-white">{site.contact.phone}</a></li>
          <li className="flex items-center gap-2"><WhatsAppIcon width={18} height={18} /><a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">হোয়াটসঅ্যাপ: {site.whatsapp.number}</a></li>
          <li className="flex items-center gap-2"><MailIcon width={18} height={18} /><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
        </ul>
        <div className="flex flex-col gap-3 border-t border-white/10 pt-5 text-sm text-brand-300 md:flex-row md:items-center md:justify-between">
          <p className="text-center md:text-left">
            © {year} {site.name}। সর্বস্বত্ব সংরক্ষিত।{" "}
            <Link href="/credits" className="underline-offset-2 hover:text-white hover:underline">
              ছবির কৃতজ্ঞতা
            </Link>
          </p>
          <p className="text-center md:text-right">
            <span className="text-brand-400">Developed by</span>{" "}
            <a
              href={site.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Developer: ${site.developer.name} (opens in a new tab)`}
              className="group inline-flex items-center gap-1 font-semibold text-gold-300 transition-colors hover:text-gold-400"
            >
              <span className="underline decoration-gold-300/40 underline-offset-4 transition-colors group-hover:decoration-gold-400">
                {site.developer.name}
              </span>
              <ExternalIcon width={14} height={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
