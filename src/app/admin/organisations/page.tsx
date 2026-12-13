"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { gated } from "@/components/shell/Shell";
import { PageHeader, Pill, SampleNote, cx } from "@/components/ui";
import { Meter, eur } from "@/components/viz/Charts";
import { STAGES, type Org } from "@/lib/sample/crm";
import { useStore } from "@/lib/store";

const TONE: Record<Org["relation"], "teal" | "sky" | "sun" | "neutral"> = { "Institutional licence": "teal", Pilot: "sky", Prospect: "sun", Partner: "neutral" };

function Organisations() {
  const { state } = useStore();
  const { orgs, contacts, deals, programmes } = state.crm;
  const [open, setOpen] = useState<string | null>("o1");
  const [rel, setRel] = useState<Org["relation"] | "All">("All");
  const list = orgs.filter((o) => rel === "All" || o.relation === rel);

  return (
    <div>
      <PageHeader kicker="CRM" title="Organisations" lead="Universities, universities of applied sciences, companies, training organisations and partners. Each organisation only ever sees its own users and programmes.">
        <SampleNote />
      </PageHeader>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {(["All", "Institutional licence", "Pilot", "Prospect", "Partner"] as const).map((r) => (
          <button key={r} onClick={() => setRel(r)} aria-pressed={rel === r} className={cx("rounded-full border px-3 py-1 text-[13px] font-semibold", rel === r ? "border-ink bg-ink text-paper" : "border-line bg-card hover:border-ink/40")}>
            {r} <span className={rel === r ? "text-paper/60" : "text-mist"}>{r === "All" ? orgs.length : orgs.filter((o) => o.relation === r).length}</span>
          </button>
        ))}
      </div>

      <ul className="grid gap-2.5">
        {list.map((o) => {
          const on = open === o.id;
          const people = contacts.filter((c) => c.org === o.id);
          const progs = programmes.filter((p) => p.org === o.id);
          const opps = deals.filter((d) => d.org === o.id);
          return (
            <li key={o.id} className="overflow-hidden rounded-3xl border border-line bg-card shadow-soft">
              <button onClick={() => setOpen(on ? null : o.id)} aria-expanded={on} className="grid w-full items-center gap-x-5 gap-y-2 px-5 py-4 text-left hover:bg-sand/40 md:grid-cols-[1.6fr_auto_1fr_auto_auto]">
                <span>
                  <span className="block text-[16px] font-semibold">{o.name}</span>
                  <span className="block text-[13px] text-mist">{o.type} · {o.city}</span>
                </span>
                <Pill tone={TONE[o.relation]}>{o.relation}</Pill>
                <span>{o.seats ? <Meter value={o.active} of={o.seats} label="seats active" /> : <span className="text-[13px] text-mist">No seats yet</span>}</span>
                <span className="text-[13px] text-mist">{people.length} contacts · {progs.length} programmes</span>
                <ChevronDown size={17} className={cx("text-mist transition-transform", on && "rotate-180")} />
              </button>
              {on && (
                <div className="grid gap-6 border-t border-line bg-sand/30 p-5 md:grid-cols-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal">Contacts</p>
                    <ul className="mt-2 grid gap-1.5 text-[14px]">
                      {people.length ? people.map((c) => <li key={c.id}><span className="font-medium">{c.name}</span><span className="block text-[12.5px] text-mist">{c.role}</span></li>) : <li className="text-mist">None yet.</li>}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal">Programmes and cohorts</p>
                    <ul className="mt-2 grid gap-1.5 text-[14px]">
                      {progs.length ? progs.map((p) => <li key={p.id}><span className="font-medium">{p.name}</span><span className="block text-[12.5px] text-mist">{p.cohort} · {p.enrolled} enrolled · {p.facilitators.join(", ")}</span></li>) : <li className="text-mist">No programmes running.</li>}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal">Opportunities</p>
                    <ul className="mt-2 grid gap-1.5 text-[14px]">
                      {opps.length ? opps.map((d) => <li key={d.id}><span className="font-medium">{d.title}</span><span className="block text-[12.5px] text-mist">{STAGES.find((s) => s.id === d.stage)!.name} · {d.value ? eur(d.value) : "no value set"}</span></li>) : <li className="text-mist">Nothing in the pipeline.</li>}
                    </ul>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default gated(Organisations);
