"use client";

import { gated } from "@/components/shell/Shell";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bookmark, ChevronDown } from "lucide-react";
import { Button, Card, PageHeader, Pill, Whisper, Write, cx } from "@/components/ui";
import { CompassViz } from "@/components/viz/CompassViz";
import { COMPASS_PARTS, MINDSETS, type CompassPartId, type MindsetId } from "@/lib/content/framework";
import { compassFilled, fmtDate, uid, useStore, type Compass, type Verdict } from "@/lib/store";

const TABS = [
  { id: "origin", n: "Tool 1", name: "Origin Audit" },
  { id: "draft", n: "Tool 2", name: "Compass Draft" },
  { id: "cards", n: "Tool 3", name: "The Daily Choice" },
  { id: "revisit", n: "Tool 15", name: "Compass Revisit" },
] as const;
type TabId = (typeof TABS)[number]["id"];

const VERDICTS: { id: Exclude<Verdict, "">; name: string; color: string }[] = [
  { id: "mine", name: "Genuinely mine", color: "var(--color-teal)" },
  { id: "inherited", name: "Inherited", color: "var(--color-sun)" },
  { id: "mixed", name: "Genuinely mixed", color: "var(--color-sky)" },
];

const HARD = [
  "The future is genuinely uncertain.",
  "The pressure to “have it figured out” is relentless.",
  "You're pulled in more directions than any generation before you.",
  "You haven't lived long enough yet to know for certain.",
  "Committing to a direction feels like a trap.",
  "There are simply too many options.",
];

