import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { Button, Kicker } from "@/components/ui";
import { AUDIENCES } from "@/lib/content/site";

export function generateStaticParams() {
  return AUDIENCES.map((a) => ({ audience: a.id }));
}

export async function generateMetadata({ params }: PageProps<"/for/[audience]">): Promise<Metadata> {
  const { audience } = await params;
  const a = AUDIENCES.find((x) => x.id === audience);
  return { title: a ? `For ${a.name.toLowerCase()}` : "REBOOT" };
}

export default function AudiencePage({ params }: PageProps<"/for/[audience]">) {
  // `params` is request data, so the page body resolves behind Suspense.
  return (
    <Suspense fallback={<div className="mx-auto h-[60vh] max-w-5xl px-5 pt-28 sm:px-8"><div className="h-24 animate-pulse rounded-3xl bg-sand/60" /></div>}>
      <Audience params={params} />
    </Suspense>
  );
}

async function Audience({ params }: { params: Promise<{ audience: string }> }) {
  const { audience } = await params;
  const a = AUDIENCES.find((x) => x.id === audience);
  if (!a) notFound();

  return (
    <article>
      <section className="mx-auto max-w-5xl px-5 pb-16 pt-20 sm:px-8 lg:pt-28">
        <Kicker>{a.kicker}</Kicker>
        <h1 className="display mt-6 text-[clamp(2.4rem,6vw,4.8rem)]">{a.headline}</h1>
        <p className="mt-7 max-w-2xl text-[18px] leading-relaxed text-mist">{a.lead}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={a.cta.href} size="lg">
            {a.cta.label} <ArrowRight size={17} />
          </Button>
          <Button href="/#system" variant="outline" size="lg">
            Explore the system
          </Button>
        </div>
      </section>

      <section className="border-y border-line bg-sand/60">
        <ol className="mx-auto grid max-w-5xl gap-px overflow-hidden px-5 py-16 sm:grid-cols-2 sm:px-8">
          {a.points.map((p, i) => (
            <li key={p.title} className="border-line p-6 sm:p-8 sm:odd:border-r sm:[&:nth-child(-n+2)]:border-b">
              <p className="display text-[2.4rem] text-teal/50">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="display-sm mt-3 text-[1.5rem]">{p.title}</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-mist">{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
        <p className="display text-[clamp(1.7rem,3.6vw,2.8rem)] leading-[1.15]">“{a.quote}”</p>
        <p className="mt-6 text-sm text-mist">From the REBOOT books by Koen Klokgieters</p>
        <div className="mt-10">
          <Button href={a.cta.href} variant="sun" size="lg">
            {a.cta.label} <ArrowRight size={17} />
          </Button>
        </div>
      </section>
    </article>
  );
}
