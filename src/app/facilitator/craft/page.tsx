"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ShieldCheck } from "lucide-react";
import { PageHeader, Whisper, cx } from "@/components/ui";
import { CircleRing } from "@/components/viz/CircleRing";
import { STAGES, type StageId } from "@/lib/content/circle";
import { FIELD_KIT, PRINCIPLES, READING, ROLES, type RoleId } from "@/lib/content/facilitator";

const POS: Record<Exclude<RoleId, "safety">, string> = {
  mirror: "left-1/2 top-[7%] -translate-x-1/2",
  challenger: "right-[4%] top-1/2 -translate-y-1/2",
  scaffold: "bottom-[7%] left-1/2 -translate-x-1/2",
  release: "left-[4%] top-1/2 -translate-y-1/2",
};

export default function CraftPage() {
  const [role, setRole] = useState<RoleId>("mirror");
  const [stage, setStage] = useState<StageId>("notice");
  const [kit, setKit] = useState(0);
  const r = ROLES.find((x) => x.id === role)!;
  const rd = READING[stage];
  const k = FIELD_KIT[kit];

  return (
    <div>
      <PageHeader
        kicker="The craft of REBOOT facilitation"
        title="Support follows need, not the calendar."
        lead="Use the least amount of support necessary for the student to make their own next move. These are prompts for your judgement. They do not replace it."
      />

      {/* the facilitator compass */}
      <section className="grid items-center gap-8 lg:grid-cols-[minmax(0,460px)_1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-[460px]">
          <button
            onClick={() => setRole("safety")}
            aria-pressed={role === "safety"}
            className={cx("absolute inset-0 rounded-full border-[10px] transition-colors", role === "safety" ? "border-sky" : "border-sky/30 hover:border-sky/60")}
            aria-label="Safety Net: always available"
          />
          <span className="pointer-events-none absolute left-1/2 top-[-4px] flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-paper px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-navy">
            <ShieldCheck size={13} /> Safety Net
          </span>
          <div className="pointer-events-none absolute inset-[13%] rounded-full border border-dashed border-ink/20" />
          <div className="pointer-events-none absolute inset-[30%] flex items-center justify-center rounded-full bg-ink p-4 text-center text-paper shadow-lift">
            <p className="display-sm text-[clamp(0.85rem,2.2vw,1.1rem)] leading-tight">What does this student need from me now?</p>
          </div>
          {(Object.keys(POS) as (keyof typeof POS)[]).map((id) => {
            const x = ROLES.find((q) => q.id === id)!;
            const on = role === id;
            return (
              <button
                key={id}
                onClick={() => setRole(id)}
                aria-pressed={on}
                className={cx("absolute w-[29%] rounded-2xl border px-2 py-3 text-center transition-all", POS[id], on ? "border-teal bg-teal text-paper shadow-lift" : "border-line bg-card hover:border-ink/40")}
              >
                <span className="block text-[12px] font-bold uppercase tracking-[0.14em]">{x.name}</span>
                <span className={cx("mt-0.5 block text-[11.5px] leading-tight", on ? "text-paper/80" : "text-mist")}>{x.line}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={role} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">{role === "safety" ? "Outside the Coaching Rhythm · always available" : role === "release" ? "The Coaching Rhythm · the essential action" : "The Coaching Rhythm"}</p>
            <h2 className="display mt-2 text-[2.6rem]">{r.name}</h2>
            <p className="display-sm mt-1 text-[1.35rem] text-teal-deep">{r.line}</p>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-ink/85">{r.body}</p>
            <ul className="mt-5 grid max-w-xl gap-1.5">
              {r.asks.map((a) => (
                <li key={a} className="rounded-xl bg-card px-4 py-2.5 text-[15.5px] italic shadow-soft">{a}</li>
              ))}
            </ul>
            <Whisper className="mt-5 max-w-xl">{r.release}</Whisper>
          </motion.div>
        </AnimatePresence>
      </section>

      <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-navy-2 text-paper sm:grid-cols-2 lg:grid-cols-4">
        {PRINCIPLES.map((p) => (
          <li key={p} className="bg-ink px-6 py-5 text-[15px] font-semibold">{p}</li>
        ))}
      </ul>

      {/* reading the learning circle */}
      <section className="mt-16">
        <h2 className="display text-[2.2rem]">Coach the learning process, not the problem.</h2>
        <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-mist">Do not ask first: how can I help solve this problem? Ask: where is this student in their Learning Circle?</p>
        <div className="mt-6 grid items-center gap-6 rounded-[2rem] border border-line bg-card p-5 shadow-soft sm:p-8 lg:grid-cols-[minmax(0,400px)_1fr]">
          <CircleRing stage={stage} onSelect={setStage} className="mx-auto w-full max-w-[400px]" />
          <AnimatePresence mode="wait">
            <motion.div key={stage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <div className="flex flex-wrap gap-1.5">
                {STAGES.map((s) => (
                  <button key={s.id} onClick={() => setStage(s.id)} className={cx("rounded-full border px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.12em]", s.id === stage ? "border-ink bg-ink text-paper" : "border-line text-ink/60 hover:border-ink/40")}>{s.name}</button>
                ))}
              </div>
              <h3 className="display mt-4 text-[1.7rem]">{rd.question}</h3>
              <dl className="mt-4 grid gap-4 text-[14.5px] sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-mist">Common blockage</dt>
                  <dd className="mt-1 font-semibold">{rd.blockage}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-mist">Likely coaching response</dt>
                  <dd className="mt-1 font-semibold text-teal-deep">{rd.role}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-mist">Listen for</dt>
                  <dd className="mt-1.5">
                    <ul className="grid gap-1">{rd.listen.map((l) => <li key={l} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />{l}</li>)}</ul>
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-mist">Ready to move when…</dt>
                  <dd className="mt-1 leading-relaxed">{rd.ready}</dd>
                </div>
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>
        <Whisper className="mt-4 max-w-2xl">Treat this as a compass, not an algorithm. Read the student before selecting the role.</Whisper>
      </section>

      {/* field kit */}
      <section className="mt-16">
        <h2 className="display text-[2.2rem]">The Facilitator Field Kit</h2>
        <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-mist">Six moments to recognise, not steps to follow. Often one well-timed question is enough.</p>
        <div className="mt-6 grid gap-4 lg:grid-cols-[320px_1fr]">
          <ol className="grid gap-1.5">
            {FIELD_KIT.map((f, i) => (
              <li key={f.n}>
                <button onClick={() => setKit(i)} aria-pressed={kit === i} className={cx("flex w-full items-baseline gap-3 rounded-2xl border px-4 py-3 text-left transition-all", kit === i ? "border-transparent bg-ink text-paper" : "border-line bg-card hover:border-ink/40")}>
                  <span className={cx("display text-[1.3rem]", kit === i ? "text-sun" : "text-ink/30")}>{f.n}</span>
                  <span>
                    <span className="block text-[14.5px] font-semibold">{f.name}</span>
                    <span className={cx("block text-[11px] font-bold uppercase tracking-[0.14em]", kit === i ? "text-paper/55" : "text-mist")}>{f.when}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <AnimatePresence mode="wait">
            <motion.div key={kit} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="rounded-[2rem] bg-sand/70 p-7 sm:p-9">
              <p className="display text-[1.9rem]">{k.name}</p>
              <p className="mt-1 text-[16px] italic text-mist">{k.line}</p>
              <ul className="mt-6 grid gap-2 border-l-2 border-ink/20 pl-4">
                {k.prompts.map((p) => <li key={p} className="text-[16px]">{p}</li>)}
              </ul>
              <p className="hand mt-7 text-teal-deep">{k.tag}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-6 text-center text-[13px] font-bold uppercase tracking-[0.16em] text-ink/60">Use what helps. Stop when the student can move. Return the work to the student.</p>
      </section>
    </div>
  );
}
