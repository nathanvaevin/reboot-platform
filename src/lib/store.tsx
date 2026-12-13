"use client";

/**
 * Prototype data layer.
 *
 * Everything lives in this browser's localStorage. There is no backend, no
 * authentication and no network call. The shape mirrors the planned Supabase
 * schema (see supabase/schema.sql) so the swap is mechanical later.
 */

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { EngineId, MindsetId, OutcomeId } from "./content/framework";
import type { CircleMode } from "./content/circle";
import { seedCrm, type Crm } from "./sample/crm";

export type Verdict = "" | "mine" | "inherited" | "mixed";
export type Belief = { id: string; text: string; source: string; verdict: Verdict };

export type Compass = {
  cause: string;
  hollow: string;
  admired: string;
  words: [string, string, string];
  circled: number;
  tuesday: string;
  cost: string;
  never: string;
};
export type CompassVersion = { id: string; date: string; compass: Compass };

export type Answer = string | string[] | Record<string, string[]>;
export type Circle = {
  id: string;
  mode: CircleMode;
  engine?: EngineId;
  createdAt: string;
  updatedAt: string;
  step: number;
  phase: "thinking" | "reality" | "done";
  a: Record<string, Answer>;
  /** What the student has chosen to make visible to their facilitator. */
  share: "none" | "takeaway" | "full";
};

export type Direction = "" | "up" | "steady" | "down";
export type Checkin = {
  id: string;
  date: string;
  entries: Record<OutcomeId, { text: string; dir: Direction }>;
};

export type Personal = {
  name: string;
  demo: boolean;
  beliefs: Belief[];
  compass: Compass;
  compassVersions: CompassVersion[];
  nextRevisit: string;
  cards: { date: string; honest: MindsetId }[];
  focusEngine: EngineId | null;
  engines: Partial<Record<EngineId, { reflection: string; steps: Record<number, string> }>>;
  circles: Circle[];
  checkins: Checkin[];
};

/** A facilitator's own working notes. Never a copy of a student's private reflections. */
export type FacNote = {
  id: string;
  date: string;
  student: string;
  role: "mirror" | "challenger" | "scaffold" | "release" | "safety";
  text: string;
};
export type Facilitation = { anchor: 1 | 2 | 3 | 4 | 5; notes: FacNote[] };

export type State = { v: 1; me: Personal; crm: Crm; fac: Facilitation };

const KEY = "reboot.prototype.v1";
const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);
export { uid };

export const emptyCompass = (): Compass => ({
  cause: "",
  hollow: "",
  admired: "",
  words: ["", "", ""],
  circled: -1,
  tuesday: "",
  cost: "",
  never: "",
});

const blankBeliefs = (): Belief[] =>
  Array.from({ length: 5 }, () => ({ id: uid(), text: "", source: "", verdict: "" as Verdict }));

export function blankPersonal(name = ""): Personal {
  return {
    name,
    demo: false,
    beliefs: blankBeliefs(),
    compass: emptyCompass(),
    compassVersions: [],
    nextRevisit: "",
    cards: [],
    focusEngine: null,
    engines: {},
    circles: [],
    checkins: [],
  };
}

const daysAgo = (now: Date, n: number) => new Date(now.getTime() - n * 864e5).toISOString();
const day = (iso: string) => iso.slice(0, 10);

/**
 * The demo account is Sam — the composite student who runs through all three
 * REBOOT books. Sam's entries below are taken from the books' worked examples.
 */
