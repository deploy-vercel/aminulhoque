import { ContactForm } from "@/components/forms/ContactForm";
import { TestimonialForm } from "@/components/forms/TestimonialForm";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ClockIcon, FacebookIcon, MailIcon, PhoneIcon, PinIcon, StarIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/misc";
import { site } from "@/data/site";

export function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="মতামত" title="জনগণ যা বলছেন" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-2xl border border-brand-100 bg-brand-50/50 p-6">
              <div className="flex gap-0.5 text-gold-500" role="img" aria-label={`${t.rating} তারা`}>
                {[1, 2, 3, 4, 5].map((n) => <StarIcon key={n} width={20} height={20} filled={n <= t.rating} />)}
              </div>
              <blockquote className="mt-3 text-ink">“{t.text}”</blockquote>
              <figcaption className="mt-4 text-sm">
                <strong className="text-brand-900">{t.name}</strong>
                <br />
                <span className="text-muted">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-brand-100 bg-white p-6 shadow-sm sm:p-8">
          <h3 className="text-xl font-bold text-brand-900">আপনার মতামত দিন</h3>
          <p className="mb-5 mt-1 text-sm text-muted">আপনার মতামত অনুমোদনের পরে এই পেজে প্রকাশ পাবে।</p>
          <TestimonialForm />
        </div>
      </Container>
    </section>
  );
}

export function FacebookSection() {
  return (
    <section className="bg-brand-900 py-16 text-white sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading align="left" light eyebrow="অনলাইনে যুক্ত থাকুন" title="ফেসবুক ও হোয়াটসঅ্যাপে যুক্ত হোন" />
          <p className="-mt-4 text-lg text-brand-100">
            আমার ফেসবুক আইডি ফলো করুন এবং মাধবদী পৌরসভার কার্যক্রম, উন্নয়ন পরিকল্পনা ও সর্বশেষ আপডেট সম্পর্কে সবার আগে জানুন। যেকোনো প্রয়োজনে সরাসরি হোয়াটসঅ্যাপে বার্তা পাঠাতে পারেন।
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={site.facebook.url} external variant="gold">
              <FacebookIcon width={20} height={20} />
              ফেসবুকে দেখুন
            </ButtonLink>
            <ButtonLink href={site.whatsapp.url} external variant="outline-light">
              <WhatsAppIcon width={20} height={20} />
              হোয়াটসঅ্যাপে বার্তা দিন
            </ButtonLink>
          </div>
        </div>
        <div className="space-y-4 rounded-3xl bg-white/10 p-6 backdrop-blur sm:p-8">
          <a
            href={site.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition-colors hover:bg-white/20"
          >
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#1877f2]">
              <FacebookIcon width={28} height={28} />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-lg font-bold">{site.name}</span>
              <span className="block truncate text-sm text-brand-200">facebook.com/{site.facebook.handle}</span>
            </span>
          </a>
          <a
            href={site.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition-colors hover:bg-white/20"
          >
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#25d366]">
              <WhatsAppIcon width={28} height={28} />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-lg font-bold">হোয়াটসঅ্যাপ</span>
              <span className="block text-sm text-brand-200">{site.whatsapp.number}</span>
            </span>
          </a>
          <a
            href={site.contact.phoneHref}
            className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition-colors hover:bg-white/20"
          >
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold-500 text-brand-950">
              <PhoneIcon width={26} height={26} />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-lg font-bold">সরাসরি কল করুন</span>
              <span className="block text-sm text-brand-200">{site.contact.phone}</span>
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}

export function ContactInfoList() {
  const info = [
    { icon: PinIcon, label: "ঠিকানা", value: site.contact.address, href: undefined as string | undefined, external: false },
    { icon: PhoneIcon, label: "ফোন", value: site.contact.phone, href: site.contact.phoneHref, external: false },
    { icon: WhatsAppIcon, label: "হোয়াটসঅ্যাপ", value: site.whatsapp.number, href: site.whatsapp.url, external: true },
    { icon: FacebookIcon, label: "ফেসবুক", value: `facebook.com/${site.facebook.handle}`, href: site.facebook.url, external: true },
    { icon: MailIcon, label: "ইমেইল", value: site.contact.email, href: `mailto:${site.contact.email}`, external: false },
    { icon: ClockIcon, label: "সেবার সময়", value: site.contact.hours, href: undefined, external: false },
  ];
  return (
    <ul className="space-y-4">
      {info.map(({ icon: Icon, label, value, href, external }) => (
        <li key={label} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm sm:gap-4 sm:p-5">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
            <Icon />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-muted">{label}</p>
            {href ? (
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="break-words font-semibold text-brand-900 hover:underline"
              >
                {value}
              </a>
            ) : (
              <p className="font-semibold text-brand-900">{value}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ContactSection() {
  return (
    <section className="bg-brand-50 py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="যোগাযোগ" title="আমাদের সাথে যুক্ত হোন" description="আপনার যেকোনো প্রশ্ন, পরামর্শ বা মতামত জানাতে নিচের ফর্মটি পূরণ করুন।" />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <ContactInfoList />
            <ButtonLink href="/complaints" variant="outline">অভিযোগ জানান</ButtonLink>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
