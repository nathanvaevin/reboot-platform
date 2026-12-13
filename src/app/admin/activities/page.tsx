"use client";

import { useState } from "react";
import { Check, Plus, Trash2 } from "lucide-react";
import { gated } from "@/components/shell/Shell";
import { Button, PageHeader, Pill, SampleNote, cx } from "@/components/ui";
import type { Task } from "@/lib/sample/crm";
import { fmtDate, uid, useStore } from "@/lib/store";

const input = "rounded-xl border border-line bg-card px-3.5 py-2 text-[14px] focus:border-teal focus:outline-none";

function Activities() {
  const { state, setCrm } = useStore();
  const tasks = state.crm.tasks;
  const now = new Date().toISOString();
  const [nf, setNf] = useState({ title: "", kind: "Follow-up" as Task["kind"], due: now.slice(0, 10), owner: "Koen", about: "" });

  const toggle = (id: string) => setCrm((c) => ({ ...c, tasks: c.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) }));
  const remove = (id: string) => setCrm((c) => ({ ...c, tasks: c.tasks.filter((t) => t.id !== id) }));
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nf.title.trim()) return;
    setCrm((c) => ({ ...c, tasks: [{ id: uid(), title: nf.title.trim(), kind: nf.kind, due: new Date(`${nf.due}T12:00:00`).toISOString(), owner: nf.owner.trim() || "Team", about: nf.about.trim() || undefined, done: false }, ...c.tasks] }));
    setNf({ ...nf, title: "", about: "" });
  };

  const openTasks = tasks.filter((t) => !t.done).sort((a, b) => a.due.localeCompare(b.due));
  const groups = [
    { name: "Overdue", items: openTasks.filter((t) => t.due < now), tone: "rose" as const },
    { name: "Coming up", items: openTasks.filter((t) => t.due >= now), tone: "teal" as const },
    { name: "Done", items: tasks.filter((t) => t.done), tone: "neutral" as const },
  ];

  return (
    <div>
      <PageHeader kicker="Activity management" title="Activities" lead="Tasks, follow-ups and meetings across contacts, organisations and opportunities.">
        <SampleNote />
      </PageHeader>

      <form onSubmit={add} className="mb-8 grid gap-3 rounded-3xl border border-line bg-card p-5 shadow-soft md:grid-cols-[1.8fr_auto_auto_110px_1fr_auto]">
        <input className={input} placeholder="What needs to happen?" aria-label="Activity" value={nf.title} onChange={(e) => setNf({ ...nf, title: e.target.value })} required />
        <select className={input} aria-label="Kind" value={nf.kind} onChange={(e) => setNf({ ...nf, kind: e.target.value as Task["kind"] })}><option>Follow-up</option><option>Meeting</option><option>Task</option></select>
        <input className={input} type="date" aria-label="Due date" value={nf.due} onChange={(e) => setNf({ ...nf, due: e.target.value })} />
        <input className={input} placeholder="Owner" aria-label="Owner" value={nf.owner} onChange={(e) => setNf({ ...nf, owner: e.target.value })} />
        <input className={input} placeholder="About (organisation or contact)" aria-label="About" value={nf.about} onChange={(e) => setNf({ ...nf, about: e.target.value })} />
        <Button type="submit" size="sm"><Plus size={15} /> Add</Button>
      </form>

      <div className="grid gap-8">
        {groups.map((g) => (
          <section key={g.name}>
            <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-mist">{g.name} <Pill tone={g.tone}>{g.items.length}</Pill></h2>
            <ul className="mt-3 grid gap-2">
              {g.items.length === 0 && <li className="text-[14px] text-mist">Nothing here.</li>}
              {g.items.map((t) => (
                <li key={t.id} className="flex items-center gap-4 rounded-2xl border border-line bg-card px-4 py-3">
                  <button onClick={() => toggle(t.id)} role="checkbox" aria-checked={t.done} aria-label={`Mark “${t.title}” ${t.done ? "not done" : "done"}`} className={cx("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors", t.done ? "border-teal bg-teal text-paper" : "border-ink/40 hover:border-teal")}>
                    {t.done && <Check size={12} strokeWidth={3.5} />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className={cx("text-[15px] font-medium", t.done && "text-mist line-through")}>{t.title}</p>
                    <p className="text-[12.5px] text-mist">{t.kind} · {t.owner}{t.about ? ` · ${t.about}` : ""}</p>
                  </div>
                  <span className={cx("shrink-0 text-[13px] tabular-nums", !t.done && t.due < now ? "font-semibold text-rose" : "text-mist")}>{fmtDate(t.due, { day: "numeric", month: "short" })}</span>
                  <button onClick={() => remove(t.id)} className="shrink-0 text-mist hover:text-rose" aria-label={`Delete “${t.title}”`}><Trash2 size={15} /></button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

export default gated(Activities);
