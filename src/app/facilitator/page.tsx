"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EyeOff, Hand, Lock, X } from "lucide-react";
import { gated } from "@/components/shell/Shell";
import { Button, Card, PageHeader, Pill, SampleNote, Whisper, cx } from "@/components/ui";
import { FLOWS, MODES, STAGES, type StageId } from "@/lib/content/circle";
import { ANCHORS, FIELD_KIT, ROLES, type RoleId } from "@/lib/content/facilitator";
import { ENGINE_BY_ID } from "@/lib/content/framework";
import { COHORT, STUDENTS, type CohortStudent } from "@/lib/sample/cohort";
import { ago, circleTakeaway, circleTitle, fmtDate, uid, useStore, type Personal } from "@/lib/store";

type Row = CohortStudent & { live?: boolean; fullCircles?: { title: string; rows: [string, string][] }[] };

/** Sam's row is built from the live personal account — and only from what Sam has chosen to share. */
function samRow(me: Personal): Row {
  const sorted = [...me.circles].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const latest = sorted[0];
  const s = (v: unknown) => (typeof v === "string" ? v : "");
  return {
    id: "sam",
    live: true,
    name: `${me.name || "Sam"} (demo account)`,
    mode: latest?.mode ?? "guided",
    started: me.circles.length,
    closed: me.circles.filter((c) => c.phase === "done").length,
    at: !latest ? "none" : latest.phase === "reality" ? "reality" : latest.phase === "done" ? "closed" : FLOWS[latest.mode][Math.min(latest.step, FLOWS[latest.mode].length - 1)].stage,
    engine: latest?.engine,
    quietDays: latest ? Math.max(0, Math.round((Date.now() - new Date(latest.updatedAt).getTime()) / 864e5)) : 0,
    privateCircles: me.circles.filter((c) => c.share === "none").length,
    shared: sorted
      .filter((c) => c.share !== "none" && (c.share === "full" || circleTakeaway(c)))
      .map((c) => ({
        kind: c.share === "full" ? ("full" as const) : ("takeaway" as const),
        text: c.share === "full" ? `Shared a whole Circle: ${circleTitle(c)}` : circleTakeaway(c),
        daysAgo: Math.max(0, Math.round((Date.now() - new Date(c.updatedAt).getTime()) / 864e5)),
      })),
    fullCircles: sorted
      .filter((c) => c.share === "full")
      .map((c) => ({
        title: circleTitle(c),
        rows: (
          [
            ["The moment", s(c.a.moment)],
            ["Wanted to find out", s(c.a.findOut)],
            ["Best Guess", s(c.a.guessWhen)],
            ["Tried", s(c.a.couldTry)],
            ["What happened", s(c.a.whatHappened)],
            ["Knows now", s(c.a.knowNow)],
          ] as [string, string][]
        ).filter(([, v]) => v),
      })),
  };
}

const AT: { id: Row["at"]; name: string; color: string }[] = [
  ...STAGES.map((s) => ({ id: s.id as Row["at"], name: s.name, color: s.color })),
  { id: "reality", name: "Out in reality", color: "var(--color-ink)" },
  { id: "closed", name: "Closed", color: "var(--color-sage)" },
  { id: "none", name: "Not started", color: "var(--color-line)" },
];
// Order the columns the way a Circle actually runs.
const AT_ORDER: Row["at"][] = ["none", "notice", "guess", "try", "reality", "learn", "reboot", "closed"];
const atMeta = (id: Row["at"]) => AT.find((a) => a.id === id)!;