export function samPersonal(now: Date): Personal {
  const compass: Compass = {
    cause:
      "Mental health — so many people around me seem to be quietly struggling and saying nothing.",
    hollow: "Would acing a maths module feel meaningful if it had nothing to do with this? No, not really.",
    admired:
      "An older cousin who says what she actually thinks, stays curious about things that don't affect her directly, and never performs for an audience.",
    words: ["authentic", "curious", "unbothered"],
    circled: 0,
    tuesday:
      "Not travelling, not hustling — a small flat, a job that means something, dinner with two or three close people rather than a big group. Quieter than I expected to write down.",
    cost: "a better grade",
    never: "being honest about work that isn't mine",
  };
  return {
    name: "Sam",
    demo: true,
    beliefs: [
      {
        id: uid(),
        text: "I want to study something ‘useful’, not something I'm actually curious about.",
        source:
          "A conversation at the dinner table, age sixteen, about ‘safe’ study programme choices. My parents never said “don't follow your curiosity” — but the message landed anyway.",
        verdict: "inherited",
      },
      {
        id: uid(),
        text: "I'm not really a confrontational person.",
        source:
          "Doesn't survive the 3am test. Alone, without an audience, I'm plenty capable of saying what I think. It's something I tell other people.",
        verdict: "inherited",
      },
      {
        id: uid(),
        text: "I should always answer messages quickly.",
        source:
          "Collapses under the removal experiment. Take away the group chat for a week and the urgency evaporates. It wasn't a value. It was a reflex trained by notifications.",
        verdict: "inherited",
      },
      {
        id: uid(),
        text: "Studying is about getting a good job, not really about learning.",
        source:
          "Partly family conversations about “getting your money's worth”, partly something I've started to believe independently after two years of actually studying.",
        verdict: "mixed",
      },
      {
        id: uid(),
        text: "I'm bad at economics and finance.",
        source: "One sentence, from one teacher, in high school. It's been quietly running the show ever since.",
        verdict: "inherited",
      },
    ],
    compass,
    compassVersions: [{ id: uid(), date: daysAgo(now, 96), compass }],
    nextRevisit: day(daysAgo(now, -86)),
    cards: [
      { date: day(daysAgo(now, 3)), honest: "follower" },
      { date: day(daysAgo(now, 2)), honest: "director" },
      { date: day(daysAgo(now, 1)), honest: "victim" },
    ],
    focusEngine: "execution",
    engines: {
      energy: {
        reflection:
          "Highest around 10am, drops hard after lunch, and plummets after any stretch of scrolling that was meant to be “just a five-minute break.” I had the hard reading scheduled for evenings. The audit shows the opposite is true.",
        steps: {},
      },
      execution: {
        reflection: "",
        steps: {
          0: "If it's 10am, then I will sit at the library desk and write one paragraph before checking anything else.",
        },
      },
      habits: {
        reflection: "",
        steps: { 1: "After I pour my coffee, I will open the essay document and write for two minutes." },
      },
    },
    circles: [
      {
        id: uid(),
        mode: "guided",
        engine: "execution",
        createdAt: daysAgo(now, 2),
        updatedAt: daysAgo(now, 2),
        step: 10,
        phase: "reality",
        share: "none",
        a: {
          familiar: ["I keep putting something off.", "I know what I should do, but I am not doing it."],
          gettingToMe: "I can't get started on the assignment.",
          moment:
            "Assignment open on my laptop. I read the instructions again, opened a messaging tab and spent the next twenty minutes answering messages.",
          noticeWhen: "an assignment is open and I've read the brief but still don't know where to begin",
          iOften: "open another tab and start answering messages.",
          justBefore: "Reading the instructions for the third time.",
          theMoment: "Still not knowing where to begin.",
          didNext: "Opened the messaging tab. Twenty minutes went.",
          around: { task: ["Clarity"], me: ["Confidence"], place: ["Distractions"] },
          standsOut: "The switching starts when the next step is unclear.",
          stuckWhen: "I can't see what the first step is",
          tendTo: "switch to something that does have an obvious next action.",
          maybe: "Maybe it's discipline. I just don't have enough of it.",
          angles: [
            "What am I assuming about myself here?",
            "If my first explanation were wrong, what else might fit the clues?",
          ],
          guessWhen: "I cannot see what to do next",
          guessBecause: "an unclear task gives me nothing to hold on to — and messages always do.",
          couldTry:
            "Before switching away from an unclear task, write down one concrete next step — even if it is tiny.",
          small: [
            "I can try it once.",
            "I can tell when I have done it.",
            "I can notice what happens.",
            "It does not depend on becoming a different person first.",
          ],
          seeIf: "writing down one next step keeps me with the task",
          iThink: "I think I'll still switch away — just a few minutes later.",
        },
      },
      {
        id: uid(),
        mode: "independent",
        engine: "focus",
        createdAt: daysAgo(now, 24),
        updatedAt: daysAgo(now, 21),
        step: 3,
        phase: "done",
        share: "takeaway",
        a: {
          findOut: "writing with my phone in a different room changes how my 10am block goes",
          canExperience: "yes",
          couldTry: "One 90-minute block at 10am, phone in a different room.",
          attention: "How often I reach for the phone, and how the writing feels.",
          seeIf: "the forty minutes I usually lose to notifications come back",
          iThink: "I think I'll get restless and go and fetch it.",
          whatHappened:
            "The session wasn't perfect. But it's the first time in weeks I felt something close to flow while writing.",
          different: "I didn't go and get the phone.",
          surprised:
            "Giving myself permission to let my mind wander for five minutes helped — instead of treating any drift as failure.",
          whySurprised: "I assumed focus meant zero drift.",
          knowNow: "It wasn't more willpower. The environment finally stopped working against me.",
          kcel: "keep",
          takeWith: "Phone in another room for the 10am block.",
        },
      },
      {
        id: uid(),
        mode: "accelerated",
        engine: "energy",
        createdAt: daysAgo(now, 12),
        updatedAt: daysAgo(now, 8),
        step: 1,
        phase: "done",
        share: "none",
        a: {
          findOut: "Does a short walk restore me more than winding down with my phone?",
          couldTry: "Swap the evening phone slot for a short walk.",
          iThink: "I think it'll feel like a chore.",
          whatHappened: "Walked on two evenings out of three.",
          surprised: "I felt less drained afterwards. The scrolling had been leaving me more tired, not less.",
          knowNow: "Scrolling feels like rest. It rarely functions like rest.",
          kcel: "keep",
        },
      },
    ],
    checkins: [
      {
        id: uid(),
        date: daysAgo(now, 70),
        entries: {
          achievement: {
            text: "Essay came back lower than expected. Solid writing, but weak structure — the argument wandered rather than building towards a clear point.",
            dir: "",
          },
          wellbeing: {
            text: "Could I keep this pace up for six months? No. Not one crisis — a steady accumulation of late nights.",
            dir: "",
          },
          relationships: {
            text: "Four cancelled catch-ups in a row with a close friend. Always for a reasonable-sounding reason.",
            dir: "",
          },
          impact: {
            text: "Mental health is still the value. I can't name one moment last month where it showed up in what I did.",
            dir: "",
          },
        },
      },
      {
        id: uid(),
        date: daysAgo(now, 20),
        entries: {
          achievement: {
            text: "Essay came back better this time. The gap turned up in Learning: I never went back to the marker's specific comments.",
            dir: "up",
          },
          wellbeing: {
            text: "The evening phone slot became a short walk. A genuine recovery input, not a disguised continuation of screen time.",
            dir: "up",
          },
          relationships: {
            text: "Sent one message, meant it, and showed up phone-free for the next catch-up.",
            dir: "up",
          },
          impact: {
            text: "Properly asked one study friend who's seemed low how they're actually doing — and waited for the real answer.",
            dir: "up",
          },
        },
      },
    ],
  };
}

