"use client";

import { gated } from "@/components/shell/Shell";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button, PageHeader, Pill, Whisper, cx } from "@/components/ui";
import { FLOWS, KCEL, MODES, STAGES, type CircleMode } from "@/lib/content/circle";
import { ENGINE_BY_ID } from "@/lib/content/framework";
import { circleHref, ago, circleTakeaway, circleTitle, uid, useStore, type Circle } from "@/lib/store";

const MODE_TONE: Record<CircleMode, string> = {
  guided: "var(--color-sun)",
  independent: "var(--color-sky)",
  accelerated: "var(--color-line)",
};

function CirclesPage() {
  const router = useRouter();
  const { state, setMe } = useStore();
  const [warn, setWarn] = useState(false);
  const circles = state.me.circles;
  const closed = circles.filter((c) => c.phase === "done");
  const away = circles.filter((c) => c.phase === "reality");
  const open = circles.filter((c) => c.phase === "thinking");

  const start = (mode: CircleMode) => {
    const now = new Date().toISOString();
    const c: Circle = { id: uid(), mode, createdAt: now, updatedAt: now, step: 0, phase: "thinking", a: {}, share: "none" };
    setMe((m) => ({ ...m, circles: [c, ...m.circles] }));
    router.push(circleHref(c.id));
  };
  const pick = (mode: CircleMode) => {
    if (mode === "accelerated" && closed.length === 0) setWarn(true);
    else start(mode);
  };

  return (
    <div>
      <PageHeader
        kicker="My Learning Circles"
        title="Notice. Try. Learn. Reboot."
        lead="Learning how you operate is not a one-off exercise. It is something you get better at through use."
      />

      <section aria-labelledby="start-here">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mist">Start here</p>
        <h2 id="start-here" className="display-sm mt-1 text-[1.7rem]">What sounds most like me right now?</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => pick(m.id)}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-card p-6 text-left transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="absolute inset-x-0 top-0 h-2" style={{ background: MODE_TONE[m.id] }} />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-mist">{m.part.includes(m.name) ? m.part : `${m.part} · ${m.name}`}</span>
              <span className="display mt-3 text-[1.7rem]">{m.title}</span>
              <span className="mt-2 text-[15px] text-ink/80">{m.line}</span>
              <span className="mt-4 flex items-end gap-1" aria-hidden>
                {FLOWS[m.id].map((s, i) => (
                  <i key={i} className="h-1.5 flex-1 rounded-full" style={{ background: STAGES.find((x) => x.id === s.stage)!.color, opacity: 0.75 }} />
                ))}
              </span>
              <span className="mt-1.5 text-xs text-mist">{FLOWS[m.id].length} pages</span>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-teal-deep">
                Begin <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-mist"><strong className="text-ink">Not sure?</strong> Start with the Guided Circle.</p>

        <AnimatePresence>
          {warn && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="mt-4 rounded-3xl bg-ink p-7 text-paper">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sun">Why not take the shortcut?</p>
                <p className="display-sm mt-3 max-w-2xl text-[1.45rem] leading-snug">
                  Starting with the shortest version can save pages while costing you something more important: the
                  chance to develop the thinking behind the questions.
                </p>
                <p className="mt-3 max-w-2xl text-[15px] text-paper/70">
                  You haven't closed a Circle yet. First build the capability. Then accelerate it.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button variant="sun" onClick={() => start("guided")}>Start with Guided</Button>
                  <Button variant="paper" onClick={() => start("accelerated")}>Use Accelerated anyway</Button>
                  <Button variant="ghost" className="!text-paper/70 hover:!bg-paper/10" onClick={() => setWarn(false)}>Cancel</Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {away.length > 0 && (
        <Group title="Out in reality" note="Reality gets the next move. Come back when something has happened.">
          {away.map((c) => <Row key={c.id} c={c} />)}
        </Group>
      )}
      {open.length > 0 && (
        <Group title="Still thinking">
          {open.map((c) => <Row key={c.id} c={c} />)}
        </Group>
      )}
      <Group title="Closed Circles" note={closed.length ? undefined : "Nothing here yet. Your first closed Circle will appear with what you chose to keep, change, explore or let go."}>
        {closed.map((c) => <Row key={c.id} c={c} />)}
      </Group>

      <Whisper className="mt-12 max-w-xl">Eventually, you won't need this page. Because you'll know how to make your own next move.</Whisper>
    </div>
  );
}

function Group({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-mist">{title}</h2>
      {note && <p className="mt-1 text-sm text-mist">{note}</p>}
      <ul className="mt-3 grid grid-cols-1 gap-2">{children}</ul>
    </section>
  );
}

function Row({ c }: { c: Circle }) {
  const flow = FLOWS[c.mode];
  const stage = STAGES.find((s) => s.id === flow[Math.min(c.step, flow.length - 1)].stage)!;
  const k = KCEL.find((x) => x.id === c.a.kcel);
  const take = circleTakeaway(c);
  return (
    <li>
      <Link
        href={circleHref(c.id)}
        className={cx(
          "group flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border px-5 py-4 transition-all hover:shadow-soft",
          c.phase === "reality" ? "border-ink bg-ink text-paper" : "border-line bg-card hover:border-ink/30",
        )}
      >
        <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: c.phase === "reality" ? "var(--color-sun)" : c.phase === "done" ? "var(--color-sage)" : stage.color }} />
        <span className="min-w-0 flex-1 basis-64">
          <span className="block truncate text-[16px] font-semibold">{circleTitle(c)}</span>
          <span className={cx("block truncate text-[13.5px]", c.phase === "reality" ? "text-paper/65" : "text-mist")}>
            {c.phase === "done" && take ? `“${take}”` : c.phase === "reality" ? `Trying: ${typeof c.a.couldTry === "string" ? c.a.couldTry : "…"}` : `${stage.name} · page ${c.step + 1} of ${flow.length}`}
          </span>
        </span>
        <span className="flex items-center gap-2">
          {k && <Pill tone="sun">{k.name}</Pill>}
          {c.engine && <Pill tone={c.phase === "reality" ? "sun" : "teal"}>{ENGINE_BY_ID[c.engine].name}</Pill>}
          <Pill tone={c.phase === "reality" ? "sky" : "neutral"}>{MODES.find((m) => m.id === c.mode)!.name}</Pill>
        </span>
        <span className={cx("text-xs", c.phase === "reality" ? "text-paper/55" : "text-mist")}>{ago(c.updatedAt)}</span>
        <ArrowUpRight size={16} className="opacity-40 transition-opacity group-hover:opacity-100" />
      </Link>
    </li>
  );
}

export default gated(CirclesPage);
