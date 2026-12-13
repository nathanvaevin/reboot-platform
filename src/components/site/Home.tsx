"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import { Button, Kicker, Whisper, cx } from "@/components/ui";
import { EngineSystem } from "@/components/viz/EngineSystem";
import { CompassViz } from "@/components/viz/CompassViz";
import { CircleRing } from "@/components/viz/CircleRing";
import {
  COMPASS_PARTS,
  ENGINE_BY_ID,
  ENGINE_LINKS,
  OUTCOMES,
  PILLARS,
  type CompassPartId,
  type EngineId,
  type PillarId,
} from "@/lib/content/framework";
import { STAGES, type StageId } from "@/lib/content/circle";
import { AUDIENCES } from "@/lib/content/site";

const rise = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const },
};

/* ------------------------------------------------------------------ hero */

const VERDICTS: { verdict: string; stage: StageId; move: string; line: string }[] = [
  { verdict: "I am lazy.", stage: "notice", move: "Notice", line: "What actually happened? Describe it. Don't explain it." },
  { verdict: "I have no discipline.", stage: "guess", move: "Best Guess", line: "Maybe I switch away when I cannot see what to do next." },
  { verdict: "I am bad at planning.", stage: "try", move: "Try something", line: "Before switching away, write down one concrete next step — even if it is tiny." },
  { verdict: "I am just not motivated enough.", stage: "learn", move: "Learn", line: "What did reality say? What really surprised me?" },
];