function seed(now: Date): State {
  return {
    v: 1,
    me: samPersonal(now),
    crm: seedCrm(now),
    fac: {
      anchor: 3,
      notes: [
        {
          id: uid(),
          date: daysAgo(now, 6),
          student: "Iris J.",
          role: "release",
          text: "She asked what I thought she should do. I asked what her next move could be and then waited. She had one. I nearly improved it — didn't.",
        },
        {
          id: uid(),
          date: daysAgo(now, 13),
          student: "Milan P.",
          role: "scaffold",
          text: "Experiment was a full weekly redesign. Asked if he could test it once. Am I supporting or carrying? I suggested the smaller version myself — next time let him shrink it.",
        },
      ],
    },
  };
}

type Ctx = {
  ready: boolean;
  state: State;
  set: (fn: (s: State) => State) => void;
  /** Convenience updater for the personal slice. */
  setMe: (fn: (m: Personal) => Personal) => void;
  setCrm: (fn: (c: Crm) => Crm) => void;
  setFac: (fn: (f: Facilitation) => Facilitation) => void;
  reset: (to: "sam" | "blank", name?: string) => void;
};

const StoreCtx = createContext<Ctx | null>(null);

// A stable, date-free placeholder used only until the browser store has loaded.
const PLACEHOLDER: State = {
  v: 1,
  me: { ...blankPersonal(), beliefs: [] },
  crm: { contacts: [], orgs: [], deals: [], programmes: [], tasks: [], series: [] },
  fac: { anchor: 1, notes: [] },
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(PLACEHOLDER);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let next: State | null = null;
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as State;
        // Fill in any slice added since this browser last saved.
        if (parsed?.v === 1) next = { ...seed(new Date()), ...parsed };
      }
    } catch {
      /* corrupted storage: fall through to a fresh seed */
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time load from localStorage
    setState(next ?? seed(new Date()));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage full or blocked: the session still works in memory */
    }
  }, [state, ready]);

  const set = useCallback((fn: (s: State) => State) => setState((s) => fn(s)), []);
  const setMe = useCallback(
    (fn: (m: Personal) => Personal) => setState((s) => ({ ...s, me: fn(s.me) })),
    [],
  );
  const setCrm = useCallback(
    (fn: (c: Crm) => Crm) => setState((s) => ({ ...s, crm: fn(s.crm) })),
    [],
  );
  const setFac = useCallback(
    (fn: (f: Facilitation) => Facilitation) => setState((s) => ({ ...s, fac: fn(s.fac) })),
    [],
  );
  const reset = useCallback((to: "sam" | "blank", name?: string) => {
    setState((s) => ({
      ...s,
      me: to === "sam" ? samPersonal(new Date()) : blankPersonal(name ?? ""),
    }));
  }, []);

  const value = useMemo(
    () => ({ ready, state, set, setMe, setCrm, setFac, reset }),
    [ready, state, set, setMe, setCrm, setFac, reset],
  );
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}

