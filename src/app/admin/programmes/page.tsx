"use client";

import { gated } from "@/components/shell/Shell";
import { PageHeader, SampleNote, Whisper } from "@/components/ui";
import { Meter, num } from "@/components/viz/Charts";
import { ANCHORS } from "@/lib/content/facilitator";
import { fmtDate, useStore } from "@/lib/store";

function Programmes() {
  const { state } = useStore();
  const { programmes, orgs } = state.crm;
  const orgName = (id: string) => orgs.find((o) => o.id === id)?.name ?? "—";

  return (
    <div>
      <PageHeader kicker="Programme management" title="Programmes and cohorts" lead="Courses, cohorts, facilitators and enrolments — with participation metadata only.">
        <SampleNote />
      </PageHeader>

      <div className="overflow-x-auto rounded-3xl border border-line bg-card shadow-soft">
        <table className="w-full min-w-[980px] text-left text-[14px]">
          <thead className="border-b border-line bg-sand/50 text-[11px] uppercase tracking-[0.14em] text-mist">
            <tr>{["Programme", "Facilitators", "Dates", "Active in 14 days", "Learning Circles", "Anchor Encounter"].map((h) => <th key={h} className="px-4 py-3 font-bold first:pl-5">{h}</th>)}</tr>
          </thead>
          <tbody>
            {programmes.map((p) => (
              <tr key={p.id} className="border-b border-line align-top last:border-0">
                <td className="py-4 pl-5 pr-4">
                  <span className="font-semibold">{p.name}</span>
                  <span className="block text-[12.5px] text-mist">{p.cohort} · {orgName(p.org)}</span>
                </td>
                <td className="px-4 py-4">{p.facilitators.map((f) => <span key={f} className="block">{f}</span>)}</td>
                <td className="whitespace-nowrap px-4 py-4 tabular-nums text-mist">{fmtDate(p.start, { day: "numeric", month: "short" })} – {fmtDate(p.end, { day: "numeric", month: "short", year: "numeric" })}</td>
                <td className="px-4 py-4"><Meter value={p.active14} of={p.enrolled} label="enrolled students active" /></td>
                <td className="px-4 py-4 tabular-nums"><span className="font-semibold">{num(p.circlesCompleted)}</span> closed <span className="text-mist">of {num(p.circlesStarted)} started</span></td>
                <td className="px-4 py-4">
                  <span className="flex items-center gap-1" aria-label={`Anchor ${p.anchor} of 5`}>
                    {ANCHORS.map((a) => <i key={a.n} className="h-1.5 w-5 rounded-full" style={{ background: a.n <= p.anchor ? "var(--color-teal)" : "var(--color-line)" }} />)}
                  </span>
                  <span className="mt-1 block text-[12.5px] text-mist">{p.anchor} · {ANCHORS[p.anchor - 1].name}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Whisper className="mt-5 max-w-2xl">
        A count of closed Circles shows participation, not quality — and never content. The development we are looking
        for is more awareness, better judgement, more deliberate experimentation and greater ownership; not more
        workbook pages.
      </Whisper>
    </div>
  );
}

export default gated(Programmes);
