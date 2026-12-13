"use client";

import Link from "next/link";
import { gated } from "@/components/shell/Shell";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, DoorOpen, EyeOff, LifeBuoy, Trash2 } from "lucide-react";
import { Button, Kicker, Pill, Whisper, Write, cx } from "@/components/ui";
import { CircleRing } from "@/components/viz/CircleRing";
import { DONT_EXPERIMENT, FLOWS, KCEL, MODES, RETURN_STEP, STAGES, type Field, type Step } from "@/lib/content/circle";
import { ENGINES, type EngineId } from "@/lib/content/framework";
import { circleTakeaway, circleTitle, fmtDate, useStore, type Answer, type Circle } from "@/lib/store";

const str = (v: Answer | undefined) => (typeof v === "string" ? v : "");
const arr = (v: Answer | undefined) => (Array.isArray(v) ? v : []);
const rec = (v: Answer | undefined) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});

function CircleSessionInner() {
  const id = useSearchParams().get("id") ?? "";
  const router = useRouter();
  const { state, setMe } = useStore();
  const circle = state.me.circles.find((c) => c.id === id);
  const [help, setHelp] = useState(false);

  if (!circle)
    return (
      <div className="py-20 text-center">
        <p className="display text-3xl">This Circle isn't in this browser.</p>
        <Button href="/my/circles" className="mt-6">Back to my Learning Circles</Button>
      </div>
    );

  const flow = FLOWS[circle.mode];
  const mode = MODES.find((m) => m.id === circle.mode)!;
  const step = flow[Math.min(circle.step, flow.length - 1)];
  const patch = (p: Partial<Circle>) =>
    setMe((m) => ({
      ...m,
      circles: m.circles.map((c) => (c.id === id ? { ...c, ...p, updatedAt: new Date().toISOString() } : c)),
    }));
  const answer = (key: string, v: Answer) => patch({ a: { ...circle.a, [key]: v } });

  const last = circle.step >= flow.length - 1;
  const next = () => {
    if (step.gate) patch({ phase: "reality", step: RETURN_STEP[circle.mode] });
    else if (last) patch({ phase: "done" });
    else patch({ step: circle.step + 1 });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const back = () => patch({ step: Math.max(0, circle.step - 1) });
  const remove = () => {
    if (!confirm("Delete this Learning Circle? This cannot be undone.")) return;
    setMe((m) => ({ ...m, circles: m.circles.filter((c) => c.id !== id) }));
    router.push("/my/circles");
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link href="/my/circles" className="inline-flex items-center gap-1.5 text-sm font-medium text-mist hover:text-ink">
          <ArrowLeft size={15} /> My Learning Circles
        </Link>
        <div className="flex items-center gap-2">
          <Pill tone="ink">{mode.name} Circle</Pill>
          <span className="text-xs text-mist">started {fmtDate(circle.createdAt, { day: "numeric", month: "short" })}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_1fr]">
        {/* the rail: where am I in the Circle? */}
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <div className="rounded-3xl border border-line bg-card p-4 shadow-soft">
            <CircleRing
              stage={circle.phase === "done" ? "reboot" : circle.phase === "reality" ? "try" : step.stage}
              phase={circle.phase}
              compact
              className="mx-auto w-full max-w-[250px]"
            />
            <div className="px-2 pb-4 text-center">
              {circle.phase === "reality" ? (
                <p className="hand text-ink">reality has the next move</p>
              ) : circle.phase === "done" ? (
                <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-ink/70">Circle closed</p>
              ) : (
                <>
                  <p className="text-[12px] font-bold uppercase tracking-[0.18em]">{STAGES.find((x) => x.id === step.stage)!.name}</p>
                  <p className="text-[13px] text-mist">{STAGES.find((x) => x.id === step.stage)!.ask}</p>
                </>
              )}
            </div>
            <div className="grid gap-3 border-t border-line px-2 pb-1 pt-4 text-[13px]">
              <label className="grid gap-1">
                <span className="font-semibold text-mist">Which engine is this about?</span>
                <select
                  value={circle.engine ?? ""}
                  onChange={(e) => patch({ engine: (e.target.value || undefined) as EngineId | undefined })}
                  className="rounded-lg border border-line bg-paper px-2 py-1.5"
                >
                  <option value="">Not sure yet</option>
                  {ENGINES.map((e) => (
                    <option key={e.id} value={e.id}>{e.name}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1">
                <span className="flex items-center gap-1.5 font-semibold text-mist"><EyeOff size={13} /> What my facilitator can see</span>
                <select
                  value={circle.share}
                  onChange={(e) => patch({ share: e.target.value as Circle["share"] })}
                  className="rounded-lg border border-line bg-paper px-2 py-1.5"
                >
                  <option value="none">Only that this Circle exists</option>
                  <option value="takeaway">Also my takeaway</option>
                  <option value="full">The whole Circle</option>
                </select>
                <span className="text-[12px] leading-snug text-mist">You own what you share. The process can be shared without the content.</span>
              </label>
            </div>
          </div>
          <button onClick={() => setHelp((h) => !h)} aria-expanded={help} className="mt-3 flex w-full items-center gap-2 rounded-2xl px-4 py-2.5 text-left text-[13px] font-semibold text-mist hover:bg-sand hover:text-ink">
            <LifeBuoy size={15} /> This feels too big to experiment with
          </button>
          <AnimatePresence>
            {help && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="mt-2 rounded-3xl border border-sky/50 bg-sky-soft/60 p-5 text-[14px] leading-relaxed text-navy">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em]">{DONT_EXPERIMENT.title}</p>
                  {DONT_EXPERIMENT.body.map((b) => (
                    <p key={b} className="mt-2.5">{b}</p>
                  ))}
                  <p className="mt-3 font-bold">{DONT_EXPERIMENT.close}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </aside>

        {/* the page */}
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            {circle.phase === "reality" ? (
              <RealityGate key="reality" circle={circle} onBack={() => patch({ phase: "thinking" })} />
            ) : circle.phase === "done" ? (
              <Summary key="done" circle={circle} onReopen={() => patch({ phase: "thinking" })} onDelete={remove} />
            ) : (
              <motion.div
                key={circle.step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3 }}
              >
                <StepPage step={step} circle={circle} answer={answer} />
                <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
                  <div className="flex items-center gap-3">
                    <Button variant="ghost" onClick={back} disabled={circle.step === 0}>
                      <ArrowLeft size={16} /> Back
                    </Button>
                    <span className="text-xs text-mist">
                      {circle.step + 1} of {flow.length}
                    </span>
                  </div>
                  {step.gate ? (
                    <Button size="lg" onClick={next}>
                      <DoorOpen size={17} /> {step.gate.action}
                    </Button>
                  ) : (
                    <Button size="lg" variant={last ? "sun" : "primary"} onClick={next}>
                      {last ? (<><Check size={17} /> Close the Circle</>) : (<>Continue <ArrowRight size={17} /></>)}
                    </Button>
                  )}
                </div>
                <button onClick={remove} className="mt-6 inline-flex items-center gap-1.5 text-xs text-mist hover:text-rose">
                  <Trash2 size={13} /> Delete this Circle
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function StepPage({ step, circle, answer }: { step: Step; circle: Circle; answer: (k: string, v: Answer) => void }) {
  const stage = STAGES.find((s) => s.id === step.stage)!;
  return (
    <article>
      <div className="flex items-center gap-2.5">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: stage.color }} />
        <Kicker className="!text-ink/60">{step.kicker}</Kicker>
      </div>
      <h1 className="display mt-4 text-[clamp(2rem,4.4vw,3.2rem)]">{step.title}</h1>
      {step.intro && <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-mist">{step.intro}</p>}

      <div className="mt-8 grid max-w-2xl gap-8">
        {step.fields.map((f) => (
          <FieldView key={f.key + f.kind} field={f} circle={circle} answer={answer} />
        ))}
      </div>

      {step.whisper && <Whisper className="mt-8 max-w-2xl">{step.whisper}</Whisper>}

      {step.aside && (
        <aside className="mt-8 max-w-2xl rounded-3xl bg-sand/80 p-6">
          <p className="hand text-teal-deep">{step.aside.title}</p>
          <p className="mt-2 text-[15.5px] leading-relaxed text-ink/85">{step.aside.body}</p>
          {step.aside.after && <p className="mt-3 text-sm italic text-mist">{step.aside.after}</p>}
        </aside>
      )}

      {step.closing && <p className="display mt-10 max-w-2xl text-[1.7rem] leading-snug">{step.closing}</p>}
    </article>
  );
}

function FieldView({ field: f, circle, answer }: { field: Field; circle: Circle; answer: (k: string, v: Answer) => void }) {
  const v = circle.a[f.key];
  if (f.kind === "text")
    return (
      <div>
        <label className="display-sm block text-[1.3rem] text-ink">{f.label}</label>
        {f.hint && <p className="mt-1 text-sm text-mist">{f.hint}</p>}
        <Write value={str(v)} onChange={(t) => answer(f.key, t)} rows={f.rows ?? 1} label={f.label} />
      </div>
    );

  if (f.kind === "recall") {
    const t = str(v);
    if (!t) return null;
    return (
      <div className="rotate-[-0.6deg] rounded-2xl border border-sun/60 bg-sun-soft/70 p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">{f.label}</p>
        <p className="hand mt-1.5 text-ink">{t}</p>
      </div>
    );
  }

  if (f.kind === "checks") {
    const cur = arr(v);
    return (
      <div>
        {f.label && <p className="mb-3 text-[15px] font-semibold">{f.label}</p>}
        <ul className="grid gap-1.5 border-l-2 border-line pl-3">
          {f.options.map((o) => {
            const on = cur.includes(o);
            return (
              <li key={o}>
                <button
                  role="checkbox"
                  aria-checked={on}
                  onClick={() => answer(f.key, on ? cur.filter((x) => x !== o) : [...cur, o])}
                  className={cx("flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left text-[16px] transition-colors", on ? "bg-teal-soft/60 text-ink" : "text-ink/80 hover:bg-sand")}
                >
                  <span className={cx("mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors", on ? "border-teal bg-teal" : "border-ink/40")}>
                    {on && <Check size={11} strokeWidth={3.5} className="text-paper" />}
                  </span>
                  {o}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  if (f.kind === "choice") {
    const cur = str(v);
    return (
      <div role="radiogroup" aria-label={f.label}>
        {f.label && <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-deep">{f.label}</p>}
        <div className={cx("grid gap-2", f.options.length === 4 ? "sm:grid-cols-2" : f.options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
          {f.options.map((o) => {
            const on = cur === o.id;
            return (
              <button
                key={o.id}
                role="radio"
                aria-checked={on}
                onClick={() => answer(f.key, o.id)}
                className={cx("rounded-2xl border p-4 text-left transition-all", on ? "border-ink bg-ink text-paper shadow-soft" : "border-line bg-card hover:border-ink/40")}
              >
                <span className="block text-[13px] font-bold uppercase tracking-[0.14em]">{o.name}</span>
                {o.line && <span className={cx("mt-1 block text-[13.5px] leading-snug", on ? "text-paper/75" : "text-mist")}>{o.line}</span>}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // quad: look around the moment — Task / Me / People / Place
  const cur = rec(v);
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {f.cells.map((c) => {
        const picked = cur[c.id] ?? [];
        return (
          <div key={c.id} className="rounded-2xl bg-sand/70 p-4">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em]">{c.name}</p>
            <p className="text-[14px] text-mist">{c.line}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {c.cues.map((cue) => {
                const on = picked.includes(cue);
                return (
                  <button
                    key={cue}
                    aria-pressed={on}
                    onClick={() => answer(f.key, { ...cur, [c.id]: on ? picked.filter((x) => x !== cue) : [...picked, cue] })}
                    className={cx("rounded-full border px-2.5 py-1 text-[12.5px] font-semibold transition-colors", on ? "border-teal bg-teal text-paper" : "border-ink/20 bg-card text-ink/70 hover:border-ink/50")}
                  >
                    {cue}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function RealityGate({ circle, onBack }: { circle: Circle; onBack: () => void }) {
  const gate = FLOWS[circle.mode].find((s) => s.gate)!.gate!;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-[2rem] bg-ink px-7 py-16 text-center text-paper sm:px-12 sm:py-24"
    >
      <div className="paper-grid pointer-events-none absolute inset-0 opacity-30 invert" />
      <div className="relative">
        <h1 className="display text-[clamp(2.4rem,6vw,4.4rem)]">{gate.headline}</h1>
        <p className="mt-5 text-lg italic text-paper/70">{gate.line}</p>
        <p className="mt-2 text-[15px] font-bold">Reality gets the next move.</p>

        <div className="mx-auto mt-10 grid max-w-xl gap-3 text-left">
          {str(circle.a.couldTry) && (
            <div className="rounded-2xl border border-paper/15 p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sun">I'm trying</p>
              <p className="mt-1 text-[15.5px] leading-snug">{str(circle.a.couldTry)}</p>
            </div>
          )}
          {str(circle.a.iThink) && (
            <div className="rounded-2xl border border-paper/15 p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sun">I think…</p>
              <p className="hand mt-1 text-paper/90">{str(circle.a.iThink)}</p>
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/my" variant="paper" size="lg">Close this and go</Button>
          <Button variant="sun" size="lg" onClick={onBack}>
            Okay. I'm back <ArrowRight size={17} />
          </Button>
        </div>
        <p className="mt-5 text-xs text-paper/45">Come back when something has happened — whether you tried it, sort of tried it, or not this time.</p>
      </div>
    </motion.div>
  );
}

function Summary({ circle, onReopen, onDelete }: { circle: Circle; onReopen: () => void; onDelete: () => void }) {
  const a = circle.a;
  const k = KCEL.find((x) => x.id === str(a.kcel));
  const rows: [string, string][] = (
    [
      ["The moment", str(a.moment)],
      ["I wanted to find out", str(a.findOut)],
      ["My Best Guess", [str(a.guessWhen) && `Maybe I get stuck when ${str(a.guessWhen)}`, str(a.guessBecause) && `because ${str(a.guessBecause)}`].filter(Boolean).join(" — ")],
      ["I tried", str(a.couldTry)],
      ["I thought", str(a.iThink)],
      ["What actually happened", str(a.whatHappened)],
      ["What really surprised me", str(a.surprised)],
      ["What I know now", str(a.knowNow)],
    ] as [string, string][]
  ).filter(([, v]) => v);

  return (
    <motion.article initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <Kicker>Circle closed · {fmtDate(circle.updatedAt)}</Kicker>
      <h1 className="display mt-4 text-[clamp(1.9rem,4vw,3rem)]">{circleTitle(circle)}</h1>

      {circleTakeaway(circle) && (
        <div className="mt-7 rounded-3xl bg-ink p-7 text-paper">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sun">I'll take this with me</p>
            {k && <Pill tone="sun">{k.name}</Pill>}
          </div>
          <p className="display-sm mt-3 text-[1.6rem] leading-snug">{circleTakeaway(circle)}</p>
          {k && <p className="mt-3 text-sm text-paper/60">{k.line}</p>}
        </div>
      )}

      <dl className="mt-8 grid gap-5">
        {rows.map(([label, v]) => (
          <div key={label} className="grid gap-1 border-b border-line pb-5 sm:grid-cols-[200px_1fr]">
            <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-mist">{label}</dt>
            <dd className="text-[16px] leading-relaxed">{v}</dd>
          </div>
        ))}
      </dl>

      <p className="display mt-10 text-[1.6rem] leading-snug">You don't Reboot because you failed. You Reboot because you learned.</p>

      <div className="mt-8 rounded-3xl border border-line bg-card p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">What next?</p>
        <ul className="mt-3 grid gap-2 text-[15px]">
          <li><strong>Found something that works?</strong> Keep using it.</li>
          <li><strong>Something else you want to try?</strong> Start an Independent Circle.</li>
          <li><strong>Still not sure what's going on?</strong> Run a Guided Circle again.</li>
          <li><strong>Already know the questions?</strong> Use the Accelerated Circle.</li>
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button href="/my/circles">Start another Circle</Button>
          <Button variant="outline" onClick={onReopen}>Reopen this Circle</Button>
          <Button variant="ghost" onClick={onDelete}><Trash2 size={15} /> Delete</Button>
        </div>
      </div>
    </motion.article>
  );
}

export const CircleSession = gated(CircleSessionInner);
