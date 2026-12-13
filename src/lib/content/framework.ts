/**
 * REBOOT methodology content.
 *
 * Source of truth: "REBOOT — Reboot Your Student Operating System" (main book),
 * by Koen Klokgieters (InnoPlot Academy, 2026). Wording is kept close to the
 * book on purpose. Do not add methodology here that is not in the source.
 */

export type EngineId =
  | "energy"
  | "decisions"
  | "focus"
  | "execution"
  | "habits"
  | "learning"
  | "support"
  | "ai";

export type OutcomeId = "achievement" | "wellbeing" | "relationships" | "impact";
export type PillarId = "who" | "how" | "create";

export const PILLARS: {
  id: PillarId;
  part: string;
  question: string;
  short: string;
  lead: string;
  body: string;
  holds: string[];
  note: string;
}[] = [
  {
    id: "who",
    part: "Part 1",
    question: "Who am I?",
    short: "Who you are",
    lead: "Before you can decide who you want to become, you have to get honest about who you are right now, and where that came from.",
    body: "This is where you build your first tool, the Origin Audit, followed by your Life Compass: a clear sense of your values, your character, the life you actually want, and the principles you won't compromise on.",
    holds: ["Origin Audit", "Life Compass", "The Daily Choice"],
    note: "Your compass doesn't point to someone else's life. It points to yours.",
  },
  {
    id: "how",
    part: "Part 2",
    question: "How do I operate?",
    short: "How you work",
    lead: "A compass points a direction. It doesn't move you there.",
    body: "This is the engine room: eight interacting systems that generate everything you actually do, day to day. Every engine is redesignable, and every chapter gives you a concrete tool to redesign it.",
    holds: ["Energy", "Decisions", "Focus", "Execution", "Habits", "Learning", "Support", "AI"],
    note: "You don't need more motivation. You need a better operating system.",
  },
  {
    id: "create",
    part: "Part 3",
    question: "What do I create?",
    short: "What you create",
    lead: "The uncomfortable, freeing truth: you can't control your outcomes directly. You can only build a better system and let outcomes emerge from it.",
    body: "Four things your system actually produces — Achievement, Wellbeing, Relationships and Impact — and the idea tying the whole book together: Personal Growth, the trajectory all four trace over time.",
    holds: ["Achievement", "Wellbeing", "Relationships", "Impact", "Personal Growth"],
    note: "The grade is the smoke. The system is the fire.",
  },
];

