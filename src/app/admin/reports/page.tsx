"use client";

import { Download } from "lucide-react";
import { gated } from "@/components/shell/Shell";
import { Button, PageHeader, SampleNote } from "@/components/ui";
import { Bars, ChartCard, Columns, LineChart, StatTile, downloadCsv, eur, num } from "@/components/viz/Charts";
import { STAGES, type Category } from "@/lib/sample/crm";
import { useStore } from "@/lib/store";

const monthLabel = (m: string) => new Date(`${m}-01T12:00:00`).toLocaleDateString("en-GB", { month: "short" });
const CATS: Category[] = ["Student", "Young professional", "Facilitator", "Institution contact", "Partner"];

function Reports() {
  const { state } = useStore();
  const { series, deals, contacts, programmes, orgs } = state.crm;
  const m = (k: "registrations" | "active" | "revenue") => series.map((s) => ({ label: monthLabel(s.month), value: s[k] }));
  const won = deals.filter((d) => d.stage === "won");
  const lost = deals.filter((d) => d.stage === "lost");
  const decided = won.length + lost.length;
  const enrolled = programmes.reduce((n, p) => n + p.enrolled, 0);
  const active = programmes.reduce((n, p) => n + p.active14, 0);
  const started = programmes.reduce((n, p) => n + p.circlesStarted, 0);
  const closed = programmes.reduce((n, p) => n + p.circlesCompleted, 0);
  const bySource = [...deals.reduce((map, d) => map.set(d.source, (map.get(d.source) ?? 0) + 1), new Map<string, number>())].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
  const byCat = CATS.map((c) => ({ label: c, value: contacts.filter((x) => x.category === c).length }));
  const byStage = STAGES.map((s) => ({ label: s.name, value: deals.filter((d) => d.stage === s.id).length }));
  const adoption = orgs.filter((o) => o.seats > 0).map((o) => ({ label: o.name.replace("University of Applied Sciences", "UAS"), value: Math.round((o.active / o.seats) * 100) }));

  return (
    <div>
      <PageHeader kicker="Reporting" title="How the network is growing" lead="Registrations, engagement, adoption, conversion and revenue. Every chart has a table view with the same numbers.">
        <SampleNote />
        <Button variant="outline" size="sm" onClick={() => downloadCsv("reboot-monthly.csv", [["Month", "Registrations", "Active users", "Revenue (EUR)"], ...series.map((s) => [s.month, s.registrations, s.active, s.revenue])])}>
          <Download size={14} /> Export monthly data
        </Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Won of decided opportunities" value={decided ? `${Math.round((won.length / decided) * 100)}%` : "—"} note={`${won.length} won · ${lost.length} lost`} />
        <StatTile label="Revenue, last 9 months" value={eur(series.reduce((n, s) => n + s.revenue, 0))} note="Licences, training and books" />
        <StatTile label="Enrolled students active in 14 days" value={`${Math.round((active / enrolled) * 100)}%`} note={`${num(active)} of ${num(enrolled)} across ${programmes.length} cohorts`} />
        <StatTile label="Learning Circles closed" value={`${Math.round((closed / started) * 100)}%`} note={`${num(closed)} of ${num(started)} started`} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <ChartCard title="Active users per month" subtitle="People who opened the platform at least once" unit="Active users" dim="Month" data={m("active")}><LineChart data={m("active")} /></ChartCard>
        <ChartCard title="Registrations per month" subtitle="New accounts, all categories" unit="Registrations" dim="Month" data={m("registrations")}><Columns data={m("registrations")} /></ChartCard>
        <ChartCard title="Revenue per month" subtitle="Invoiced, in euros" unit="Revenue" dim="Month" fmt={eur} data={m("revenue")}><Columns data={m("revenue")} fmt={eur} /></ChartCard>
        <ChartCard title="Institutional adoption" subtitle="Share of licensed seats active, per institution" unit="Seats active" dim="Institution" fmt={(n) => `${n}%`} data={adoption}><Bars data={adoption} fmt={(n) => `${n}%`} /></ChartCard>
        <ChartCard title="Opportunities by stage" subtitle="Count, including won and lost" unit="Opportunities" dim="Stage" data={byStage}><Bars data={byStage} /></ChartCard>
        <ChartCard title="Lead sources" subtitle="Where opportunities came from" unit="Opportunities" dim="Source" data={bySource}><Bars data={bySource} /></ChartCard>
        <ChartCard title="Contacts by category" subtitle="Everyone in the CRM" unit="Contacts" dim="Category" data={byCat} className="lg:col-span-2"><Bars data={byCat} /></ChartCard>
      </div>
      <p className="mt-4 text-[13px] text-mist">Reports count people, programmes and opportunities. They never draw on the content of anyone's reflections.</p>
    </div>
  );
}

export default gated(Reports);
