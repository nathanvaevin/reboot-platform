import type { Metadata } from "next";
import { Kicker } from "@/components/ui";
import { BOOKS } from "@/lib/content/site";

export const metadata: Metadata = { title: "Books and resources" };

export default function BooksPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-8 lg:pt-28">
      <Kicker>Books and resources</Kicker>
      <h1 className="display mt-6 max-w-3xl text-[clamp(2.4rem,6vw,4.6rem)]">The book provides the map. The workbook provides the process.</h1>
      <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-mist">
        The facilitator provides support when support adds value. And then there is a fourth element that none of us
        controls: reality. That is where much of the learning happens.
      </p>

      <ul className="mt-14 grid gap-5 lg:grid-cols-3">
        {BOOKS.map((b) => (
          <li key={b.id} className="flex flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-soft">
            <div className="relative flex aspect-[4/3] items-end p-6" style={{ background: `color-mix(in oklab, ${b.color} 16%, var(--color-paper))` }}>
              <span className="absolute right-6 top-6 h-16 w-16 rounded-full border-[6px]" style={{ borderColor: b.color }} />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: b.color }}>
                  {b.role}
                </p>
                <p className="display mt-2 text-[1.9rem]">{b.title}</p>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-[13px] font-semibold text-ink/70">{b.subtitle}</p>
              <p className="mt-3 text-[15.5px] leading-relaxed">{b.line}</p>
              <p className="mt-3 text-sm leading-relaxed text-mist">{b.body}</p>
              <dl className="mt-auto grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 pt-6 text-xs text-mist">
                <dt>Author</dt>
                <dd className="text-ink/80">Koen Klokgieters</dd>
                <dt>Publisher</dt>
                <dd className="text-ink/80">InnoPlot Academy · First edition, 2026</dd>
                <dt>ISBN</dt>
                <dd className="text-ink/80">{b.isbn}</dd>
              </dl>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-mist">
        Ordering and pricing are not part of this prototype. Publisher website: InnoPlot.com.
      </p>
    </div>
  );
}
