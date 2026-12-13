"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button, Logo } from "@/components/ui";

const LINKS = [
  { href: "/#philosophy", label: "Philosophy" },
  { href: "/#system", label: "The system" },
  { href: "/#engines", label: "Eight engines" },
  { href: "/#circle", label: "Learning Circle" },
  { href: "/books", label: "Books" },
  { href: "/about", label: "About Koen" },
];
const FOR = [
  { href: "/for/students", label: "Students" },
  { href: "/for/young-professionals", label: "Young professionals" },
  { href: "/for/institutions", label: "Universities & institutions" },
  { href: "/for/facilitators", label: "Facilitators & educators" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="REBOOT home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 text-[13.5px] font-medium text-ink/70 lg:flex" aria-label="Main">
          {LINKS.slice(0, 4).map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </Link>
          ))}
          <div className="group relative">
            <button className="transition-colors hover:text-ink" aria-haspopup="true">
              Who it's for
            </button>
            <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="rounded-2xl border border-line bg-card p-2 shadow-lift">
                {FOR.map((l) => (
                  <Link key={l.href} href={l.href} className="block rounded-xl px-3 py-2 hover:bg-sand">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {LINKS.slice(4).map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button href="/contact" variant="ghost" size="sm" className="hidden sm:inline-flex">
            Contact
          </Button>
          <Button href="/start" size="sm">
            Get started
          </Button>
          <button className="rounded-full p-2 lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line bg-paper px-5 py-4 lg:hidden" aria-label="Mobile">
          <div className="grid gap-1 text-[15px] font-medium">
            {[...LINKS, ...FOR, { href: "/contact", label: "Contact" }].map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 hover:bg-sand">
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-paper/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo tone="paper" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Learn how you operate. A Student Operating System by Koen Klokgieters, published by InnoPlot Academy.
          </p>
          <p className="hand mt-5 text-sun">Your life. Your system. Your future.</p>
        </div>
        <FooterCol title="The framework" links={LINKS.slice(0, 4)} />
        <FooterCol title="Who it's for" links={FOR} />
        <FooterCol
          title="REBOOT"
          links={[
            { href: "/books", label: "Books and resources" },
            { href: "/about", label: "About Koen Klokgieters" },
            { href: "/contact", label: "Contact" },
            { href: "/start", label: "Log in / Get started" },
          ]}
        />
      </div>
      <div className="border-t border-paper/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-paper/45 sm:px-8">
          © 2026 Koen Klokgieters · InnoPlot Academy, Delden, The Netherlands. Product prototype — sample data, no live accounts.
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-paper/45">{title}</p>
      <ul className="grid gap-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-paper">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