export const ENGINES: {
  id: EngineId;
  name: string;
  chapter: number;
  question: string;
  lead: string;
  insight: string;
  asks: string[];
  toolId: string;
}[] = [
  {
    id: "energy",
    name: "Energy",
    chapter: 3,
    question: "Can I sustain performance?",
    lead: "Energy isn't a personality trait. It's an output — a very predictable one — of a handful of inputs you're already controlling, mostly without noticing: sleep, movement, food, recovery, and how you spend your attention when you're not working.",
    insight:
      "Sustainable performance isn't about having more willpower than everyone else. It's about needing less willpower in the first place, because the system underneath is actually working.",
    asks: [
      "When are my actual peaks — not when I think I should be sharp?",
      "What's happening right before my crashes?",
      "What's actually restoring me, versus what just distracts me?",
    ],
    toolId: "energy-audit",
  },
  {
    id: "decisions",
    name: "Decisions",
    chapter: 4,
    question: "What deserves my attention?",
    lead: "Decisions are the filter that sits right after Energy in your system. Energy tells you what's available. Decisions determine what it gets spent on.",
    insight:
      "Urgency and importance are not the same thing, and most people's days are run entirely by the former.",
    asks: [
      "Is this urgent — or does it just feel time-pressured?",
      "Is this important — does it genuinely move me towards something in my Compass?",
    ],
    toolId: "decision-sort",
  },
  {
    id: "focus",
    name: "Focus",
    chapter: 5,
    question: "Where does my attention actually go?",
    lead: "If focus keeps slipping, the fix usually isn't “try harder.” It's redesigning the environment your focus has to operate in.",
    insight:
      "The real cost is the switching itself. An hour of constantly interrupted “studying” can produce almost nothing, while a genuinely uninterrupted forty minutes produces real progress.",
    asks: [
      "What won't I touch for the next block of time?",
      "Where is my one genuine block of uninterrupted time?",
      "When is my mind allowed to wander — on purpose?",
    ],
    toolId: "focus-environment",
  },
  {
    id: "execution",
    name: "Execution",
    chapter: 6,
    question: "How do I turn intentions into action?",
    lead: "Intention and action are two completely different engines. The gap between the two is where most plans quietly die.",
    insight:
      "What was missing was something much less glamorous: a specific, pre-decided trigger for when and how the action would actually begin.",
    asks: [
      "When, exactly, will this begin?",
      "What is the first action — shrunk to something almost too small to resist?",
    ],
    toolId: "if-then-plan",
  },
  {
    id: "habits",
    name: "Habits",
    chapter: 7,
    question: "What becomes automatic?",
    lead: "A habit is an action that's been repeated enough times that it no longer needs willpower, motivation, or a conscious plan to happen. It just happens.",
    insight:
      "Every action is effectively a small vote for the type of person you're becoming. Choosing the habit is also, quietly, choosing who you're becoming.",
    asks: [
      "Which existing habit could become the cue for a new one?",
      "What is the two-minute version of this?",
    ],
    toolId: "habit-stack",
  },
  {
    id: "learning",
    name: "Learning",
    chapter: 8,
    question: "How do I grow?",
    lead: "Learning is the feedback loop. It looks back at how Energy, Decisions, Focus, Execution and Habits actually performed, and asks the one question none of the others can ask on their own: what would make this better next time?",
    insight:
      "Genuine learning requires a deliberate pause between doing and repeating. Skip that pause, and you're not in a learning loop. You're just in a loop.",
    asks: [
      "What did I expect to happen?",
      "What actually happened?",
      "What, specifically, will I do differently next time?",
    ],
    toolId: "after-action-review",
  },
  {
    id: "support",
    name: "Support",
    chapter: 9,
    question: "Who helps me succeed?",
    lead: "No one builds an operating system entirely alone — even when it feels that way. The resources that make the quest easier have a name: forms of capital. Financial, cultural, social and institutional.",
    insight:
      "A gap in one area quietly widens the others. This isn't a character flaw, and it isn't something willpower alone fixes. It's a structural starting position — and a specific, buildable thing.",
    asks: [
      "Which forms of capital are strong, developing, or a genuine gap?",
      "What's the smallest step that would build this, starting this month?",
    ],
    toolId: "capital-map",
  },
  {
    id: "ai",
    name: "AI",
    chapter: 10,
    question: "Which tools amplify me?",
    lead: "AI isn't an engine in the same sense as Energy or Focus. It doesn't generate anything on its own. It amplifies whatever's already running underneath it.",
    insight:
      "Feed it a well-designed system and it multiplies your output. Feed it a chaotic system, and it just produces chaos faster, with better spelling. The difference isn't the tool. It's the question you bring to it.",
    asks: ["Am I using this to do the thinking, or to check my thinking?"],
    toolId: "amplifier-check",
  },
];

export const ENGINE_BY_ID = Object.fromEntries(ENGINES.map((e) => [e.id, e])) as Record<
  EngineId,
  (typeof ENGINES)[number]
>;

