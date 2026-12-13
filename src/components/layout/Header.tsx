"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, site } from "@/data/site";
import { CloseIcon, FacebookIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[border-color,box-shadow] ${
        scrolled ? "border-brand-100 shadow-sm" : "border-transparent"
      }`}
    >
      {/*
        Background + blur live on their own layer. Putting backdrop-filter on <header> itself
        makes it the containing block for the fixed mobile menu, collapsing the menu once scrolled.
      */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 -z-10 transition-colors ${
          scrolled ? "bg-white/95 backdrop-blur" : "bg-white"
        }`}
      />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] min-[24rem]:gap-4 sm:px-6 lg:h-20 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          {/* <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-700 font-display text-lg font-bold text-gold-300">
            আ
          </span> */}
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-base font-bold text-brand-900 sm:text-lg">{site.name}</span>
            <span className="hidden truncate text-xs text-muted sm:block">মেয়র প্রার্থী, মাধবদী পৌরসভা</span>
            <span className="hidden truncate text-xs text-muted sm:block">আমীর, মাধবদী শহর, বাংলাদেশ জামায়াতে ইসলামী</span>
          </span>
        </Link>

        <nav aria-label="প্রধান মেনু" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${
                    isActive(item.href) ? "bg-brand-700 text-white" : "text-ink hover:bg-brand-50 hover:text-brand-800"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full text-brand-900 hover:bg-brand-50 xl:hidden"
          aria-label={open ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto overscroll-contain bg-white lg:top-20 xl:hidden"
      >
        <nav aria-label="মোবাইল মেনু" className="mx-auto max-w-3xl px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block rounded-xl px-4 py-3 text-lg font-medium ${
                    isActive(item.href) ? "bg-brand-700 text-white" : "text-ink hover:bg-brand-50"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid grid-cols-1 gap-2 text-sm font-semibold min-[24rem]:grid-cols-3">
            <a href={site.contact.phoneHref} className="flex flex-col items-center gap-1 rounded-xl bg-brand-50 p-3 text-brand-800">
              <PhoneIcon width={22} height={22} />
              কল করুন
            </a>
            <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 rounded-xl bg-[#25d366]/10 p-3 text-[#128c4b]">
              <WhatsAppIcon width={22} height={22} />
              হোয়াটসঅ্যাপ
            </a>
            <a href={site.facebook.url} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 rounded-xl bg-[#1877f2]/10 p-3 text-[#1877f2]">
              <FacebookIcon width={22} height={22} />
              ফেসবুক
            </a>
          </div>
          <p className="mt-4 rounded-xl bg-brand-50 p-4 text-center text-sm font-semibold text-brand-800">{site.candidacy}</p>
        </nav>
      </div>
    </header>
  );
}