function CompassPage() {
  const [tab, setTab] = useState<TabId>("draft");
  return (
    <div>
      <PageHeader
        kicker="My Life Compass"
        title="Which direction is north for you?"
        lead="Not a five-year plan. Not a vision board. A compass doesn't tell you the exact route — it gives you something steadier than your mood that day to check against."
      />
      <div role="tablist" aria-label="Life Compass tools" className="mb-8 flex gap-1 overflow-x-auto rounded-2xl bg-sand/70 p-1.5">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cx("shrink-0 rounded-xl px-4 py-2.5 text-left transition-all sm:flex-1", tab === t.id ? "bg-card shadow-soft" : "hover:bg-card/60")}
          >
            <span className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-mist">{t.n}</span>
            <span className="block text-[14.5px] font-semibold">{t.name}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          {tab === "origin" && <OriginAudit onNext={() => setTab("draft")} />}
          {tab === "draft" && <Draft />}
          {tab === "cards" && <ThreeCards />}
          {tab === "revisit" && <Revisit />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------ Origin Audit */

function OriginAudit({ onNext }: { onNext: () => void }) {
  const { state, setMe } = useStore();
  const beliefs = state.me.beliefs;
  const edit = (id: string, p: Partial<(typeof beliefs)[number]>) =>
    setMe((m) => ({ ...m, beliefs: m.beliefs.map((b) => (b.id === id ? { ...b, ...p } : b)) }));

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_300px]">
      <div>
        <h2 className="display text-[2rem]">Where did this actually come from?</h2>
        <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-mist">
          Write down five things you believe about yourself or your life. Small or big. Don't overthink the list —
          the first five that come to mind are usually the most honest ones. Then be specific about the source. Not
          “society” — who, exactly?
        </p>
        <ol className="mt-8 grid gap-4">
          {beliefs.map((b, i) => {
            const v = VERDICTS.find((x) => x.id === b.verdict);
            return (
              <li key={b.id} className="relative rounded-3xl border border-line bg-card p-6 shadow-soft">
                <span className="absolute inset-y-6 left-0 w-1 rounded-r-full transition-colors" style={{ background: v?.color ?? "transparent" }} />
                <p className="display text-[1.5rem] text-ink/30">№{i + 1}</p>
                <Write value={b.text} onChange={(t) => edit(b.id, { text: t })} placeholder="I believe…" label={`Belief ${i + 1}`} className="!text-[1.15rem] font-medium" />
                <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.16em] text-mist">Where did this actually come from?</p>
                <Write value={b.source} onChange={(t) => edit(b.id, { source: t })} placeholder="A person, a platform, a moment…" label={`Source of belief ${i + 1}`} rows={2} />
                <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Whose belief is it?">
                  {VERDICTS.map((x) => (
                    <button
                      key={x.id}
                      role="radio"
                      aria-checked={b.verdict === x.id}
                      onClick={() => edit(b.id, { verdict: b.verdict === x.id ? "" : x.id })}
                      className={cx("flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-semibold transition-colors", b.verdict === x.id ? "border-ink bg-ink text-paper" : "border-line text-ink/70 hover:border-ink/40")}
                    >
                      <span className="h-2 w-2 rounded-full" style={{ background: x.color }} />
                      {x.name}
                    </button>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <Whisper className="max-w-md">That's step one. Knowing where a belief came from doesn't tell you whether to keep it.</Whisper>
          <Button onClick={onNext}>Which ones do I want to keep? →</Button>
        </div>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-8 lg:self-start">
        <Card className="p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">My five, so far</p>
          <div className="mt-3 flex gap-1.5" aria-hidden>
            {beliefs.map((b) => (
              <span key={b.id} className="h-2.5 flex-1 rounded-full" style={{ background: VERDICTS.find((x) => x.id === b.verdict)?.color ?? "var(--color-line)" }} />
            ))}
          </div>
          <ul className="mt-3 grid gap-1 text-[13px] text-mist">
            {VERDICTS.map((x) => (
              <li key={x.id} className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: x.color }} />{x.name}</span>
                <span className="font-semibold text-ink">{beliefs.filter((b) => b.verdict === x.id).length}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12.5px] leading-relaxed text-mist">All three are useful information. This isn't about judgement — you can't rewrite a story you haven't read yet.</p>
        </Card>
        <div className="rounded-3xl bg-ink p-5 text-paper">
          <p className="hand text-sun">The 3am test</p>
          <p className="mt-1.5 text-[14px] leading-relaxed text-paper/80">Forget what you'd say in the group chat. What do you actually think about it at 3am, alone, when there's no one to impress and nothing to prove?</p>
          <p className="hand mt-5 text-sun">The removal experiment</p>
          <p className="mt-1.5 text-[14px] leading-relaxed text-paper/80">Imagine the source disappears for a week. Would you still believe this? If the belief wobbles the moment the source is gone, it was never load-bearing. It was borrowed.</p>
        </div>
      </aside>
    </div>
  );
}

/* ----------------------------------------------------------- Compass Draft */

function Draft() {
  const { state, setMe } = useStore();
  const c = state.me.compass;
  const [active, setActive] = useState<CompassPartId | null>(null);
  const [hard, setHard] = useState(false);
  const [saved, setSaved] = useState(false);
  const filled = compassFilled(c);
  const set = (p: Partial<Compass>) => setMe((m) => ({ ...m, compass: { ...m.compass, ...p } }));
  const setWord = (i: number, w: string) => {
    const words = [...c.words] as Compass["words"];
    words[i] = w;
    set({ words });
  };
  const snapshot = () => {
    setMe((m) => ({ ...m, compassVersions: [...m.compassVersions, { id: uid(), date: new Date().toISOString(), compass: m.compass }] }));
    setSaved(true);
  };
  const jump = (id: CompassPartId) => {
    setActive(id);
    document.getElementById(`part-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const inline = "mx-1 inline-block max-w-full min-w-[9ch] border-b-2 border-teal/50 bg-transparent px-1 text-center font-semibold text-teal-deep focus:border-teal focus:outline-none";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,400px)_1fr]">
      <aside className="lg:sticky lg:top-8 lg:self-start">
        <Card className="p-5">
          <CompassViz filled={filled} active={active} onSelect={jump} className="mx-auto w-full max-w-[360px]" />
          <div className="border-t border-line px-2 pt-4 text-center">
            {c.circled >= 0 && c.words[c.circled] ? (
              <>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-mist">The word I circled</p>
                <p className="hand mt-1 text-[2rem] text-teal-deep">{c.words[c.circled]}</p>
              </>
            ) : (
              <p className="text-sm text-mist">A first draft. First drafts are allowed to be messy.</p>
            )}
          </div>
        </Card>
        <div className="mt-3 flex items-center justify-between gap-3 px-1">
          <p className="text-xs text-mist">{Object.values(filled).filter(Boolean).length} of 4 directions drafted</p>
          <Button size="sm" variant="outline" onClick={snapshot} disabled={saved}>
            <Bookmark size={14} /> {saved ? "Snapshot kept" : "Keep a snapshot"}
          </Button>
        </div>
      </aside>

      <div className="grid grid-cols-1 gap-5">
        {COMPASS_PARTS.map((p, i) => (
          <section
            key={p.id}
            id={`part-${p.id}`}
            onFocusCapture={() => setActive(p.id)}
            onMouseEnter={() => setActive(p.id)}
            className={cx("rounded-3xl border bg-card p-6 transition-all sm:p-8", active === p.id ? "border-teal/50 shadow-lift" : "border-line shadow-soft")}
          >
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">{i + 1} · {p.name}</p>
              {filled[p.id] && <Pill tone="teal">Drafted</Pill>}
            </div>
            <h2 className="display mt-3 text-[1.9rem]">{p.question}</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-mist">{p.guide}</p>

            {p.id === "values" && (
              <div className="mt-5 grid gap-5">
                <Write value={c.cause} onChange={(t) => set({ cause: t })} placeholder="One cause or issue, big or personal…" label="A cause or issue" rows={2} />
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-mist">The hollow test</p>
                  <Write value={c.hollow} onChange={(t) => set({ hollow: t })} placeholder="If I succeeded at something impressive but unrelated, would it still feel like it mattered?" label="The hollow test" rows={2} />
                </div>
              </div>
            )}
            {p.id === "character" && (
              <div className="mt-5 grid gap-5">
                <Write value={c.admired} onChange={(t) => set({ admired: t })} placeholder="Someone I admire — not envy, admire…" label="Someone I admire" rows={2} />
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-mist">Three words for who they are — then circle one</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {c.words.map((w, k) => (
                      <div key={k} className="relative">
                        <input
                          value={w}
                          onChange={(e) => setWord(k, e.target.value)}
                          placeholder={`word ${k + 1}`}
                          aria-label={`Word ${k + 1}`}
                          className={cx("w-36 rounded-full border-2 bg-transparent px-4 py-2 text-center text-[16px] font-semibold transition-all focus:outline-none", c.circled === k ? "border-sun bg-sun-soft/60" : "border-line focus:border-teal")}
                        />
                        <button
                          onClick={() => set({ circled: c.circled === k ? -1 : k })}
                          aria-pressed={c.circled === k}
                          className="mt-1 block w-full text-center text-[11.5px] font-semibold text-mist hover:text-ink"
                        >
                          {c.circled === k ? "circled" : "circle this"}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {p.id === "lifestyle" && (
              <div className="mt-5">
                <Write value={c.tuesday} onChange={(t) => set({ tuesday: t })} placeholder="An ordinary Tuesday in the life I actually want…" label="An ordinary Tuesday" rows={3} />
              </div>
            )}
            {p.id === "principles" && (
              <p className="display-sm mt-6 text-[1.4rem] leading-[2.1]">
                “Even if it cost me
                <input value={c.cost} onChange={(e) => set({ cost: e.target.value })} placeholder="money, time, being liked" aria-label="What it might cost me" className={inline} style={{ width: `${Math.max(12, c.cost.length + 2)}ch` }} />
                , I would never compromise on
                <input value={c.never} onChange={(e) => set({ never: e.target.value })} placeholder="…" aria-label="What I would never compromise on" className={inline} style={{ width: `${Math.max(12, c.never.length + 2)}ch` }} />
                .”
              </p>
            )}
            <Whisper className="mt-6">{p.test}</Whisper>
          </section>
        ))}

        <div className="rounded-3xl bg-sand/70 p-6">
          <button onClick={() => setHard((h) => !h)} aria-expanded={hard} className="flex w-full items-center justify-between text-left">
            <span className="display-sm text-[1.25rem]">Why is finding your Life Compass so hard?</span>
            <ChevronDown className={cx("transition-transform", hard && "rotate-180")} />
          </button>
          {hard && (
            <div className="mt-4">
              <p className="text-[15px] text-mist">It's not you. There are six genuine reasons why this is difficult — especially right now, and especially at your age.</p>
              <ol className="mt-3 grid gap-1.5 text-[15px]">
                {HARD.map((h, i) => (
                  <li key={h} className="flex gap-3"><span className="font-bold text-teal">{i + 1}</span>{h}</li>
                ))}
              </ol>
              <Whisper className="mt-4">None of these six reasons are excuses. They're the actual terrain you're working with.</Whisper>
            </div>
          )}
        </div>
        <p className="display px-2 text-[1.5rem] leading-snug">Knowing your direction is not the same as moving in it.</p>
      </div>
    </div>
  );
}

/* --------------------------------------------------------- The Three Cards */

function ThreeCards() {
  const { state, setMe } = useStore();
  const today = new Date().toISOString().slice(0, 10);
  const log = state.me.cards.find((c) => c.date === today);
  const [chosen, setChosen] = useState(false);
  const pick = (honest: MindsetId) =>
    setMe((m) => ({ ...m, cards: [...m.cards.filter((c) => c.date !== today), { date: today, honest }].sort((a, b) => a.date.localeCompare(b.date)) }));
  const directed = !!log && (log.honest === "director" || chosen);
  const recent = state.me.cards.slice(-14);
  const hasCompass = Object.values(compassFilled(state.me.compass)).some(Boolean);

  return (
    <div>
      <div className="max-w-2xl">
        <h2 className="display text-[2rem]">You don't build a life once. You choose it again, every single morning.</h2>
        <p className="mt-3 text-[16px] leading-relaxed text-mist">
          Most people never make this choice consciously. It happens to them, decided by whatever mood, notification,
          or thought happened to arrive first. The cards interrupt the autopilot.
        </p>
        <p className="display-sm mt-7 text-[1.35rem]">
          <span className="marker">Which one am I actually about to become today, if I don't choose otherwise?</span>
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {MINDSETS.map((m) => {
          const honest = log?.honest === m.id;
          const lit = m.id === "director" && directed;
          return (
            <motion.button
              key={m.id}
              onClick={() => { pick(m.id); setChosen(false); }}
              aria-pressed={honest}
              whileHover={{ y: -6, rotate: m.id === "victim" ? -1 : m.id === "director" ? 1 : 0 }}
              animate={{ scale: lit ? 1.03 : 1 }}
              className={cx(
                "flex min-h-[280px] flex-col rounded-3xl border-2 p-7 text-left shadow-soft transition-colors",
                lit ? "border-sun bg-ink text-paper" : honest ? "border-ink bg-card" : "border-line bg-card",
              )}
            >
              <span className="flex items-center justify-between">
                <span className={cx("text-[11px] font-bold uppercase tracking-[0.2em]", lit ? "text-sun" : "text-mist")}>Card</span>
                {honest && <Pill tone={lit ? "sun" : "ink"}>My honest start</Pill>}
              </span>
              <span className="display mt-4 text-[2.1rem]">{m.name}</span>
              <span className={cx("hand mt-3", lit ? "text-sun" : "text-teal-deep")}>“{m.line}”</span>
              <span className={cx("mt-auto pt-6 text-[14px] leading-relaxed", lit ? "text-paper/75" : "text-mist")}>{m.body}</span>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-8 min-h-[96px]">
        {!log && <p className="text-mist">Pick the card that is honestly true this morning. There is no wrong answer here.</p>}
        {log && !directed && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center gap-5">
            <p className="max-w-lg text-[16px] leading-relaxed">
              Some mornings, honestly, Victim or Follower will be the truthful starting answer. That's fine.{" "}
              <strong>The card did its job the moment it made you notice.</strong>
            </p>
            <Button variant="sun" size="lg" onClick={() => setChosen(true)}>Choose the Director on purpose</Button>
          </motion.div>
        )}
        {directed && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <p className="display-sm text-[1.4rem]">Today calls for a handful of small, deliberate steps back towards your own direction.</p>
            {!hasCompass && <Whisper className="mt-3 max-w-xl">A Director without a compass is just choosing confidently in the wrong direction. This tool works best once your Compass Draft exists.</Whisper>}
          </motion.div>
        )}
      </div>

      {recent.length > 0 && (
        <div className="mt-10 border-t border-line pt-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mist">Mornings I noticed</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {recent.map((r) => (
              <li key={r.date} className="rounded-xl border border-line bg-card px-3 py-2 text-center">
                <span className="block text-[11px] text-mist">{fmtDate(r.date, { day: "numeric", month: "short" })}</span>
                <span className="block text-[13px] font-semibold capitalize">{r.honest}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[13px] text-mist">Not a streak. Nobody becomes a Director permanently — the other two get noticed, and gently redirected, one morning at a time.</p>
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------- Compass Revisit */

const READ: { label: string; get: (c: Compass) => string }[] = [
  { label: "Core values", get: (c) => c.cause },
  { label: "Character", get: (c) => c.words.filter(Boolean).map((w, i) => (i === c.circled ? `(${w})` : w)).join(" · ") },
  { label: "Experiences and lifestyle", get: (c) => c.tuesday },
  { label: "Principles", get: (c) => (c.never ? `Even if it cost me ${c.cost || "…"}, I would never compromise on ${c.never}.` : "") },
];

function Revisit() {
  const { state, setMe } = useStore();
  const versions = state.me.compassVersions;
  const [pick, setPick] = useState(0);
  const base = versions[Math.min(pick, versions.length - 1)];
  const now = state.me.compass;

  return (
    <div>
      <div className="max-w-2xl">
        <h2 className="display text-[2rem]">Keep what still holds. Update what doesn't.</h2>
        <p className="mt-3 text-[16px] leading-relaxed text-mist">
          If the system has been working, the compass you drew is no longer describing exactly who you are. It's
          describing who you were when you drew it. That's not a flaw in the compass — it's proof the system worked.
        </p>
      </div>

      {versions.length === 0 ? (
        <Card className="mt-8 p-8 text-center">
          <p className="display-sm text-[1.4rem]">No snapshot to look back at yet.</p>
          <p className="mx-auto mt-2 max-w-md text-mist">Keep a snapshot of your Compass Draft. In six months to a year, this is where you'll hold the two side by side.</p>
        </Card>
      ) : (
        <>
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <span className="text-sm text-mist">Compare today's draft with the snapshot from</span>
            {versions.map((v, i) => (
              <button key={v.id} onClick={() => setPick(i)} className={cx("rounded-full border px-3 py-1 text-[13px] font-semibold", pick === i ? "border-ink bg-ink text-paper" : "border-line hover:border-ink/40")}>
                {fmtDate(v.date)}
              </button>
            ))}
          </div>
          <div className="mt-5 overflow-hidden rounded-3xl border border-line bg-card shadow-soft">
            <div className="grid grid-cols-[1fr_1fr] border-b border-line bg-sand/60 text-[11px] font-bold uppercase tracking-[0.18em] text-mist sm:grid-cols-[180px_1fr_1fr]">
              <span className="hidden p-4 sm:block" />
              <span className="p-4">Then · {fmtDate(base.date)}</span>
              <span className="p-4">Now</span>
            </div>
            {READ.map((r) => {
              const then = r.get(base.compass);
              const cur = r.get(now);
              const same = then.trim() === cur.trim();
              return (
                <div key={r.label} className="grid grid-cols-[1fr_1fr] border-b border-line last:border-0 sm:grid-cols-[180px_1fr_1fr]">
                  <div className="col-span-2 flex items-center gap-2 px-4 pt-4 sm:col-span-1 sm:block sm:pb-4">
                    <p className="text-[13px] font-bold">{r.label}</p>
                    <Pill tone={same ? "neutral" : "sun"} className="sm:mt-2">{same ? "Still holds" : "Has shifted"}</Pill>
                  </div>
                  <p className="p-4 text-[14.5px] leading-relaxed text-mist">{then || "—"}</p>
                  <p className="p-4 text-[14.5px] leading-relaxed">{cur || "—"}</p>
                </div>
              );
            })}
          </div>
        </>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">Set the next revisit date before you close the page</p>
          <input
            type="date"
            value={state.me.nextRevisit}
            onChange={(e) => setMe((m) => ({ ...m, nextRevisit: e.target.value }))}
            aria-label="Next revisit date"
            className="mt-3 rounded-xl border border-line bg-paper px-4 py-2.5 text-[15px]"
          />
          <p className="mt-2 text-sm text-mist">Six months or a year out. This isn't a one-off exercise.</p>
        </Card>
        <Card className="flex flex-col justify-between p-6">
          <Whisper>A compass that hasn't shifted at all after a year of real engine-work is more suspicious than one that has. Change here isn't failure — it's the system working.</Whisper>
          <Button
            className="mt-5 self-start"
            onClick={() => setMe((m) => ({ ...m, compassVersions: [...m.compassVersions, { id: uid(), date: new Date().toISOString(), compass: m.compass }] }))}
          >
            <Bookmark size={15} /> Keep today's compass as a snapshot
          </Button>
        </Card>
      </div>
    </div>
  );
}

export default gated(CompassPage);
