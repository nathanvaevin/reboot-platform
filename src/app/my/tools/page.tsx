"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { PageHeader, Whisper, cx } from "@/components/ui";
import { TOOLS } from "@/lib/content/framework";
import { BOOKS } from "@/lib/content/site";

const PARTS = [
  { n: 1, name: "Who am I?", color: "var(--color-who)" },
  { n: 2, name: "How do I operate?", color: "var(--color-how)" },
  { n: 3, name: "What do I create?", color: "var(--color-create)" },
] as const;

export default function ToolsPage() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div>
      <PageHeader
        kicker="My Resources"
        title="The Complete Toolkit"
        lead="Fifteen tools, in the order they appear through the book. Each one takes minutes, not hours. Use any of them on its own, whenever you need it."
      />
      <div className="grid gap-10">
        {PARTS.map((p) => (
          <section key={p.n}>
            <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: p.color }}>
              <span className="h-2 w-2 rounded-full" style={{ background: p.color }} /> Part {p.n} · {p.name}
            </h2>
            <ul className="mt-3 overflow-hidden rounded-3xl border border-line bg-card shadow-soft">
              {TOOLS.filter((t) => t.part === p.n).map((t) => {
                const on = open === t.id;
                return (
                  <li key={t.id} className="border-b border-line last:border-0">
                    <button onClick={() => setOpen(on ? null : t.id)} aria-expanded={on} className="grid w-full grid-cols-[44px_1fr_auto] items-center gap-3 px-5 py-4 text-left hover:bg-sand/50 sm:grid-cols-[44px_230px_1fr_auto]">
                      <span className="display text-[1.5rem] text-ink/30">{t.n ?? "·"}</span>
                      <span className="text-[15.5px] font-semibold">{t.name}</span>
                      <span className="col-span-2 col-start-2 text-[14px] text-mist sm:col-span-1 sm:col-start-auto"><span className="text-ink/50">Use it when…</span> {t.when.charAt(0).toLowerCase() + t.when.slice(1)}</span>
                      <ChevronDown size={17} className={cx("row-start-1 col-start-3 text-mist transition-transform sm:col-start-4", on && "rotate-180")} />
                    </button>
                    {on && (
                      <div className="grid gap-5 bg-sand/40 px-5 py-6 sm:grid-cols-[44px_1fr] sm:gap-3">
                        <span />
                        <div className="max-w-2xl">
                          <p className="text-[15.5px] leading-relaxed"><strong>Purpose.</strong> {t.purpose}</p>
                          <ol className="mt-4 grid list-decimal gap-2.5 pl-5 text-[15px] leading-relaxed">
                            {t.steps.map((s) => <li key={s}>{s}</li>)}
                          </ol>
                          {t.note && <Whisper className="mt-4">{t.note}</Whisper>}
                          <Link href={t.home} className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-paper hover:bg-navy-2">
                            Open where it lives <ArrowUpRight size={14} />
                          </Link>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-mist">The books</h2>
        <ul className="mt-3 grid gap-3 md:grid-cols-3">
          {BOOKS.map((b) => (
            <li key={b.id} className="rounded-3xl border border-line bg-card p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: b.color }}>{b.role}</p>
              <p className="display-sm mt-2 text-[1.2rem]">{b.title}</p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-mist">{b.line}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