/** Directed links between engines, each one stated in the book. */
export const ENGINE_LINKS: { from: EngineId; to: EngineId; why: string }[] = [
  {
    from: "energy",
    to: "decisions",
    why: "Energy tells you what's available. Decisions determine what it gets spent on.",
  },
  {
    from: "energy",
    to: "focus",
    why: "Weak Energy quietly wrecks Focus. A depleted Energy engine makes the Focus engine nearly impossible to run well, no matter how good your environment design is.",
  },
  {
    from: "decisions",
    to: "focus",
    why: "Deciding what deserves your attention is only half the job. The other half is actually keeping your attention there once you've chosen.",
  },
  {
    from: "decisions",
    to: "execution",
    why: "Bad Decisions overload Execution before it's had a chance to start.",
  },
  {
    from: "focus",
    to: "execution",
    why: "Focus gets your attention pointed at the right thing. It still doesn't guarantee the thing actually gets done.",
  },
  {
    from: "execution",
    to: "habits",
    why: "Deliberate effort is expensive, and you can't run on it forever. Eventually, the goal is for actions to stop requiring a decision at all.",
  },
  ...(["energy", "decisions", "focus", "execution"] as EngineId[]).map((to) => ({
    from: "habits" as EngineId,
    to,
    why: "Habits either support every other engine automatically or silently sabotage all of them at once.",
  })),
  {
    from: "habits",
    to: "learning",
    why: "Automatic isn't the same as improving. A habit repeated badly for a year is just a bad habit performed with more consistency.",
  },
  ...(["energy", "decisions", "focus", "execution", "habits"] as EngineId[]).map((to) => ({
    from: "learning" as EngineId,
    to,
    why: "Learning looks back at how this engine actually performed and feeds what it finds back into the system.",
  })),
  {
    from: "support",
    to: "energy",
    why: "The low, constant hum of money-stress quietly drains the Energy engine every single day it's present.",
  },
  {
    from: "support",
    to: "learning",
    why: "Learning improves the system from the inside. But no one builds or refines an operating system entirely alone — other people shape it too.",
  },
  {
    from: "ai",
    to: "decisions",
    why: "Used as a sparring partner, AI can argue the opposite case and stress-test a decision before you commit to it.",
  },
  {
    from: "ai",
    to: "execution",
    why: "As a Focus and Execution assistant, not a replacement: a rough outline you then rewrite yourself keeps the start easy without skipping the thinking.",
  },
  {
    from: "ai",
    to: "learning",
    why: "Outsource the thinking entirely and it quietly erodes the Learning engine: the After-Action Review has nothing genuine to work with.",
  },
];

export const OUTCOMES: {
  id: OutcomeId;
  name: string;
  chapter: number;
  question: string;
  lead: string;
  watch: string;
  toolId: string;
}[] = [
  {
    id: "achievement",
    name: "Achievement",
    chapter: 11,
    question: "What are you actually producing?",
    lead: "The tangible results your system produces: grades, projects, real progress towards what you set out to do.",
    watch:
      "Achievement is a readout — a signal coming from the system underneath it, not a separate thing you're chasing in isolation.",
    toolId: "achievement-trace",
  },
  {
    id: "wellbeing",
    name: "Wellbeing",
    chapter: 12,
    question: "Can this actually be sustained?",
    lead: "The state your system leaves you in while producing those results.",
    watch:
      "Achievement built on a collapsing Energy engine isn't success. It's a loan, and loans get called in eventually.",
    toolId: "sustainability-check",
  },
  {
    id: "relationships",
    name: "Relationships",
    chapter: 13,
    question: "What is my system doing to the people around me?",
    lead: "The connection your system produces, or quietly erodes, with the people around you.",
    watch: "Easy to neglect, because unlike a grade, no one sends you a deadline for it.",
    toolId: "relationship-audit",
  },
  {
    id: "impact",
    name: "Impact",
    chapter: 14,
    question: "What mark does my system leave beyond myself?",
    lead: "The mark your system leaves beyond yourself, tracing straight back to the Core Values in your Life Compass.",
    watch:
      "Impact can vanish from a system for months, or years, without a single alarm going off.",
    toolId: "impact-check",
  },
];

export const COMPASS_PARTS = [
  {
    id: "values",
    dir: "N",
    name: "Core values",
    question: "What do you actually want to matter for?",
    guide:
      "Not what should matter to you. What actually does, when you're honest. Name one cause or issue — big or personal — that you'd genuinely want your life to make a dent in.",
    test: "The hollow test: if you succeeded at something impressive but unrelated to this, would it still feel like it mattered? If the answer's no, you're onto something real.",
  },
  {
    id: "character",
    dir: "E",
    name: "Character",
    question: "Who do you actually want to be?",
    guide:
      "Not your job title. Not your achievements. The adjectives. Think of someone you admire — not envy, admire. Write three words that describe who they are, not what they've achieved.",
    test: "Circle the one that matters to you most.",
  },
  {
    id: "lifestyle",
    dir: "S",
    name: "Experiences and lifestyle",
    question: "What do you want your actual days to look like?",
    guide:
      "Describe one ordinary day of a week in the life you actually want — not the highlight-reel version, the Tuesday version. Where are you? Who's around? What does the day actually feel like?",
    test: "There's no correct answer — only the answer that's actually true for you, versus the one you think you're supposed to give.",
  },
  {
    id: "principles",
    dir: "W",
    name: "Principles",
    question: "What will you actually protect, even when it costs you?",
    guide:
      "Values tell you what matters. Principles tell you what you'll do about it when it's inconvenient.",
    test: "A principle you've never had to defend isn't a principle yet. It's just a nice idea.",
  },
] as const;

