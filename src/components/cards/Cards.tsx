import Image from "next/image";
import Link from "next/link";
import type { NewsItem } from "@/data/news";
import type { EventItem } from "@/data/events";
import type { ProjectItem } from "@/data/projects";
import { formatBnDate } from "@/data/misc";
import { ArrowIcon, CalendarIcon, CheckIcon, ClockIcon, PinIcon } from "@/components/ui/Icons";

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition-shadow hover:shadow-xl">
      <Link href={`/news/${item.slug}`} className="relative block aspect-[16/10] overflow-hidden" tabIndex={-1} aria-hidden>
        <Image src={item.image} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="rounded-full bg-brand-50 px-3 py-0.5 font-semibold text-brand-700">{item.category}</span>
          <time dateTime={item.date} className="text-muted">{formatBnDate(item.date)}</time>
        </div>
        <h3 className="text-lg font-bold text-brand-900">
          <Link href={`/news/${item.slug}`} className="hover:text-brand-600">{item.title}</Link>
        </h3>
        <p className="mt-2 flex-1 text-muted">{item.excerpt}</p>
        <Link href={`/news/${item.slug}`} className="mt-4 inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-900">
          বিস্তারিত পড়ুন <ArrowIcon width={18} height={18} />
        </Link>
      </div>
    </article>
  );
}

export function EventCard({ item }: { item: EventItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition-shadow hover:shadow-xl sm:flex-row">
      <div className="relative aspect-[16/10] sm:aspect-auto sm:w-2/5">
        <Image src={item.image} alt="" fill sizes="(min-width:640px) 20vw, 100vw" className="object-cover" />
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${item.status === "upcoming" ? "bg-gold-500 text-brand-950" : "bg-white/90 text-brand-800"}`}>
          {item.status === "upcoming" ? "আসন্ন" : "সম্পন্ন"}
        </span>
      </div>
      <div className="flex-1 p-5">
        <h3 className="text-lg font-bold text-brand-900">{item.title}</h3>
        <ul className="mt-3 space-y-1.5 text-sm text-muted">
          <li className="flex items-start gap-2"><CalendarIcon width={18} height={18} className="mt-1 shrink-0" /><time dateTime={item.date}>{formatBnDate(item.date)}</time></li>
          <li className="flex items-start gap-2"><ClockIcon width={18} height={18} className="mt-1 shrink-0" />{item.time}</li>
          <li className="flex items-start gap-2"><PinIcon width={18} height={18} className="mt-1 shrink-0" />{item.location}</li>
        </ul>
        <p className="mt-3 text-muted">{item.description}</p>
      </div>
    </article>
  );
}

export function ProjectCard({ item }: { item: ProjectItem }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition-shadow hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={item.image} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-brand-900">{item.title}</h3>
        <p className="mt-2 text-muted">{item.summary}</p>
        <ul className="mt-4 space-y-2">
          {item.points.map((p) => (
            <li key={p} className="flex items-start gap-2 text-sm text-ink">
              <CheckIcon width={18} height={18} className="mt-1 shrink-0 text-brand-600" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