/* ---------- small derived helpers shared by several screens ---------- */

/** Link to one Learning Circle. A query string, so the site can be served as static files. */
export const circleHref = (id: string) => `/my/circles/view?id=${encodeURIComponent(id)}`;

export function circleTitle(c: Circle): string {
  const pick = (k: string) => (typeof c.a[k] === "string" ? (c.a[k] as string).trim() : "");
  if (c.mode === "guided") return pick("gettingToMe") || pick("moment") || "A new Guided Circle";
  const q = pick("findOut");
  if (!q) return c.mode === "independent" ? "A new Independent Circle" : "A new Accelerated Circle";
  return c.mode === "independent" ? `Whether ${q.replace(/\?$/, "")}` : q;
}

export function circleTakeaway(c: Circle): string {
  const pick = (k: string) => (typeof c.a[k] === "string" ? (c.a[k] as string).trim() : "");
  return pick("takeWith") || pick("knowNow");
}

export function compassFilled(c: Compass) {
  return {
    values: !!c.cause.trim(),
    character: c.words.some((w) => w.trim()),
    lifestyle: !!c.tuesday.trim(),
    principles: !!c.never.trim(),
  };
}

export const fmtDate = (iso: string, opts?: Intl.DateTimeFormatOptions) =>
  iso
    ? new Date(iso).toLocaleDateString("en-GB", opts ?? { day: "numeric", month: "short", year: "numeric" })
    : "";

export function ago(iso: string): string {
  const d = Math.round((Date.now() - new Date(iso).getTime()) / 864e5);
  if (d <= 0) return "today";
  if (d === 1) return "yesterday";
  if (d < 14) return `${d} days ago`;
  if (d < 60) return `${Math.round(d / 7)} weeks ago`;
  return `${Math.round(d / 30)} months ago`;
}