export type CompassPartId = (typeof COMPASS_PARTS)[number]["id"];

export const MINDSETS = [
  {
    id: "victim",
    name: "The Victim",
    line: "Nothing that happens today is really down to me.",
    body: "A fixed mindset wearing the shape of bad luck. Everything that goes wrong gets filed under external causes — an unfair lecturer, a rigged system, other people's fault.",
  },
  {
    id: "follower",
    name: "The Follower",
    line: "Someone else seems to have it figured out.",
    body: "Senses that something needs to change and looks outward for the answer. It can quietly keep you fixed — or, with a genuine role model, be a real first step towards a growth mindset.",
  },
  {
    id: "director",
    name: "The Director",
    line: "A handful of small, deliberate steps back towards my own direction.",
    body: "Starts the day having already decided, at least roughly, which direction they're moving in — because they have an actual Life Compass to check against.",
  },
] as const;

export type MindsetId = (typeof MINDSETS)[number]["id"];

export type Tool = {
  id: string;
  n: number | null;
  name: string;
  part: 1 | 2 | 3;
  purpose: string;
  when: string;
  steps: string[];
  note?: string;
  home: string; // route where this tool lives in the prototype
};

/** The fifteen tools of The Complete Toolkit, in book order. */
export const TOOLS: Tool[] = [
  {
    id: "origin-audit",
    n: 1,
    name: "The Origin Audit",
    part: 1,
    purpose:
      "Find out which of your beliefs are genuinely yours, and which were inherited without question.",
    when: "You want to know if a belief is genuinely yours",
    steps: [
      "Write down five things you believe about yourself or your life. Don't overthink the list — the first five that come to mind are usually the most honest.",
      "Next to each one, ask: where did this actually come from? Be specific — not “society,” but the actual person, platform, or moment.",
      "For anything unclear, run two shortcuts. The 3am test: what do you actually think about this, alone, with no one to impress? The removal experiment: if the source disappeared for a week, would the belief survive?",
      "You'll end up with beliefs that are clearly yours, clearly inherited, or genuinely mixed. All three are useful information.",
    ],
    home: "/my/compass",
  },
  {
    id: "compass-draft",
    n: 2,
    name: "The Compass Draft",
    part: 1,
    purpose: "Turn vague self-knowledge into a working Life Compass, four questions.",
    when: "You're starting or resetting your sense of direction",
    steps: [
      "Values — Name one cause or issue you'd want your life to make a dent in. Run the hollow test: would success at something impressive but unrelated still feel meaningful?",
      "Character — Think of someone you admire. Write three words describing who they are, not what they've achieved. Circle the one that matters most.",
      "Experiences and lifestyle — Describe one ordinary Tuesday in the life you actually want. Not the highlight reel — the real, boring texture of the day.",
      "Principles — Finish this sentence: “Even if it cost me ___, I would never compromise on ___.”",
    ],
    note: "This is a first draft, not a final answer. Revisit it using tool #15, the Compass Revisit.",
    home: "/my/compass",
  },
  {
    id: "three-cards",
    n: 3,
    name: "The Three Cards",
    part: 1,
    purpose: "Understand that which mindset you're starting the day with is a choice.",
    when: "You remember your mindset is a choice",
    steps: [
      "Place three cards on your nightstand, one for each mindset — Victim, Follower, Director — so they're the first thing you see when you wake up, before your phone.",
      "Each morning, before getting up, look at the three cards and ask honestly: which one am I actually about to become today, if I don't choose otherwise?",
      "Then choose the Director on purpose — not because Victim or Follower are shameful places to notice yourself, but because noticing is the whole point.",
    ],
    home: "/my/compass",
  },
  {
    id: "energy-audit",
    n: 4,
    name: "The Energy Audit",
    part: 2,
    purpose: "Find your real energy patterns, rather than the ones you assume you have.",
    when: "You don't know when you actually have capacity",
    steps: [
      "Track one ordinary day, hour by hour. Rate your energy 1–5 at each point. Don't try to fix anything yet — just observe.",
      "Look for patterns. When are my actual peaks, not when I think I should be sharp? What happens right before my crashes? What's actually restoring me, versus what just distracts me?",
      "Schedule your hardest work in your genuine peak hours, not whenever the deadline happens to land.",
    ],
    home: "/my/system",
  },
  {
    id: "decision-sort",
    n: 5,
    name: "The Decision Sort",
    part: 2,
    purpose:
      "Separate what's urgent from what's actually important, so your day isn't run by whatever shouts loudest.",
    when: "Your day feels reactive instead of chosen",
    steps: [
      "For each task, ask: is it urgent? A real deadline or consequence, or does it just feel pressured?",
      "Then ask: is it important? Does it move you towards your Compass — or just relieve short-term discomfort?",
      "Urgent and important: do now. Important, not urgent: schedule deliberately — this is where compass-aligned work lives. Urgent, not important: handle fast, minimise time. Neither: question whether it deserves any time at all.",
    ],
    home: "/my/system",
  },
  {
    id: "focus-environment",
    n: null,
    name: "Designing Your Focus Environment",
    part: 2,
    purpose:
      "Rather than relying on willpower in the moment, redesign the environment before you start.",
    when: "Your attention keeps leaving the thing you chose",
    steps: [
      "Pre-commit before you begin. Decide in advance what you won't touch for the next block of time — phone in another room, specific tabs closed.",
      "Protect one genuine block of uninterrupted time, rather than scattering focus thinly across a whole day. Even 40–60 minutes of true focus tends to outperform hours of fragmented attention.",
      "Let your mind wander on purpose, at the right time. The goal isn't zero distraction ever — it's choosing when your mind is allowed to drift.",
      "Protect your sleep the night before. Sleep isn't a luxury; it's essential for being able to sustain focus at all.",
    ],
    note: "The chapter 5 tool. It is not one of the fifteen numbered tools in The Complete Toolkit.",
    home: "/my/system",
  },
  {
    id: "if-then-plan",
    n: 6,
    name: "The If-Then Plan",
    part: 2,
    purpose: "Close the gap between intending to do something and actually starting it.",
    when: "You keep intending to start something and don't",
    steps: [
      "Write one sentence in this exact structure: “If it's [specific time/trigger], then I will [specific action], at [specific location].”",
      "Add a second layer: shrink the first action to something almost too small to resist — “write one sentence,” not “write the essay.” Starting, not finishing, is usually the real barrier.",
    ],
    home: "/my/system",
  },
  {
    id: "habit-stack",
    n: 7,
    name: "The Habit Stack",
    part: 2,
    purpose: "Make a new behaviour automatic by attaching it to one that already is.",
    when: "You want an action to stop requiring willpower",
    steps: [
      "Identify an existing automatic habit (making coffee, brushing teeth).",
      "Attach the new habit directly to it: “After I [existing habit], I will [new habit] for two minutes.”",
      "Keep the new habit small enough (two minutes or less) that skipping it would feel more effortful than doing it.",
      "The bar for success is showing up, not the outcome. Consistency first; scale comes later on its own.",
    ],
    home: "/my/system",
  },
  {
    id: "after-action-review",
    n: 8,
    name: "The After-Action Review",
    part: 2,
    purpose: "Turn any result, good or bad, into a specific, usable improvement.",
    when: "Something just finished, well or badly",
    steps: [
      "What did I expect to happen?",
      "What actually happened?",
      "What, specifically, will I do differently next time?",
    ],
    note: "The third answer must be concrete enough for your future self to act on without relying on willpower. “I'll try harder” isn't an answer.",
    home: "/my/system",
  },
  {
    id: "capital-map",
    n: 9,
    name: "The Capital Map",
    part: 2,
    purpose:
      "Identify which forms of capital are strong, developing, or a genuine gap — and treat any gap as buildable rather than a personal failing.",
    when: "Progress feels harder than it should, for reasons you can't name",
    steps: [
      "Rate each of the four forms of capital: strong / developing / gap. Financial — freedom from constant money-stress. Cultural — qualifications, credentials, fluency in a given setting. Social — the relationships and networks you can draw on. Institutional — comfort navigating forms, deadlines and bureaucratic systems.",
      "For each gap: what's the smallest step that would build this, starting this month? Something concrete — one conversation, one connection, one form actually understood.",
    ],
    home: "/my/system",
  },
  {
    id: "amplifier-check",
    n: 10,
    name: "The Amplifier Check",
    part: 2,
    purpose: "Use AI to strengthen your thinking rather than replace it.",
    when: "You're about to open an AI tool for academic work",
    steps: [
      "Before using AI for anything academic, ask: “Am I using this to do the thinking, or to check my thinking?”",
      "Doing the thinking → pause. This is where dependency quietly starts, and where your Learning engine gets nothing real to work with.",
      "Checking the thinking → proceed. Use it to pressure-test your own draft, argue the opposing case, or spot patterns across feedback — after you've done the first attempt yourself.",
    ],
    note: "Always check this against your own institution's academic integrity policy. This tool sits alongside that policy, not in place of it.",
    home: "/my/system",
  },
  {
    id: "achievement-trace",
    n: 11,
    name: "The Achievement Trace",
    part: 3,
    purpose:
      "When a result disappoints (or exceeds expectations), find out which engine actually produced it instead of defaulting to “try harder” or “I got lucky.”",
    when: "A result disappointed or surprised you",
    steps: [
      "Trace the result back through all eight engines: from Energy to Decisions to Focus to Execution to Habits to Learning to Support to AI.",
      "Usually one or two engines, not all eight, explain the gap. Naming which ones turns a vague disappointment into a specific, fixable finding.",
    ],
    home: "/my/development",
  },
  {
    id: "sustainability-check",
    n: 12,
    name: "The Sustainability Check",
    part: 3,
    purpose:
      "Check whether your current pace can actually continue before it forces the question itself.",
    when: "You've been pushing hard for a while",
    steps: [
      "Could I keep this pace for another six months without anything breaking?",
      "Is my recovery actually recovery, or a different kind of depletion (e.g. scrolling instead of resting)?",
      "Am I noticing this myself — or has someone else started noticing it for me first?",
    ],
    note: "Important: if what surfaces here feels like more than ordinary tiredness or stress — persistent low mood, dread, or real difficulty coping — this is a moment for a GP, counsellor, or student support services, not a productivity fix.",
    home: "/my/development",
  },
  {
    id: "relationship-audit",
    n: 13,
    name: "The Relationship Audit",
    part: 3,
    purpose: "Catch a relationship quietly running low before it goes quiet altogether.",
    when: "Someone who matters has gone quiet",
    steps: [
      "Am I actually present when I'm with them, or just physically there?",
      "Is this relationship running on deposits, or only withdrawals?",
    ],
    note: "The output is usually one specific relationship needing one deliberate deposit — a real conversation, an actual visit, presence without a phone on the table.",
    home: "/my/development",
  },
  {
    id: "impact-check",
    n: 14,
    name: "The Impact Check",
    part: 3,
    purpose: "Notice when a Core Value has quietly stopped showing up in actual behaviour.",
    when: "Your values feel more like a memory than a practice",
    steps: [
      "When did I last do something, however small, that actually connected to this?",
      "Is this value showing up in my week — or only in a document I wrote once?",
      "If a stranger watched my last month with no context, would they guess this mattered to me?",
    ],
    note: "Impact doesn't need to be large to count. One honest, repeated action is enough to register as real.",
    home: "/my/development",
  },
  {
    id: "compass-revisit",
    n: 15,
    name: "The Compass Revisit",
    part: 3,
    purpose: "Keep your Life Compass accurate as you actually change.",
    when: "Six months (or more) have passed since your last check",
    steps: [
      "Pull out your original Compass Draft.",
      "Go through all four elements — Values, Character, Experiences and Lifestyle, Principles — honestly.",
      "Keep what still holds. Update what doesn't.",
      "Set the next revisit date before you close the page.",
    ],
    note: "A compass that hasn't shifted at all after a year of real engine-work is more suspicious than one that has. Change here isn't failure — it's the system working.",
    home: "/my/compass",
  },
];

export const TOOL_BY_ID = Object.fromEntries(TOOLS.map((t) => [t.id, t])) as Record<string, Tool>;
