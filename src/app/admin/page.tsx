"use client";

import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { gated } from "@/components/shell/Shell";
import { Card, PageHeader, Pill, SampleNote } from "@/components/ui";
import { Bars, ChartCard, Columns, StatTile, eur, num } from "@/components/viz/Charts";
import { STAGES } from "@/lib/sample/crm";
import { fmtDate, useStore } from "@/lib/store";

const monthLabel = (m: string) => new Date(`${m}-01T12:00:00`).toLocaleDateString("en-GB", { month: "short" });

function Overview() {
  const { state } = useStore();
  const { contacts, orgs, deals, tasks, series, programmes } = state.crm;
  const latest = series.at(-1)!;
  const prev = series.at(-2)!;
  const open = deals.filter((d) => d.stage !== "won" && d.stage !== "lost");
  const today = new Date().toISOString();
  const due = tasks.filter((t) => !t.done).sort((a, b) => a.due.localeCompare(b.due));
  const leads = deals.filter((d) => d.stage === "new" || d.stage === "contacted").sort((a, b) => b.updated.localeCompare(a.updated));
  const orgName = (id?: string, fallback?: string) => orgs.find((o) => o.id === id)?.name ?? fallback ?? "—";

  return (
    <div>
      <PageHeader kicker="Administration" title="Overview" lead="The network around REBOOT: people, institutions, programmes and the conversations in between.">
        <SampleNote />
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <StatTile label="Active users this month" value={num(latest.active)} note={`${latest.active - prev.active >= 0 ? "+" : ""}${num(latest.active - prev.active)} vs last month`} />
        <StatTile label="New registrations" value={num(latest.registrations)} note={`${num(prev.registrations)} last month`} />
        <StatTile label="Contacts" value={num(contacts.length)} note={`${contacts.filter((c) => c.status === "Lead").length} are leads`} />
        <StatTile label="Institutions on licence or pilot" value={num(orgs.filter((o) => o.relation === "Institutional licence" || o.relation === "Pilot").length)} note={`${orgs.filter((o) => o.relation === "Prospect").length} prospects`} />
        <StatTile label="Open pipeline" value={eur(open.reduce((n, d) => n + d.value, 0))} note={`${open.length} opportunities`} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <ChartCard title="Registrations per month" subtitle="New accounts, all categories" unit="Registrations" dim="Month" data={series.map((s) => ({ label: monthLabel(s.month), value: s.registrations }))}>
          <Columns data={series.map((s) => ({ label: monthLabel(s.month), value: s.registrations }))} />
        </ChartCard>
        <ChartCard
          title="Open pipeline by stage"
          subtitle="Value of opportunities not yet won or lost"
          unit="Value"
          dim="Stage"
          fmt={eur}
          data={STAGES.filter((s) => s.id !== "won" && s.id !== "lost").map((s) => ({ label: s.name, value: open.filter((d) => d.stage === s.id).reduce((n, d) => n + d.value, 0) }))}
        >
          <Bars fmt={eur} data={STAGES.filter((s) => s.id !== "won" && s.id !== "lost").map((s) => ({ label: s.name, value: open.filter((d) => d.stage === s.id).reduce((n, d) => n + d.value, 0) }))} />
        </ChartCard>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <p className="text-[15px] font-semibold">Next activities</p>
            <Link href="/admin/activities" className="text-mist hover:text-ink" aria-label="All activities"><ArrowUpRight size={17} /></Link>
          </div>
          <ul className="mt-3 grid gap-2.5">
            {due.slice(0, 5).map((t) => (
              <li key={t.id} className="text-[14px]">
                <p className="font-medium leading-snug">{t.title}</p>
                <p className="text-[12.5px] text-mist">
                  <span className={t.due < today ? "font-semibold text-rose" : ""}>{t.due < today ? "Overdue · " : ""}{fmtDate(t.due, { day: "numeric", month: "short" })}</span> · {t.owner}{t.about ? ` · ${t.about}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <p className="text-[15px] font-semibold">Newest leads</p>
            <Link href="/admin/pipeline" className="text-mist hover:text-ink" aria-label="Open pipeline"><ArrowUpRight size={17} /></Link>
          </div>
          <ul className="mt-3 grid gap-2.5">
            {leads.slice(0, 5).map((d) => (
              <li key={d.id} className="text-[14px]">
                <p className="font-medium leading-snug">{d.title}</p>
                <p className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-mist">{orgName(d.org, d.orgName)} · {d.source} <Pill>{STAGES.find((s) => s.id === d.stage)!.name}</Pill></p>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <p className="text-[15px] font-semibold">Running programmes</p>
            <Link href="/admin/programmes" className="text-mist hover:text-ink" aria-label="All programmes"><ArrowUpRight size={17} /></Link>
          </div>
          <ul className="mt-3 grid gap-2.5">
            {programmes.slice(0, 5).map((p) => (
              <li key={p.id} className="text-[14px]">
                <p className="font-medium leading-snug">{p.name} · {p.cohort}</p>
                <p className="text-[12.5px] text-mist">{orgName(p.org)} · {p.enrolled} enrolled · {Math.round((p.active14 / p.enrolled) * 100)}% active in 14 days</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-sky/50 bg-sky-soft/50 p-4 text-[14px] leading-relaxed text-navy">
        <ShieldCheck size={18} className="mt-0.5 shrink-0" />
        <p>
          <strong>The CRM is kept apart from personal development content.</strong> Contact and programme records hold
          relationship data and participation metadata only. A person's reflections, Life Compass and Learning Circles
          are not stored here and cannot be opened from any record.
        </p>
      </div>
    </div>
  );
}

export default gated(Overview);
