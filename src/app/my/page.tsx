"use client";

import { gated } from "@/components/shell/Shell";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Bookmark, CircleDot, Compass as CompassIcon, RefreshCw } from "lucide-react";
import { Button, Card, Kicker, Pill, cx } from "@/components/ui";
import { CompassViz } from "@/components/viz/CompassViz";
import { EngineSystem } from "@/components/viz/EngineSystem";
import { KCEL, MODES } from "@/lib/content/circle";
import { ENGINE_BY_ID, MINDSETS, OUTCOMES, type MindsetId } from "@/lib/content/framework";
import { ago, circleTakeaway, circleTitle, compassFilled, fmtDate, useStore } from "@/lib/store";

const up = (i: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay: i * 0.06 } });

function Dashboard() {
  const { state, setMe } = useStore();
  const me = state.me;
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const filled = compassFilled(me.compass);
  const drafted = Object.values(filled).filter(Boolean).length;
  const away = me.circles.filter((c) => c.phase === "reality");
  const thinking = me.circles.filter((c) => c.phase === "thinking");
  const closed = me.circles.filter((c) => c.phase === "done").sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const card = me.cards.find((c) => c.date === today);
  const focus = me.focusEngine ? ENGINE_BY_ID[me.focusEngine] : null;
  const lastCheck = me.checkins.at(-1);
  const revisitDue = me.nextRevisit && me.nextRevisit <= today;

  // Recommended next actions: derived from what is actually in the account.
  const next: { label: string; why: string; href: string }[] = [];
  if (away[0]) next.push({ label: "Come back to your Circle when reality has answered", why: `You're trying: ${typeof away[0].a.couldTry === "string" ? away[0].a.couldTry : "something small"}`, href: `/my/circles/${away[0].id}` });
  if (thinking[0]) next.push({ label: "Pick up the Circle you left open", why: circleTitle(thinking[0]), href: `/my/circles/${thinking[0].id}` });
  if (!me.beliefs.some((b) => b.text.trim())) next.push({ label: "Run the Origin Audit", why: "You can't rewrite a story you haven't read yet.", href: "/my/compass" });
  if (drafted < 4) next.push({ label: drafted ? "Finish your Compass Draft" : "Draft your Life Compass", why: `${drafted} of 4 directions drafted.`, href: "/my/compass" });
  if (!me.circles.length) next.push({ label: "Start your first Learning Circle", why: "Not sure? Start with the Guided Circle.", href: "/my/circles" });
  if (revisitDue) next.push({ label: "Revisit your compass", why: `You set ${fmtDate(me.nextRevisit)} as your revisit date.`, href: "/my/compass" });
  if (!lastCheck || now.getTime() - new Date(lastCheck.date).getTime() > 30 * 864e5) next.push({ label: "Take a snapshot of your four outcomes", why: "Growth only becomes visible when you compare snapshots.", href: "/my/development" });
  if (!focus) next.push({ label: "Choose an engine to focus on", why: "One engine at a time.", href: "/my/system" });

  const timeline = [
    ...me.compassVersions.map((v) => ({ date: v.date, icon: Bookmark, text: "Kept a snapshot of my Life Compass", href: "/my/compass" })),
    ...me.circles.map((c) => ({ date: c.createdAt, icon: CircleDot, text: `Started a ${MODES.find((m) => m.id === c.mode)!.name} Circle — ${circleTitle(c)}`, href: `/my/circles/${c.id}` })),
    ...closed.map((c) => ({ date: c.updatedAt, icon: RefreshCw, text: `Closed a Circle${c.a.kcel ? ` · ${KCEL.find((k) => k.id === c.a.kcel)?.name}` : ""} — ${circleTakeaway(c) || circleTitle(c)}`, href: `/my/circles/${c.id}` })),
    ...me.checkins.map((c) => ({ date: c.date, icon: CompassIcon, text: "Took a snapshot of my four outcomes", href: "/my/development" })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const pickCard = (honest: MindsetId) =>
    setMe((m) => ({ ...m, cards: [...m.cards.filter((c) => c.date !== today), { date: today, honest }].sort((a, b) => a.date.localeCompare(b.date)) }));

  return (
    <div className="grid gap-5">
      <motion.header {...up(0)} className="mb-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Kicker>{now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</Kicker>
          <h1 className="display mt-2 text-[clamp(2.2rem,4.6vw,3.4rem)]">
            {me.name ? `${me.name}, what` : "What"} is your next move?
          </h1>
        </div>
        {me.demo && <Pill tone="sun">Demo account · Sam's examples from the books</Pill>}
      </motion.header>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        {/* the live Circle */}
        <motion.div {...up(1)}>
          {away[0] ? (
            <Link href={`/my/circles/${away[0].id}`} className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-7 text-paper sm:p-9">
              <div className="paper-grid pointer-events-none absolute inset-0 opacity-25 invert" />
              <div className="relative">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-sun">
                  <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-sun" /></span>
                  Reality has the next move
                </p>
                <p className="display mt-4 text-[clamp(1.6rem,2.8vw,2.3rem)] leading-tight">{typeof away[0].a.couldTry === "string" ? away[0].a.couldTry : circleTitle(away[0])}</p>
                {typeof away[0].a.iThink === "string" && <p className="hand mt-4 text-paper/75">{away[0].a.iThink}</p>}
              </div>
              <p className="relative mt-8 flex items-center gap-2 text-sm font-semibold text-paper/80 group-hover:text-paper">
                Okay, I'm back — something happened <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </p>
            </Link>
          ) : (
            <div className="flex h-full flex-col justify-between rounded-[2rem] bg-ink p-7 text-paper sm:p-9">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sun">My Learning Circles</p>
                <p className="display mt-4 text-[clamp(1.6rem,2.8vw,2.3rem)] leading-tight">
                  {thinking[0] ? circleTitle(thinking[0]) : "Notice something. Try something. Learn something."}
                </p>
              </div>
              <div className="mt-8">
                <Button href={thinking[0] ? `/my/circles/${thinking[0].id}` : "/my/circles"} variant="sun">
                  {thinking[0] ? "Pick it back up" : "Start a Learning Circle"} <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          )}
        </motion.div>

        {/* next actions */}
        <motion.div {...up(2)}>
          <Card className="h-full p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">Recommended next moves</p>
            {next.length ? (
              <ul className="mt-3 grid gap-1">
                {next.slice(0, 4).map((n) => (
                  <li key={n.label}>
                    <Link href={n.href} className="group flex items-start gap-3 rounded-2xl px-3 py-2.5 hover:bg-sand">
                      <ArrowUpRight size={16} className="mt-1 shrink-0 text-teal" />
                      <span>
                        <span className="block text-[15px] font-semibold leading-snug">{n.label}</span>
                        <span className="block text-[13px] text-mist line-clamp-2">{n.why}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[15px] leading-relaxed text-mist">Nothing is waiting on you. Sometimes the most useful move is to let reality run for a while.</p>
            )}
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* compass */}
        <motion.div {...up(3)}>
          <Card className="flex h-full flex-col p-6">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">My Life Compass</p>
              <Link href="/my/compass" className="text-mist hover:text-ink" aria-label="Open my Life Compass"><ArrowUpRight size={17} /></Link>
            </div>
            <CompassViz filled={filled} active={null} className="mx-auto my-1 w-full max-w-[230px]" />
            {drafted ? (
              <dl className="grid gap-2.5 text-[13.5px]">
                {me.compass.cause && (<div><dt className="font-bold text-mist">Matters</dt><dd className="line-clamp-2">{me.compass.cause}</dd></div>)}
                {me.compass.circled >= 0 && me.compass.words[me.compass.circled] && (<div><dt className="font-bold text-mist">Circled</dt><dd className="hand text-teal-deep">{me.compass.words[me.compass.circled]}</dd></div>)}
                {me.compass.never && (<div><dt className="font-bold text-mist">Won't compromise on</dt><dd className="line-clamp-2">{me.compass.never}</dd></div>)}
              </dl>
            ) : (
              <p className="text-center text-sm text-mist">Not drafted yet. First drafts are allowed to be messy.</p>
            )}
            {me.nextRevisit && <p className={cx("mt-auto pt-4 text-xs", revisitDue ? "font-semibold text-rose" : "text-mist")}>Next revisit: {fmtDate(me.nextRevisit)}</p>}
          </Card>
        </motion.div>

        {/* engines */}
        <motion.div {...up(4)}>
          <Card className="flex h-full flex-col p-6">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">My Operating System</p>
              <Link href="/my/system" className="text-mist hover:text-ink" aria-label="Open my Operating System"><ArrowUpRight size={17} /></Link>
            </div>
            <Link href="/my/system" aria-label="Open the eight engines">
              <div inert>
                <EngineSystem selected={me.focusEngine} onSelect={() => {}} focus={me.focusEngine} className="mx-auto w-full max-w-[250px]" />
              </div>
            </Link>
            {focus ? (
              <div>
                <p className="text-[12px] font-bold text-mist">Current development focus</p>
                <p className="display-sm text-[1.3rem]">{focus.name}</p>
                <p className="text-[14px] text-mist">{focus.question}</p>
              </div>
            ) : (
              <p className="text-center text-sm text-mist">No focus engine chosen. One engine at a time.</p>
            )}
          </Card>
        </motion.div>

        {/* the daily choice */}
        <motion.div {...up(5)}>
          <Card className="flex h-full flex-col p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">The Daily Choice</p>
            <p className="display-sm mt-3 text-[1.25rem] leading-snug">Which one am I actually about to become today, if I don't choose otherwise?</p>
            <div className="mt-4 grid gap-2">
              {MINDSETS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => pickCard(m.id)}
                  aria-pressed={card?.honest === m.id}
                  className={cx("rounded-2xl border px-4 py-2.5 text-left transition-all", card?.honest === m.id ? "border-ink bg-ink text-paper" : "border-line hover:border-ink/40")}
                >
                  <span className="block text-[14.5px] font-semibold">{m.name}</span>
                  <span className={cx("block text-[12.5px] leading-snug", card?.honest === m.id ? "text-paper/65" : "text-mist")}>{m.line}</span>
                </button>
              ))}
            </div>
            <p className="mt-auto pt-4 text-[13px] leading-relaxed text-mist">
              {card ? (card.honest === "director" ? "A handful of small, deliberate steps." : "Noticed. That's the card doing its job — now choose the Director on purpose.") : "Three cards, before the phone."}
            </p>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        {/* insights */}
        <motion.div {...up(6)}>
          <Card className="h-full p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">What I'm taking with me</p>
            {closed.filter((c) => circleTakeaway(c)).length ? (
              <ul className="mt-4 grid gap-4">
                {closed.filter((c) => circleTakeaway(c)).slice(0, 3).map((c) => (
                  <li key={c.id} className="border-l-2 border-sun pl-4">
                    <Link href={`/my/circles/${c.id}`} className="display-sm block text-[1.2rem] leading-snug hover:text-teal-deep">“{circleTakeaway(c)}”</Link>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-mist">
                      {c.a.kcel && <Pill tone="sun">{KCEL.find((k) => k.id === c.a.kcel)?.name}</Pill>}
                      {c.engine && <span>{ENGINE_BY_ID[c.engine].name}</span>}
                      <span>{ago(c.updatedAt)}</span>
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[15px] leading-relaxed text-mist">When you close a Circle, the one thing you chose to take with you will land here.</p>
            )}
            {lastCheck && (
              <div className="mt-6 border-t border-line pt-4">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-mist">Four outcomes · last snapshot {ago(lastCheck.date)}</p>
                  <Link href="/my/development" className="text-mist hover:text-ink" aria-label="Open my development"><ArrowUpRight size={16} /></Link>
                </div>
                <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[13.5px]">
                  {OUTCOMES.map((o) => (
                    <li key={o.id} className="flex items-center justify-between">
                      <span>{o.name}</span>
                      <span className="text-mist">{{ up: "moving the right way", steady: "holding", down: "drifting", "": "first read" }[lastCheck.entries[o.id].dir]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        </motion.div>

        {/* timeline */}
        <motion.div {...up(7)}>
          <Card className="h-full p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">My development timeline</p>
            {timeline.length ? (
              <ol className="relative mt-4 grid gap-4 before:absolute before:bottom-2 before:left-[13px] before:top-2 before:w-px before:bg-line">
                {timeline.slice(0, 7).map((t, i) => (
                  <li key={i} className="relative grid grid-cols-[28px_1fr] gap-3">
                    <span className="z-10 flex h-7 w-7 items-center justify-center rounded-full border border-line bg-card text-teal"><t.icon size={13} /></span>
                    <Link href={t.href} className="group">
                      <span className="block text-[14.5px] leading-snug group-hover:text-teal-deep line-clamp-2">{t.text}</span>
                      <span className="text-xs text-mist">{fmtDate(t.date, { day: "numeric", month: "short" })} · {ago(t.date)}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-3 text-[15px] leading-relaxed text-mist">Your timeline fills in as you use the tools. Nothing here is a score — it's a record of what you tried and what you learned.</p>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

export default gated(Dashboard);