function Cohort() {
  const { state, setFac } = useStore();
  const rows: Row[] = [samRow(state.me), ...STUDENTS];
  const [openId, setOpenId] = useState<string | null>(null);
  const open = rows.find((r) => r.id === openId) ?? null;
  const fac = state.fac;

  const tiles = [
    { label: "Students", value: rows.length },
    { label: "Active in the last 14 days", value: rows.filter((r) => r.quietDays <= 14 && r.started > 0).length },
    { label: "Circles started", value: rows.reduce((n, r) => n + r.started, 0) },
    { label: "Circles closed", value: rows.reduce((n, r) => n + r.closed, 0) },
    { label: "Out in reality now", value: rows.filter((r) => r.at === "reality").length },
  ];

  return (
    <div>
      <PageHeader
        kicker={`${COHORT.org} · ${COHORT.programme}`}
        title={COHORT.name}
        lead="Your role is not to operate the student's system. Your role is to help the student learn how to operate it."
      >
        <SampleNote />
      </PageHeader>

      {/* privacy principle, stated where the data is */}
      <div className="mb-8 flex items-start gap-3 rounded-2xl border border-sky/50 bg-sky-soft/50 p-4 text-[14px] leading-relaxed text-navy">
        <EyeOff size={18} className="mt-0.5 shrink-0" />
        <p>
          <strong>You see participation, not reflections.</strong> Students own what they share. This view shows where
          each Learning Circle is and what a student has explicitly made available to you — never their private
          beliefs, Compass or Circle content.
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {tiles.map((t) => (
          <Card key={t.label} className="p-5">
            <dt className="text-[12.5px] text-mist">{t.label}</dt>
            <dd className="display mt-1 text-[2.2rem]">{t.value}</dd>
          </Card>
        ))}
      </dl>

      {/* anchor encounters */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="display text-[1.9rem]">Anchor Encounters</h2>
            <p className="mt-1 text-[15px] text-mist">Week {COHORT.week} of {COHORT.weeks}. Twenty weeks is a container, not a programme. Use the Student OS as a map, not as a syllabus.</p>
          </div>
          <p className="hand text-teal-deep">Encounter → Reality → Encounter → Reality</p>
        </div>
        <ol className="mt-5 grid gap-2 md:grid-cols-5">
          {ANCHORS.map((a) => {
            const on = fac.anchor === a.n;
            const past = a.n < fac.anchor;
            return (
              <li key={a.n}>
                <button
                  onClick={() => setFac((f) => ({ ...f, anchor: a.n }))}
                  aria-pressed={on}
                  className={cx("flex h-full w-full flex-col rounded-3xl border p-5 text-left transition-all", on ? "border-transparent bg-ink text-paper shadow-lift" : "border-line bg-card hover:border-ink/40", past && "opacity-70")}
                >
                  <span className={cx("text-[11px] font-bold uppercase tracking-[0.18em]", on ? "text-sun" : "text-teal")}>Anchor {a.n}{past && " · held"}{on && " · now"}</span>
                  <span className="display-sm mt-2 text-[1.25rem] leading-tight">{a.name}</span>
                  <span className={cx("mt-1 text-[13px]", on ? "text-paper/65" : "text-mist")}>{a.sub}</span>
                </button>
              </li>
            );
          })}
        </ol>
        {(() => {
          const a = ANCHORS.find((x) => x.n === fac.anchor)!;
          return (
            <div className="mt-3 grid gap-4 rounded-3xl bg-sand/70 p-6 md:grid-cols-[1.2fr_1fr]">
              <p className="text-[15.5px] leading-relaxed">{a.body}</p>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-mist">A useful question here</p>
                <p className="display-sm mt-1 text-[1.3rem] leading-snug">“{a.ask}”</p>
              </div>
            </div>
          );
        })()}
      </section>

      {/* where the circles are */}
      <section className="mt-12">
        <h2 className="display text-[1.9rem]">Where has the Learning Circle stopped moving?</h2>
        <p className="mt-1 max-w-2xl text-[15px] text-mist">A more useful question than “why isn't this student motivated?” It examines the learning process, and doesn't turn a temporary blockage into a characteristic of the student.</p>
        <div className="mt-5 grid grid-cols-4 gap-2 lg:grid-cols-8">
          {AT_ORDER.map((id) => {
            const m = atMeta(id);
            const here = rows.filter((r) => r.at === id);
            return (
              <div key={id} className="rounded-2xl border border-line bg-card p-3">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-ink/70"><span className="h-2 w-2 shrink-0 rounded-full" style={{ background: m.color }} />{m.name}</p>
                <p className="display mt-1 text-[1.6rem]">{here.length}</p>
                <ul className="mt-1 grid gap-0.5">
                  {here.map((r) => (
                    <li key={r.id}>
                      <button onClick={() => setOpenId(r.id)} className="w-full truncate text-left text-[12.5px] text-mist hover:text-ink hover:underline">{r.name.replace(" (demo account)", "")}</button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* students */}
      <section className="mt-12">
        <h2 className="display text-[1.9rem]">Students</h2>
        <div className="mt-4 overflow-x-auto rounded-3xl border border-line bg-card shadow-soft">
          <table className="w-full min-w-[760px] text-left text-[14px]">
            <thead className="border-b border-line bg-sand/50 text-[11px] uppercase tracking-[0.14em] text-mist">
              <tr>
                <th className="px-5 py-3 font-bold">Student</th>
                <th className="px-3 py-3 font-bold">Support</th>
                <th className="px-3 py-3 font-bold">Circles</th>
                <th className="px-3 py-3 font-bold">Latest Circle</th>
                <th className="px-3 py-3 font-bold">Last active</th>
                <th className="px-3 py-3 font-bold">Shared with you</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const m = atMeta(r.at);
                return (
                  <tr key={r.id} onClick={() => setOpenId(r.id)} className="cursor-pointer border-b border-line last:border-0 hover:bg-sand/40">
                    <td className="px-5 py-3.5">
                      <button className="text-left font-semibold hover:underline" onClick={(e) => { e.stopPropagation(); setOpenId(r.id); }}>{r.name}</button>
                      {r.asked && <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-sun-soft px-2 py-0.5 text-[11.5px] font-semibold"><Hand size={11} /> asked for a conversation</span>}
                      {r.live && <span className="ml-2 text-[11.5px] font-semibold text-teal">live</span>}
                    </td>
                    <td className="px-3 py-3.5">{MODES.find((x) => x.id === r.mode)!.name}</td>
                    <td className="px-3 py-3.5 tabular-nums text-mist"><span className="font-semibold text-ink">{r.closed}</span> closed of {r.started}</td>
                    <td className="px-3 py-3.5">
                      <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: m.color }} />{m.name}</span>
                      {r.engine && <span className="ml-2 text-mist">· {ENGINE_BY_ID[r.engine].name}</span>}
                    </td>
                    <td className="px-3 py-3.5 text-mist">{r.started === 0 ? "—" : r.quietDays === 0 ? "today" : `${r.quietDays} d ago`}</td>
                    <td className="px-3 py-3.5">{r.shared.length ? <Pill tone="teal">{r.shared.length} item{r.shared.length > 1 ? "s" : ""}</Pill> : <span className="inline-flex items-center gap-1 text-mist"><Lock size={12} /> nothing</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[13px] text-mist">Sharing nothing is a legitimate choice, not a signal. Participation should never quietly become “tell your lecturer everything about yourself.”</p>
      </section>

      {/* notes */}
      <section className="mt-12">
        <h2 className="display text-[1.9rem]">My facilitation notes</h2>
        <p className="mt-1 text-[15px] text-mist">Notes on your own interventions — your operating system is in the room too.</p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {fac.notes.length === 0 && <li className="text-mist">No notes yet. Open a student to add one.</li>}
          {[...fac.notes].sort((a, b) => b.date.localeCompare(a.date)).map((n) => (
            <li key={n.id} className="rounded-3xl border border-line bg-card p-5">
              <p className="flex flex-wrap items-center gap-2 text-xs text-mist">
                <Pill tone={n.role === "safety" ? "sky" : "teal"}>{ROLES.find((r) => r.id === n.role)!.name}</Pill>
                <span className="font-semibold text-ink">{n.student}</span>
                <span>{fmtDate(n.date, { day: "numeric", month: "short" })} · {ago(n.date)}</span>
                <button onClick={() => setFac((f) => ({ ...f, notes: f.notes.filter((x) => x.id !== n.id) }))} className="ml-auto text-mist hover:text-rose" aria-label="Delete note"><X size={14} /></button>
              </p>
              <p className="mt-2 text-[15px] leading-relaxed">{n.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <AnimatePresence>{open && <Drawer key={open.id} row={open} onClose={() => setOpenId(null)} />}</AnimatePresence>
    </div>
  );
}

function Drawer({ row, onClose }: { row: Row; onClose: () => void }) {
  const { state, setFac } = useStore();
  const [role, setRole] = useState<RoleId>("mirror");
  const [text, setText] = useState("");
  const m = atMeta(row.at);
  const reading = row.at !== "none" && row.at !== "closed" && row.at !== "reality" ? (row.at as StageId) : null;
  const short = row.name.replace(" (demo account)", "");
  const notes = state.fac.notes.filter((n) => n.student === short);
  const add = () => {
    if (!text.trim()) return;
    setFac((f) => ({ ...f, notes: [{ id: uid(), date: new Date().toISOString(), student: short, role, text: text.trim() }, ...f.notes] }));
    setText("");
  };

  return (
    <>
      <motion.div className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.aside
        role="dialog"
        aria-label={row.name}
        className="fixed inset-y-0 right-0 z-50 w-full max-w-xl overflow-y-auto bg-paper p-6 shadow-lift sm:p-8"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 34 }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">Student</p>
            <h2 className="display mt-1 text-[2.1rem]">{row.name}</h2>
          </div>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-sand" aria-label="Close"><X /></button>
        </div>

        {row.asked && (
          <div className="mt-5 rounded-2xl bg-sun-soft p-4">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em]"><Hand size={13} /> Asked for a conversation</p>
            <p className="mt-1.5 text-[15.5px]">“{row.asked}”</p>
          </div>
        )}

        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-[14px]">
          <div><dt className="text-mist">Support level</dt><dd className="font-semibold">{MODES.find((x) => x.id === row.mode)!.name}</dd></div>
          <div><dt className="text-mist">Circles</dt><dd className="font-semibold">{row.closed} closed of {row.started}</dd></div>
          <div><dt className="text-mist">Latest Circle</dt><dd className="flex items-center gap-1.5 font-semibold"><span className="h-2 w-2 rounded-full" style={{ background: m.color }} />{m.name}</dd></div>
          <div><dt className="text-mist">Engine named</dt><dd className="font-semibold">{row.engine ? ENGINE_BY_ID[row.engine].name : "—"}</dd></div>
        </dl>

        <section className="mt-8">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">Shared with you</h3>
          {row.shared.length ? (
            <ul className="mt-2 grid gap-2">
              {row.shared.map((s, i) => (
                <li key={i} className="rounded-2xl border border-line bg-card p-4">
                  <p className="text-[15.5px] leading-snug">{s.kind === "takeaway" ? `“${s.text}”` : s.text}</p>
                  <p className="mt-1 text-xs text-mist">{s.kind === "takeaway" ? "Takeaway" : "Whole Circle"} · {s.daysAgo === 0 ? "today" : `${s.daysAgo} days ago`}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-[14.5px] text-mist">Nothing has been shared with you.</p>
          )}
          {row.fullCircles?.map((c) => (
            <dl key={c.title} className="mt-2 grid gap-2 rounded-2xl border border-teal/30 bg-teal-soft/40 p-4 text-[14px]">
              {c.rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[120px_1fr] gap-2"><dt className="text-mist">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          ))}
          {row.privateCircles > 0 && (
            <p className="mt-3 flex items-center gap-2 rounded-2xl border border-dashed border-ink/25 p-3 text-[13.5px] text-mist">
              <Lock size={14} className="shrink-0" /> {row.privateCircles} Circle{row.privateCircles > 1 ? "s are" : " is"} private. You can see that {row.privateCircles > 1 ? "they exist" : "it exists"}, not what {row.privateCircles > 1 ? "they contain" : "it contains"}.
            </p>
          )}
        </section>

        <section className="mt-8 rounded-3xl bg-ink p-6 text-paper">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sun">Before you intervene · {FIELD_KIT[0].tag}</p>
          <ul className="mt-3 grid gap-1.5 text-[14.5px] text-paper/85">
            {FIELD_KIT[0].prompts.map((p) => <li key={p}>{p}</li>)}
          </ul>
          {reading && (
            <p className="mt-4 border-t border-paper/15 pt-4 text-[14px] text-paper/70">
              A Circle at <strong className="text-paper">{m.name}</strong> most often calls for{" "}
              <strong className="text-paper">{{ notice: "Mirror", guess: "Challenger", try: "Scaffold", learn: "Mirror, then Challenger", reboot: "Release" }[reading]}</strong> — a compass, not an algorithm. Read the student before selecting the role.
            </p>
          )}
          {row.at === "reality" && <p className="mt-4 border-t border-paper/15 pt-4 text-[14px] text-paper/70">This student is out in reality. Do not coach the experiment while the student is supposed to be experiencing it.</p>}
        </section>

        <section className="mt-8">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">Note on my own facilitation</h3>
          <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Which role did I take?">
            {ROLES.map((r) => (
              <button key={r.id} role="radio" aria-checked={role === r.id} onClick={() => setRole(r.id)} className={cx("rounded-full border px-3 py-1 text-[12.5px] font-semibold", role === r.id ? "border-ink bg-ink text-paper" : "border-line hover:border-ink/40")}>{r.name}</button>
            ))}
          </div>
          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="What did I notice myself doing? Did my intervention create movement or dependency?" aria-label="Facilitation note" className="mt-3 min-h-24 w-full rounded-2xl border border-line bg-card p-4 text-[15px] focus:border-teal focus:outline-none" />
          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="text-[12.5px] text-mist">Write about your intervention, not the student's private circumstances.</p>
            <Button size="sm" onClick={add} disabled={!text.trim()}>Add note</Button>
          </div>
          {notes.length > 0 && (
            <ul className="mt-4 grid gap-2">
              {notes.map((n) => (
                <li key={n.id} className="rounded-2xl bg-sand/70 p-3 text-[14px]"><span className="font-semibold">{ROLES.find((r) => r.id === n.role)!.name}</span> · <span className="text-mist">{ago(n.date)}</span><br />{n.text}</li>
              ))}
            </ul>
          )}
        </section>
        <Whisper className="mt-8">Am I still adding something the student needs, or am I continuing because I know how to help?</Whisper>
      </motion.aside>
    </>
  );
}

export default gated(Cohort);
