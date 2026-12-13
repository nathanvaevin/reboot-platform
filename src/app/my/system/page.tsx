"use client";

import { gated } from "@/components/shell/Shell";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Crosshair } from "lucide-react";
import { Button, Card, PageHeader, Pill, Whisper, Write, cx } from "@/components/ui";
import { ENGINE_ICONS, EngineSystem } from "@/components/viz/EngineSystem";
import { ENGINES, ENGINE_BY_ID, ENGINE_LINKS, TOOL_BY_ID, type EngineId } from "@/lib/content/framework";
import { circleHref, ago, circleTitle, useStore } from "@/lib/store";

function SystemPage() {
  const { state, setMe } = useStore();
  const me = state.me;
  const [sel, setSel] = useState<EngineId | null>(me.focusEngine ?? "energy");
  const [rip, setRip] = useState(false);

  const counts = Object.fromEntries(ENGINES.map((e) => [e.id, me.circles.filter((c) => c.engine === e.id).length])) as Record<EngineId, number>;
  const e = sel ? ENGINE_BY_ID[sel] : null;
  const tool = e ? TOOL_BY_ID[e.toolId] : null;
  const mine = sel ? me.engines[sel] ?? { reflection: "", steps: {} } : null;
  const save = (p: { reflection?: string; step?: [number, string] }) => {
    if (!sel || !mine) return;
    setMe((m) => ({
      ...m,
      engines: {
        ...m.engines,
        [sel]: {
          reflection: p.reflection ?? mine.reflection,
          steps: p.step ? { ...mine.steps, [p.step[0]]: p.step[1] } : mine.steps,
        },
      },
    }));
  };
  const out = sel ? ENGINE_LINKS.filter((l) => l.from === sel) : [];
  const grouped = [...out.reduce((m, l) => m.set(l.why, [...(m.get(l.why) ?? []), l.to]), new Map<string, EngineId[]>())];
  const into = sel ? [...new Set(ENGINE_LINKS.filter((l) => l.to === sel).map((l) => l.from))] : [];
  const circles = sel ? me.circles.filter((c) => c.engine === sel) : [];

  return (
    <div>
      <PageHeader
        kicker="My Operating System"
        title="Open the bonnet."
        lead="Eight engines, each doing a specific job, each affecting all the others. None of them are fixed personality traits. A badly configured engine is not a life sentence — it's a design problem."
      />

      <div className="grid grid-cols-1 items-start gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="xl:sticky xl:top-8">
          <Card className="p-4 sm:p-6">
            <EngineSystem selected={sel} onSelect={setSel} focus={me.focusEngine} counts={counts} showRipple={rip} className="mx-auto w-full max-w-[540px]" />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-2 pt-4 text-xs text-mist">
              <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="flex items-center gap-1.5"><i className="h-[2px] w-5 bg-teal" /> feeds into</span>
                <span className="flex items-center gap-1.5"><i className="h-[2px] w-5 bg-amber" /> is fed by</span>
                <span className="flex items-center gap-1.5"><i className="h-3 w-3 rounded-full border-2 border-dashed border-sun" /> my current focus</span>
                <span className="flex items-center gap-1.5"><i className="h-3 w-3 rounded-full bg-sun" /> my Learning Circles</span>
              </span>
              <label className="flex cursor-pointer items-center gap-2 font-semibold text-ink/70">
                <input type="checkbox" checked={rip} onChange={(ev) => setRip(ev.target.checked)} className="accent-[var(--color-teal)]" />
                Trace the knock-on
              </label>
            </div>
          </Card>
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
            {ENGINES.map((x) => {
              const Icon = ENGINE_ICONS[x.id];
              return (
                <button key={x.id} onClick={() => setSel(x.id)} className={cx("flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-semibold", sel === x.id ? "border-teal bg-teal text-paper" : "border-line bg-card text-ink/70 hover:border-ink/40")}>
                  <Icon size={13} /> {x.name}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {e && tool && mine ? (
            <motion.div key={e.id} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="grid gap-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">Chapter {e.chapter} · Engine {e.name}</p>
                  <Button
                    size="sm"
                    variant={me.focusEngine === e.id ? "sun" : "outline"}
                    onClick={() => setMe((m) => ({ ...m, focusEngine: m.focusEngine === e.id ? null : e.id }))}
                  >
                    <Crosshair size={14} /> {me.focusEngine === e.id ? "My current focus" : "Make this my focus"}
                  </Button>
                </div>
                <h2 className="display mt-3 text-[2.4rem]">{e.question}</h2>
                <p className="mt-4 text-[16px] leading-relaxed text-ink/85">{e.lead}</p>
                <Whisper className="mt-4">{e.insight}</Whisper>
              </div>

              <Card className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">The tool</p>
                  {tool.n ? <Pill>Tool {tool.n} of 15</Pill> : <Pill>Chapter tool</Pill>}
                </div>
                <h3 className="display-sm mt-2 text-[1.5rem]">{tool.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-mist">{tool.purpose}</p>
                <ol className="mt-5 grid gap-5">
                  {tool.steps.map((s, i) => (
                    <li key={i} className="grid grid-cols-[auto_1fr] gap-x-4">
                      <span className="display text-[1.4rem] leading-none text-teal/50">{i + 1}</span>
                      <div>
                        <p className="text-[15px] leading-relaxed">{s}</p>
                        <Write value={mine.steps[i] ?? ""} onChange={(t) => save({ step: [i, t] })} placeholder="My answer…" label={`${tool.name}, step ${i + 1}`} />
                      </div>
                    </li>
                  ))}
                </ol>
                {tool.note && <Whisper className="mt-5">{tool.note}</Whisper>}
              </Card>

              <Card className="p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">What I've noticed about this engine</p>
                <Write value={mine.reflection} onChange={(t) => save({ reflection: t })} placeholder="How is it currently running — often invisibly?" label="My reflection" rows={3} />
                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-mist">My Learning Circles on this engine</p>
                  {circles.length ? (
                    <ul className="mt-2 grid grid-cols-1 gap-1.5">
                      {circles.map((c) => (
                        <li key={c.id}>
                          <Link href={circleHref(c.id)} className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-sand">
                            <span className="min-w-0 truncate text-[14.5px] font-medium">{circleTitle(c)}</span>
                            <span className="flex shrink-0 items-center gap-2 text-xs text-mist">
                              {c.phase === "reality" ? <Pill tone="ink">In reality</Pill> : c.phase === "done" ? <Pill tone="teal">Closed</Pill> : <Pill>Thinking</Pill>}
                              {ago(c.updatedAt)} <ArrowUpRight size={14} />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-mist">
                      None yet. <Link href="/my/circles" className="font-semibold text-teal-deep hover:underline">Start a Circle</Link> and link it to {e.name}.
                    </p>
                  )}
                </div>
              </Card>

              <div className="rounded-3xl bg-sand/70 p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-deep">How it's wired to the rest</p>
                <ul className="mt-3 grid gap-3">
                  {grouped.map(([why, ids]) => (
                    <li key={why}>
                      <p className="flex flex-wrap gap-1.5">
                        {ids.map((id) => (
                          <button key={id} onClick={() => setSel(id)} className="rounded-full bg-card px-2.5 py-0.5 text-[12px] font-bold text-teal-deep hover:bg-teal hover:text-paper">→ {ENGINE_BY_ID[id].name}</button>
                        ))}
                      </p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-ink/75">{why}</p>
                    </li>
                  ))}
                </ul>
                {into.length > 0 && (
                  <p className="mt-4 text-sm text-mist">
                    Shaped by{" "}
                    {into.map((id, i) => (
                      <span key={id}>
                        <button onClick={() => setSel(id)} className="font-semibold text-amber-ink hover:underline">{ENGINE_BY_ID[id].name}</button>
                        {i < into.length - 1 ? ", " : "."}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h2 className="display text-[2.2rem]">None of these engines work in isolation.</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-ink/80">
                You can't fix one engine by staring at it in isolation — you have to understand how it's wired to the
                rest. Select an engine to open it.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default gated(SystemPage);
