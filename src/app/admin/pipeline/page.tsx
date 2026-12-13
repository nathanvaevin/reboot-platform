"use client";

import { useState } from "react";
import { GripVertical, Plus } from "lucide-react";
import { gated } from "@/components/shell/Shell";
import { Button, PageHeader, SampleNote, cx } from "@/components/ui";
import { eur } from "@/components/viz/Charts";
import { STAGES, type Deal, type StageId } from "@/lib/sample/crm";
import { ago, uid, useStore } from "@/lib/store";

const SOURCES: Deal["source"][] = ["Website", "Demo request", "Workshop enquiry", "Book purchase", "Referral", "Partnership"];
const input = "rounded-xl border border-line bg-card px-3.5 py-2 text-[14px] focus:border-teal focus:outline-none";

function Pipeline() {
  const { state, setCrm } = useStore();
  const { deals, orgs } = state.crm;
  const [drag, setDrag] = useState<string | null>(null);
  const [over, setOver] = useState<StageId | null>(null);
  const [adding, setAdding] = useState(false);
  const [nf, setNf] = useState({ title: "", orgName: "", contact: "", source: "Website" as Deal["source"], value: "" });
  const orgName = (d: Deal) => orgs.find((o) => o.id === d.org)?.name ?? d.orgName ?? "—";

  const move = (id: string, stage: StageId) =>
    setCrm((c) => ({ ...c, deals: c.deals.map((d) => (d.id === id && d.stage !== stage ? { ...d, stage, updated: new Date().toISOString() } : d)) }));

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nf.title.trim()) return;
    setCrm((c) => ({
      ...c,
      deals: [{ id: uid(), title: nf.title.trim(), orgName: nf.orgName.trim() || "—", contact: nf.contact.trim() || "—", source: nf.source, value: Math.max(0, Number(nf.value) || 0), stage: "new", next: "First reply", updated: new Date().toISOString() }, ...c.deals],
    }));
    setNf({ title: "", orgName: "", contact: "", source: "Website", value: "" });
    setAdding(false);
  };

  const open = deals.filter((d) => d.stage !== "won" && d.stage !== "lost");

  return (
    <div>
      <PageHeader kicker="CRM" title="Pipeline" lead={`${open.length} open opportunities worth ${eur(open.reduce((n, d) => n + d.value, 0))}. Drag a card to move it, or use the stage menu on the card.`}>
        <SampleNote />
        <Button size="sm" onClick={() => setAdding((a) => !a)}><Plus size={15} /> New lead</Button>
      </PageHeader>

      {adding && (
        <form onSubmit={add} className="mb-5 grid gap-3 rounded-3xl border border-teal/40 bg-card p-5 md:grid-cols-[1.6fr_1fr_1fr_auto_110px_auto]">
          <input className={input} placeholder="What is the opportunity?" aria-label="Opportunity" value={nf.title} onChange={(e) => setNf({ ...nf, title: e.target.value })} required />
          <input className={input} placeholder="Organisation" aria-label="Organisation" value={nf.orgName} onChange={(e) => setNf({ ...nf, orgName: e.target.value })} />
          <input className={input} placeholder="Contact person" aria-label="Contact person" value={nf.contact} onChange={(e) => setNf({ ...nf, contact: e.target.value })} />
          <select className={input} aria-label="Lead source" value={nf.source} onChange={(e) => setNf({ ...nf, source: e.target.value as Deal["source"] })}>{SOURCES.map((s) => <option key={s}>{s}</option>)}</select>
          <input className={input} type="number" min="0" placeholder="Value €" aria-label="Value in euros" value={nf.value} onChange={(e) => setNf({ ...nf, value: e.target.value })} />
          <Button type="submit" size="sm">Add</Button>
        </form>
      )}

      <div className="-mx-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8">
        <div className="flex min-w-max gap-3">
          {STAGES.map((s) => {
            const col = deals.filter((d) => d.stage === s.id).sort((a, b) => b.updated.localeCompare(a.updated));
            const closed = s.id === "won" || s.id === "lost";
            return (
              <section
                key={s.id}
                aria-label={s.name}
                onDragOver={(e) => { e.preventDefault(); setOver(s.id); }}
                onDragLeave={() => setOver((o) => (o === s.id ? null : o))}
                onDrop={(e) => { e.preventDefault(); const id = e.dataTransfer.getData("text/plain") || drag; if (id) move(id, s.id); setDrag(null); setOver(null); }}
                className={cx("flex w-[264px] shrink-0 flex-col rounded-3xl p-2.5 transition-colors", over === s.id ? "bg-teal-soft" : closed ? "bg-sand/40" : "bg-sand/80")}
              >
                <header className="flex items-baseline justify-between px-2.5 pb-2 pt-1.5">
                  <h2 className="text-[12px] font-bold uppercase tracking-[0.14em]">{s.name} <span className="ml-1 text-mist">{col.length}</span></h2>
                  <span className="text-[12px] tabular-nums text-mist">{eur(col.reduce((n, d) => n + d.value, 0))}</span>
                </header>
                <ul className="grid min-h-[80px] gap-2">
                  {col.map((d) => (
                    <li
                      key={d.id}
                      draggable
                      onDragStart={(e) => { e.dataTransfer.setData("text/plain", d.id); e.dataTransfer.effectAllowed = "move"; setDrag(d.id); }}
                      onDragEnd={() => { setDrag(null); setOver(null); }}
                      className={cx("cursor-grab rounded-2xl border border-line bg-card p-3.5 shadow-soft transition-opacity active:cursor-grabbing", drag === d.id && "opacity-40", s.id === "lost" && "opacity-70")}
                    >
                      <div className="flex items-start gap-1.5">
                        <GripVertical size={14} className="mt-0.5 shrink-0 text-ink/25" />
                        <p className="text-[14px] font-semibold leading-snug">{d.title}</p>
                      </div>
                      <p className="mt-1.5 pl-5 text-[12.5px] leading-snug text-mist">{orgName(d)} · {d.contact}</p>
                      <div className="mt-2.5 flex items-center justify-between pl-5 text-[12.5px]">
                        <span className="font-semibold tabular-nums">{d.value ? eur(d.value) : "—"}</span>
                        <span className="text-mist">{d.source}</span>
                      </div>
                      <p className="mt-2 border-t border-line pl-5 pt-2 text-[12.5px]"><span className="text-mist">Next:</span> {d.next}</p>
                      <div className="mt-2 flex items-center justify-between gap-2 pl-5">
                        <span className="text-[11.5px] text-mist">{ago(d.updated)}</span>
                        <select value={d.stage} onChange={(e) => move(d.id, e.target.value as StageId)} aria-label={`Move “${d.title}” to stage`} className="rounded-lg border border-line bg-paper px-1.5 py-0.5 text-[12px]">
                          {STAGES.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                        </select>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
      <p className="text-[13px] text-mist">Stages follow the default pipeline: New lead → Contacted → Qualified → Meeting → Proposal → Negotiation → Won / Lost. Custom pipelines are a later phase.</p>
    </div>
  );
}

export default gated(Pipeline);