export function Hero() {
  const [open, setOpen] = useState<number[]>([]);
  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  const all = open.length === VERDICTS.length;

  return (
    <section className="relative overflow-hidden">
      <div className="paper-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full border border-ink/[0.07]" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[380px] w-[380px] rounded-full border border-ink/[0.07]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28 lg:pt-24">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Kicker>A Student Operating System · by Koen Klokgieters</Kicker>
          </motion.div>
          <motion.h1
            className="display mt-6 text-[clamp(2.9rem,7.2vw,6rem)]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
          >
            You are not a problem <span className="italic">to solve.</span>
          </motion.h1>
          <motion.p
            className="display-sm mt-6 text-[clamp(1.4rem,2.6vw,2rem)] text-teal-deep"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            You are <span className="marker">learning how you operate.</span>
          </motion.p>
          <motion.p
            className="mt-7 max-w-xl text-[17px] leading-relaxed text-mist"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            REBOOT helps students and young professionals understand who they are, how they operate and what their
            system produces — and then keep redesigning it. Not a perfect system to copy. A way of learning how your
            own one works.
          </motion.p>
          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.65 }}
          >
            <Button href="/start" size="lg">
              Get started <ArrowRight size={17} />
            </Button>
            <Button href="#system" size="lg" variant="outline">
              Explore the system
            </Button>
          </motion.div>
        </div>

        {/* interactive: a verdict becomes a move */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <div className="rounded-[2rem] border border-line bg-card p-6 shadow-lift sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[13px] font-semibold text-mist">
                It is tempting to turn a hard moment into a conclusion about yourself.
              </p>
              {open.length > 0 && (
                <button onClick={() => setOpen([])} className="shrink-0 rounded-full p-1.5 text-mist hover:bg-sand" aria-label="Reset">
                  <RotateCcw size={15} />
                </button>
              )}
            </div>
            <ul className="mt-5 grid gap-2.5">
              {VERDICTS.map((v, i) => {
                const on = open.includes(i);
                const st = STAGES.find((s) => s.id === v.stage)!;
                return (
                  <li key={v.verdict}>
                    <button
                      onClick={() => toggle(i)}
                      aria-expanded={on}
                      className={cx(
                        "group w-full rounded-2xl border px-5 py-4 text-left transition-all duration-300",
                        on ? "border-teal/30 bg-teal-soft/50" : "border-line bg-paper hover:border-ink/30 hover:shadow-soft",
                      )}
                    >
                      <span className="flex items-baseline justify-between gap-4">
                        <span className={cx("display-sm relative text-[1.35rem] transition-colors duration-500", on && "text-ink/35")}>
                          “{v.verdict}”
                          <motion.span
                            className="absolute left-0 top-1/2 h-[2px] bg-ink/45"
                            initial={false}
                            animate={{ width: on ? "100%" : "0%" }}
                            transition={{ duration: 0.45 }}
                          />
                        </span>
                        {!on && (
                          <span className="hand shrink-0 text-teal opacity-0 transition-opacity group-hover:opacity-100">look closer →</span>
                        )}
                      </span>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.span
                            className="block overflow-hidden"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4 }}
                          >
                            <span className="mt-3 flex items-start gap-3">
                              <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: st.color }} />
                              <span>
                                <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-teal-deep">{v.move}</span>
                                <span className="mt-0.5 block text-[15.5px] leading-snug text-ink">{v.line}</span>
                              </span>
                            </span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 min-h-[3.2rem]">
              <AnimatePresence mode="wait">
                {all ? (
                  <motion.p key="done" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="hand text-[1.55rem] text-teal-deep">
                    Notice something. Try something. Learn something.
                  </motion.p>
                ) : (
                  <motion.p key="ask" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm leading-relaxed text-mist">
                    REBOOT starts somewhere else. Instead of asking what is wrong with you, it asks:{" "}
                    <span className="font-semibold text-ink">what is happening — and what could you learn from it?</span>{" "}
                    Tap a verdict.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
          <p className="hand absolute -bottom-9 right-4 rotate-[-3deg] text-ink/60">Sam could be anyone.</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ philosophy */

const CAUSES = ["uncertainty", "overload", "boredom", "fear of getting it wrong", "low energy", "a distracting environment", "something else entirely"];

export function Philosophy() {
  return (
    <section id="philosophy" className="scroll-mt-16 bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
        <motion.div {...rise}>
          <Kicker className="!text-sun">This works differently</Kicker>
          <h2 className="display mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)]">
            Most advice starts with an answer.
          </h2>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-paper/70">
            Make a better plan. Build a habit. Remove distractions. Wake up earlier. Sometimes that advice helps.
            Sometimes it does not. The problem is that the same behaviour can have very different causes.
          </p>
          <p className="mt-8 text-sm text-paper/50">Procrastination can come from</p>
          <ul className="mt-3 flex max-w-lg flex-wrap gap-2">
            {CAUSES.map((c, i) => (
              <motion.li
                key={c}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.07 }}
                className="rounded-full border border-paper/20 px-3.5 py-1.5 text-sm text-paper/85"
              >
                {c}
              </motion.li>
            ))}
          </ul>
        </motion.div>
        <motion.div {...rise} className="flex flex-col justify-center">
          <p className="display-sm text-[clamp(1.5rem,2.6vw,2.1rem)] leading-snug">
            So REBOOT does not begin by fixing. <span className="text-sun">It begins by noticing.</span> Then you make
            a Best Guess, try something small, let reality answer, and learn from what happens.
          </p>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-paper/15 sm:grid-cols-3">
            {["Notice something.", "Try something.", "Learn something."].map((t) => (
              <p key={t} className="bg-ink px-5 py-6 text-[13px] font-bold uppercase tracking-[0.16em] text-paper/90">
                {t}
              </p>
            ))}
          </div>
          <p className="hand mt-8 text-sun">You don't need more motivation. You need a better operating system.</p>
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- three pillars */

const PILLAR_COLOR: Record<PillarId, string> = { who: "var(--color-who)", how: "var(--color-how)", create: "var(--color-create)" };

export function Pillars() {
  const [tab, setTab] = useState<PillarId>("who");
  const [part, setPart] = useState<CompassPartId>("values");
  const [eng, setEng] = useState<EngineId | null>("energy");
  const p = PILLARS.find((x) => x.id === tab)!;
  const cp = COMPASS_PARTS.find((x) => x.id === part)!;

  return (
    <section id="system" className="scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <motion.div {...rise} className="max-w-3xl">
          <Kicker>The Student Operating System</Kicker>
          <h2 className="display mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)]">One continuous argument, built in three parts.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-mist">
            You can't build an effective system on top of values you never examined, aimed at a direction you never
            chose. That's like optimising a car's engine without checking which direction it's pointed.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-3 md:grid-cols-3" role="tablist" aria-label="The three parts">
          {PILLARS.map((x, i) => {
            const on = x.id === tab;
            return (
              <button
                key={x.id}
                role="tab"
                aria-selected={on}
                onClick={() => setTab(x.id)}
                className={cx(
                  "relative rounded-3xl border p-6 text-left transition-all duration-300",
                  on ? "border-transparent bg-ink text-paper shadow-lift" : "border-line bg-card hover:border-ink/30",
                )}
              >
                <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: on ? "#f7f4ed" : PILLAR_COLOR[x.id] }}>
                  <span className="h-2 w-2 rounded-full" style={{ background: PILLAR_COLOR[x.id] }} />
                  {x.part} · {x.short}
                </span>
                <span className="display mt-3 block text-[2rem]">{x.question}</span>
                {i < 2 && <ArrowRight className="absolute -right-[18px] top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-paper p-1 text-ink/40 md:block" size={24} />}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="mt-4 grid items-center gap-10 rounded-[2rem] border border-line bg-card p-7 sm:p-10 lg:grid-cols-2"
          >
            <div>
              <p className="display-sm text-[1.7rem] leading-snug">{p.lead}</p>
              <p className="mt-5 text-[16px] leading-relaxed text-mist">{p.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.holds.map((h) => (
                  <li key={h} className="rounded-full bg-sand px-3 py-1 text-[13px] font-semibold text-ink/75">
                    {h}
                  </li>
                ))}
              </ul>
              <p className="hand mt-7" style={{ color: PILLAR_COLOR[tab] }}>
                {p.note}
              </p>
            </div>

            <div className="min-h-[340px]">
              {tab === "who" && (
                <div className="grid items-center gap-4 sm:grid-cols-[1fr_1fr]">
                  <CompassViz
                    filled={{ values: true, character: true, lifestyle: true, principles: true }}
                    active={part}
                    onSelect={setPart}
                    className="mx-auto w-full max-w-[300px]"
                  />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-who">{cp.name}</p>
                    <p className="display-sm mt-2 text-[1.35rem]">{cp.question}</p>
                    <p className="mt-3 text-sm leading-relaxed text-mist">{cp.test}</p>
                    <p className="mt-4 text-xs text-mist/80">Turn the compass: tap a direction.</p>
                  </div>
                </div>
              )}
              {tab === "how" && (
                <div className="grid items-center gap-2 sm:grid-cols-[1.15fr_0.85fr]">
                  <EngineSystem selected={eng} onSelect={setEng} className="mx-auto w-full max-w-[360px]" />
                  <div>
                    {eng ? (
                      <>
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-how">Engine · {ENGINE_BY_ID[eng].name}</p>
                        <p className="display-sm mt-2 text-[1.35rem]">{ENGINE_BY_ID[eng].question}</p>
                      </>
                    ) : (
                      <p className="display-sm text-[1.35rem]">None of these engines work in isolation.</p>
                    )}
                    <Link href="#engines" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-deep hover:underline">
                      Open the engine room <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              )}
              {tab === "create" && (
                <div>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {OUTCOMES.map((o) => (
                      <li key={o.id} className="rounded-2xl border border-line bg-paper p-4">
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-ink">{o.name}</p>
                        <p className="mt-1.5 text-[14.5px] font-medium leading-snug">{o.question}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 rounded-2xl bg-ink p-5 text-paper">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sun">Personal Growth</p>
                    <p className="mt-1.5 text-[15px] leading-snug">
                      The four outcomes are what you can measure today. Personal Growth is the trajectory they trace over time.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="mt-6 flex items-center justify-center gap-2 text-center text-sm text-mist">
          <RotateCcw size={14} /> Then the whole cycle begins again — on slightly higher ground than before.
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- engine room */

export function EngineRoom() {
  const [sel, setSel] = useState<EngineId | null>("energy");
  const [rip, setRip] = useState(false);
  const e = sel ? ENGINE_BY_ID[sel] : null;
  const feeds = sel ? ENGINE_LINKS.filter((l) => l.from === sel) : [];
  const fedBy = sel ? ENGINE_LINKS.filter((l) => l.to === sel) : [];
  // Collapse repeated "feeds every engine" sentences into one line.
  const group = (ls: typeof feeds, key: "to" | "from") => {
    const m = new Map<string, EngineId[]>();
    ls.forEach((l) => m.set(l.why, [...(m.get(l.why) ?? []), l[key]]));
    return [...m.entries()];
  };

  return (
    <section id="engines" className="scroll-mt-16 border-y border-line bg-sand/60">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <motion.div {...rise} className="max-w-3xl">
          <Kicker>Part 2 · The engine room</Kicker>
          <h2 className="display mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)]">You are not your habits.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-mist">
            Your procrastination, your stress, your distraction are outputs — things your system produces, not things
            you fundamentally are. You're the architect of the system that produces them. And architects, unlike
            outputs, get to redesign.
          </p>
        </motion.div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-line bg-card p-4 shadow-soft sm:p-8">
            <EngineSystem selected={sel} onSelect={setSel} showRipple={rip} className="mx-auto w-full max-w-[560px]" />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 px-2 text-xs text-mist">
              <span className="flex items-center gap-4">
                <span className="flex items-center gap-1.5"><i className="h-[2px] w-5 bg-teal" /> feeds into</span>
                <span className="flex items-center gap-1.5"><i className="h-[2px] w-5 bg-amber" /> is fed by</span>
              </span>
              <label className="flex cursor-pointer items-center gap-2 font-semibold text-ink/70">
                <input type="checkbox" checked={rip} onChange={(ev) => setRip(ev.target.checked)} className="accent-[var(--color-teal)]" />
                Trace the knock-on
              </label>
            </div>
          </div>

          <div className="lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              {e ? (
                <motion.div key={e.id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">Chapter {e.chapter} · Engine {e.name}</p>
                  <h3 className="display mt-3 text-[2.3rem]">{e.question}</h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-ink/80">{e.lead}</p>
                  <Whisper className="mt-4">{e.insight}</Whisper>

                  {feeds.length > 0 && (
                    <div className="mt-7">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-deep">When this engine changes</p>
                      <ul className="mt-2 grid gap-2">
                        {group(feeds, "to").map(([why, ids]) => (
                          <li key={why} className="rounded-2xl border border-line bg-card p-4">
                            <p className="flex flex-wrap gap-1.5">
                              {ids.map((id) => (
                                <button key={id} onClick={() => setSel(id)} className="rounded-full bg-teal-soft px-2.5 py-0.5 text-[12px] font-bold text-teal-deep hover:bg-teal hover:text-paper">
                                  → {ENGINE_BY_ID[id].name}
                                </button>
                              ))}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-ink/75">{why}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {fedBy.length > 0 && (
                    <p className="mt-5 text-sm text-mist">
                      Shaped by{" "}
                      {[...new Set(fedBy.map((l) => l.from))].map((id, i, arr) => (
                        <span key={id}>
                          <button onClick={() => setSel(id)} className="font-semibold text-amber-ink hover:underline">
                            {ENGINE_BY_ID[id].name}
                          </button>
                          {i < arr.length - 1 ? ", " : "."}
                        </span>
                      ))}
                    </p>
                  )}
                </motion.div>
              ) : (
                <motion.div key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <h3 className="display text-[2.3rem]">None of these engines work in isolation.</h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-ink/80">
                    Weak Energy quietly wrecks Focus. Bad Decisions overload Execution before it's had a chance to
                    start. Habits either support every other engine automatically or silently sabotage all of them at
                    once. You can't fix one engine by staring at it in isolation — you have to understand how it's
                    wired to the rest.
                  </p>
                  <p className="mt-5 text-sm text-mist">Select an engine to see its wiring.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ learning circle */

const SAM: Record<StageId, { quote: string; rule: string }> = {
  notice: {
    quote: "Sam had an assignment open, read the instructions again, opened a messaging tab and spent the next twenty minutes answering messages.",
    rule: "Describe it. Don't explain it. That is different from writing: “Sam is lazy.”",
  },
  guess: {
    quote: "“Maybe I switch away when I cannot see what to do next.”",
    rule: "A guess is not a diagnosis. It is something you can test.",
  },
  try: {
    quote: "Before switching away from an unclear task, Sam's next move will be to write down one concrete next step — even if it is tiny.",
    rule: "Do not design a new life. Design a small move. Then close the book: reality gets the next move.",
  },
  learn: {
    quote: "Reality may confirm your Best Guess, partly confirm it, or completely disagree with it.",
    rule: "All three outcomes are useful. Surprise shows you where reality differed from your assumptions.",
  },
  reboot: {
    quote: "Keep. Change. Explore. Let go.",
    rule: "You don't Reboot because you failed. You Reboot because you learned.",
  },
};
const LADDER = [
  { name: "Guided", line: "Walks with you.", rails: 4 },
  { name: "Independent", line: "Mostly asks.", rails: 2 },
  { name: "Accelerated", line: "Only the essential questions.", rails: 1 },
  { name: "Internalised", line: "No worksheet at all.", rails: 0 },
];

export function CircleSection() {
  const [stage, setStage] = useState<StageId>("notice");
  const s = STAGES.find((x) => x.id === stage)!;
  return (
    <section id="circle" className="scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <motion.div {...rise} className="max-w-3xl">
          <Kicker>The Learning Circle</Kicker>
          <h2 className="display mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)]">Thinking is useful — until reality gets a turn.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-mist">
            Learning how you operate is not a one-off exercise. It is something you get better at through use. The
            Learning Circle is the movement you repeat.
          </p>
        </motion.div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2">
          <CircleRing stage={stage} onSelect={setStage} className="mx-auto w-full max-w-[520px]" />
          <div>
            <div className="flex flex-wrap gap-2">
              {STAGES.map((x) => (
                <button
                  key={x.id}
                  onClick={() => setStage(x.id)}
                  className={cx(
                    "rounded-full border px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors",
                    x.id === stage ? "border-ink bg-ink text-paper" : "border-line text-ink/60 hover:border-ink/40",
                  )}
                >
                  {x.name}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={stage} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="mt-7">
                <p className="text-sm font-semibold text-mist">{s.ask}</p>
                <p className="display-sm mt-3 text-[1.65rem] leading-snug">{SAM[stage].quote}</p>
                <Whisper className="mt-5">{SAM[stage].rule}</Whisper>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* the support disappears */}
        <motion.div {...rise} className="mt-20 rounded-[2rem] bg-ink p-7 text-paper sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Kicker className="!text-sun">The support disappears</Kicker>
              <p className="display mt-4 text-[clamp(1.8rem,3.4vw,2.8rem)]">
                The goal isn't to fill in fewer boxes. The goal is to need fewer boxes.
              </p>
              <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-paper/65">
                REBOOT deliberately gives you less help as you go. Not because the later Circles matter less — because
                you are learning the moves. First build the capability. Then accelerate it.
              </p>
            </div>
            <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {LADDER.map((l, i) => (
                <li key={l.name} className="flex flex-col justify-between rounded-2xl border border-paper/15 p-4">
                  <div className="flex h-20 items-end gap-1.5" aria-hidden>
                    {Array.from({ length: 4 }, (_, k) => (
                      <motion.span
                        key={k}
                        className="w-full rounded-t bg-paper"
                        initial={{ height: 0, opacity: 0 }}
                        whileInView={{ height: k < l.rails ? `${50 + k * 12}%` : "6%", opacity: k < l.rails ? 0.85 : 0.15 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.15 + k * 0.05, duration: 0.6 }}
                      />
                    ))}
                  </div>
                  <div className="mt-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sun">{l.name}</p>
                    <p className="mt-1 text-[13.5px] leading-snug text-paper/70">{l.line}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------------------- audiences, author, close */

export function Audiences() {
  return (
    <section className="border-t border-line bg-sand/60">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <motion.div {...rise} className="max-w-2xl">
          <Kicker>Who it's for</Kicker>
          <h2 className="display mt-5 text-[clamp(2rem,4vw,3.2rem)]">No one reaches the finish line alone.</h2>
        </motion.div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a, i) => (
            <motion.div key={a.id} {...rise} transition={{ ...rise.transition, delay: i * 0.08 }}>
              <Link href={`/for/${a.id}`} className="group flex h-full flex-col justify-between rounded-3xl border border-line bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lift">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">{a.name}</p>
                  <p className="display-sm mt-3 text-[1.3rem] leading-snug">{a.headline}</p>
                </div>
                <span className="mt-8 flex items-center gap-1 text-sm font-semibold text-ink/70 group-hover:text-ink">
                  Read more <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Author() {
  return (
    <section>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:py-32">
        <motion.blockquote {...rise}>
          <p className="display text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.12]">
            “The students who thrive are rarely the most talented. They are the ones with better habits, better
            systems and stronger support networks.”
          </p>
          <footer className="mt-7 flex items-center gap-4">
            <span className="h-px w-10 bg-ink/30" />
            <span className="text-sm font-semibold">Koen Klokgieters</span>
            <span className="text-sm text-mist">Author of REBOOT · InnoPlot Academy</span>
          </footer>
        </motion.blockquote>
        <motion.div {...rise} className="flex flex-col justify-end">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">One simple principle</p>
          <p className="display mt-3 text-[2.4rem]">Learn. Earn. Return.</p>
          <p className="mt-4 text-[15.5px] leading-relaxed text-mist">
            Keep learning. Use what you learn to build something meaningful. Then give your knowledge and experience
            back to the next generation.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button href="/about" variant="outline" size="sm">About Koen</Button>
            <Button href="/books" variant="outline" size="sm">Books and resources</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="px-5 pb-24 sm:px-8">
      <motion.div {...rise} className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-teal-deep px-7 py-20 text-center text-paper sm:px-12">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full border border-paper/15" />
        <div className="pointer-events-none absolute -bottom-32 -right-16 h-96 w-96 rounded-full border border-paper/15" />
        <p className="hand text-sun">Let's start with the first question.</p>
        <h2 className="display mx-auto mt-4 max-w-3xl text-[clamp(2.4rem,6vw,4.6rem)]">Who are you, really?</h2>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href="/start" variant="sun" size="lg">
            Get started <ArrowRight size={17} />
          </Button>
          <Button href="/for/institutions" variant="paper" size="lg">For institutions</Button>
        </div>
      </motion.div>
    </section>
  );
}
