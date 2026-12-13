/**
 * The Learning Circle: NOTICE → BEST GUESS → TRY SOMETHING → LEARN → REBOOT.
 *
 * Source of truth: "REBOOT — Learn How You Operate" (workbook) by Koen
 * Klokgieters. The three flows mirror the workbook's Guided (Part A),
 * Independent (Part B) and Accelerated Circles, with the same prompts.
 */

export type StageId = "notice" | "guess" | "try" | "learn" | "reboot";
export type CircleMode = "guided" | "independent" | "accelerated";

export const STAGES: { id: StageId; name: string; ask: string; color: string }[] = [
  { id: "notice", name: "Notice", ask: "What's going on?", color: "var(--color-teal)" },
  { id: "guess", name: "Best Guess", ask: "What could be happening?", color: "var(--color-sun)" },
  { id: "try", name: "Try Something", ask: "Take action", color: "var(--color-ink)" },
  { id: "learn", name: "Learn", ask: "What happened?", color: "var(--color-sage)" },
  { id: "reboot", name: "Reboot", ask: "What's my next move?", color: "var(--color-sky)" },
];

export const MODES: {
  id: CircleMode;
  name: string;
  part: string;
  title: string;
  line: string;
  body: string;
}[] = [
  {
    id: "guided",
    name: "Guided",
    part: "Part A",
    title: "Something feels off.",
    line: "I'm stuck, but I'm not really sure what's going on.",
    body: "Use the Guided Circle when you know something is not working, but you are not yet sure what is really going on. Do not try to diagnose yourself. Start with a moment.",
  },
  {
    id: "independent",
    name: "Independent",
    part: "Part B",
    title: "I want to find out.",
    line: "I already know what I want to explore.",
    body: "For questions you can already see. You do not need the full Guided Circle every time. You know the moves now, so REBOOT gets quieter.",
  },
  {
    id: "accelerated",
    name: "Accelerated",
    part: "Accelerated Circle",
    title: "Less support. Same thinking.",
    line: "The questions already feel natural.",
    body: "Use the Accelerated Circle when the questions already feel natural. If you are using it simply to avoid the thinking, go back. Speed is useful after the capability is there.",
  },
];

export const KCEL = [
  { id: "keep", name: "Keep", line: "Something is useful enough to continue." },
  { id: "change", name: "Change", line: "Adjust the experiment and try again." },
  { id: "explore", name: "Explore", line: "A new question has appeared." },
  { id: "letgo", name: "Let go", line: "This explanation or approach is no longer useful." },
] as const;

export type Field =
  | { kind: "text"; key: string; label: string; hint?: string; rows?: number }
  | { kind: "checks"; key: string; label?: string; options: string[] }
  | { kind: "choice"; key: string; label?: string; options: { id: string; name: string; line?: string }[] }
  | { kind: "quad"; key: string; cells: { id: string; name: string; line: string; cues: string[] }[] }
  | { kind: "recall"; key: string; label: string };

export type Step = {
  stage: StageId;
  kicker: string;
  title: string;
  intro?: string;
  fields: Field[];
  aside?: { title: string; body: string; after?: string };
  whisper?: string; // the small italic line from the workbook margin
  closing?: string;
  /** After this step the Circle leaves the screen: reality gets the next move. */
  gate?: { headline: string; line: string; action: string };
};

const KCEL_FIELD: Field = {
  kind: "choice",
  key: "kcel",
  label: "Keep · Change · Explore · Let go",
  options: KCEL.map((k) => ({ id: k.id, name: k.name, line: k.line })),
};

export const FLOWS: Record<CircleMode, Step[]> = {
  guided: [
    {
      stage: "notice",
      kicker: "Part A · Notice",
      title: "Something feels off.",
      intro: "Which of these feels familiar right now?",
      fields: [
        {
          kind: "checks",
          key: "familiar",
          options: [
            "I keep putting something off.",
            "I start, but I cannot stay with it.",
            "I work hard, but the result is not what I expected.",
            "I feel overwhelmed by what I need to do.",
            "I keep getting distracted.",
            "I know what I should do, but I am not doing it.",
            "Something else feels off.",
          ],
        },
        { kind: "text", key: "gettingToMe", label: "What's getting to me most?" },
        {
          kind: "text",
          key: "moment",
          label: "The moment",
          hint: "Pick one recent moment when you noticed it.",
          rows: 2,
        },
      ],
      whisper: "They're clues, not a score.",
    },
    {
      stage: "notice",
      kicker: "Part A · Look closer",
      title: "Describe it. Don't explain it.",
      intro:
        "For now, stay close to what you could have seen or heard. You do not need to know why it happened yet.",
      fields: [
        { kind: "text", key: "noticeWhen", label: "I notice that when…", rows: 2 },
        { kind: "text", key: "iOften", label: "I often…", rows: 2 },
      ],
      whisper: "Observation first. Explanation later.",
      aside: {
        title: "Sam's moment",
        body: "Sam had an assignment open, read the instructions again, opened a messaging tab and spent the next twenty minutes answering messages.",
        after: "That is different from writing: “Sam is lazy.” One describes the moment. The other judges it.",
      },
    },
    {
      stage: "notice",
      kicker: "Part A · Look closer",
      title: "Slow the moment down.",
      intro: "Moments become easier to understand when you stop treating them as one big blur.",
      fields: [
        { kind: "text", key: "justBefore", label: "Just before" },
        { kind: "text", key: "theMoment", label: "The moment" },
        { kind: "text", key: "didNext", label: "What I did next" },
      ],
    },
    {
      stage: "notice",
      kicker: "Part A · Look closer",
      title: "Look around the moment.",
      intro: "You've looked at what happened. Now look around it. What else was going on?",
      fields: [
        {
          kind: "quad",
          key: "around",
          cells: [
            {
              id: "task",
              name: "Task",
              line: "What I was trying to do",
              cues: ["Demands", "Clarity", "Complexity", "Meaning"],
            },
            {
              id: "me",
              name: "Me",
              line: "What was going on with me",
              cues: ["Energy", "Thoughts", "Emotions", "Confidence", "Habits"],
            },
            {
              id: "people",
              name: "People",
              line: "Who was — or wasn't — around",
              cues: ["Expectations", "Support", "Influence", "Relationships"],
            },
            {
              id: "place",
              name: "Place",
              line: "Where I was",
              cues: ["Environment", "Distractions", "Resources", "Atmosphere"],
            },
          ],
        },
        { kind: "text", key: "standsOut", label: "What stands out?" },
      ],
      whisper: "That's enough. You're collecting clues, not explaining them.",
    },
    {
      stage: "notice",
      kicker: "Part A · Look closer",
      title: "Do I recognise this?",
      intro:
        "One moment can be random. A pattern becomes more interesting when something similar happens again.",
      fields: [
        {
          kind: "text",
          key: "anotherMoment",
          label: "Another moment when something similar happened",
          rows: 2,
        },
        { kind: "text", key: "stuckWhen", label: "I seem to get stuck when…" },
        { kind: "text", key: "tendTo", label: "And when that happens, I tend to…" },
      ],
    },
    {
      stage: "guess",
      kicker: "Look closer → Make a Best Guess",
      title: "So… what do you think is going on?",
      intro:
        "You have some clues. You do not need certainty. Make a first guess about what might be happening.",
      fields: [{ kind: "text", key: "maybe", label: "Maybe…", rows: 3 }],
      whisper: "A guess is not a diagnosis. It is something you can test.",
    },
    {
      stage: "guess",
      kicker: "Make a Best Guess",
      title: "Could it be something else?",
      intro: "Before you settle on your first explanation, look at it from a few other angles.",
      fields: [
        {
          kind: "checks",
          key: "angles",
          options: [
            "What am I assuming about myself here?",
            "What am I assuming about the task?",
            "What else was different in moments when this went better?",
            "What might I be avoiding — uncertainty, boredom, effort, getting it wrong, something else?",
            "What in the situation could be making this harder than it needs to be?",
            "If my first explanation were wrong, what else might fit the clues?",
          ],
        },
        { kind: "text", key: "anglesNote", label: "Notes", rows: 2 },
      ],
      whisper: "You do not have to answer every question. Use the one that makes you look again.",
    },
    {
      stage: "guess",
      kicker: "Make a Best Guess",
      title: "What's your Best Guess?",
      intro:
        "A Best Guess is not the final truth. It is the explanation that currently seems useful enough to test.",
      fields: [
        { kind: "text", key: "guessWhen", label: "Maybe I get stuck when…" },
        { kind: "text", key: "guessBecause", label: "Because…" },
      ],
      whisper: "Good enough to test is good enough.",
      aside: {
        title: "Sam's Best Guess",
        body: "Sam first thought the problem was discipline. Looking closer, Sam noticed the switching usually started when the next step was unclear. A more useful Best Guess became: “Maybe I switch away when I cannot see what to do next.”",
      },
      closing: "Enough thinking. You have something worth trying.",
    },
    {
      stage: "try",
      kicker: "Part A · Try something",
      title: "What could I try?",
      intro:
        "Do not design a new life. Design a small move that could give you useful information about your Best Guess.",
      fields: [
        { kind: "text", key: "couldTry", label: "I could try…", rows: 2 },
        {
          kind: "checks",
          key: "small",
          label: "Make it small enough to actually do.",
          options: [
            "I can try it once.",
            "I can tell when I have done it.",
            "I can notice what happens.",
            "It does not depend on becoming a different person first.",
          ],
        },
      ],
      aside: {
        title: "Sam tries something",
        body: "Sam decides that before switching away from an unclear task, the next move will be to write down one concrete next step — even if it is tiny.",
        after: "Sam's result doesn't matter now. Yours does.",
      },
    },
    {
      stage: "try",
      kicker: "Part A · Before reality",
      title: "Before you close this…",
      intro:
        "Write what you genuinely expect, not what you hope will happen. Your expectation gives reality something to disagree with.",
      fields: [
        { kind: "text", key: "seeIf", label: "I want to see if…" },
        { kind: "text", key: "iThink", label: "I think…", rows: 2 },
      ],
      closing: "Do one thing now.",
      gate: {
        headline: "Now close this.",
        line: "Your next step isn't on the next page.",
        action: "Reality gets the next move",
      },
    },
    {
      stage: "learn",
      kicker: "Part A · Return",
      title: "Okay. You're back.",
      intro: "Something happened. Now we have something to learn from. Did you get to try it?",
      fields: [
        {
          kind: "choice",
          key: "didTry",
          options: [
            { id: "yes", name: "Yes" },
            { id: "sortof", name: "Sort of" },
            { id: "no", name: "Not this time" },
          ],
        },
        { kind: "text", key: "whatHappened", label: "What actually happened?", rows: 3 },
      ],
      whisper:
        "All three answers can tell you something. If you did not try it, do not turn that into a verdict. Notice what happened instead.",
    },
    {
      stage: "learn",
      kicker: "Part A · Learn",
      title: "I thought… / Reality…",
      fields: [
        { kind: "recall", key: "iThink", label: "Before reality, I thought…" },
        { kind: "text", key: "different", label: "What was different from what I expected?", rows: 2 },
        { kind: "text", key: "surprised", label: "What really surprised me?", rows: 2 },
        { kind: "text", key: "whySurprised", label: "Why did that surprise me?" },
      ],
      whisper:
        "Surprise is useful because it shows you where reality differed from your assumptions.",
    },
    {
      stage: "reboot",
      kicker: "Part A · Learn → Reboot",
      title: "So… what do I know now?",
      intro:
        "You do not need a grand insight. Finish the Circle with something that is more useful than what you knew before.",
      fields: [
        {
          kind: "text",
          key: "knowNow",
          label: "One thing I now understand about how I operate…",
          hint: "Zoom out: what does this tell me about my system?",
          rows: 2,
        },
        KCEL_FIELD,
        { kind: "text", key: "takeWith", label: "I'll take this with me" },
      ],
      closing: "You don't Reboot because you failed. You Reboot because you learned.",
    },
  ],

  independent: [
    {
      stage: "notice",
      kicker: "Part B · Question",
      title: "What do I want to find out?",
      fields: [
        { kind: "text", key: "findOut", label: "I want to find out whether…", rows: 2 },
        {
          kind: "choice",
          key: "canExperience",
          label: "Can experience help you answer this?",
          options: [
            { id: "yes", name: "Yes", line: "I can try something and observe what happens." },
            {
              id: "notyet",
              name: "Not yet",
              line: "I may need to make the question smaller or clearer.",
            },
          ],
        },
        { kind: "text", key: "couldTry", label: "What could I try?", rows: 2 },
        { kind: "text", key: "attention", label: "What will I pay attention to?" },
      ],
      whisper: "Make it small enough to actually do.",
    },
    {
      stage: "try",
      kicker: "Part B · Before reality",
      title: "Before reality.",
      fields: [
        { kind: "text", key: "seeIf", label: "I want to see if…" },
        { kind: "text", key: "iThink", label: "I think…", rows: 3 },
      ],
      closing: "Do one thing now.",
      gate: {
        headline: "Close the book.",
        line: "Reality gets the next move.",
        action: "Go and try it",
      },
    },
    {
      stage: "learn",
      kicker: "Part B · Return",
      title: "What actually happened?",
      fields: [
        { kind: "text", key: "whatHappened", label: "What actually happened?", rows: 3 },
        { kind: "recall", key: "iThink", label: "Before reality, I thought…" },
        { kind: "text", key: "different", label: "Anything different?" },
        { kind: "text", key: "surprised", label: "What really surprised me?", rows: 2 },
        { kind: "text", key: "whySurprised", label: "Why?" },
      ],
    },
    {
      stage: "reboot",
      kicker: "Part B · Learn",
      title: "So… what do I know now?",
      fields: [
        { kind: "text", key: "knowNow", label: "So… what do I know now?", rows: 3 },
        KCEL_FIELD,
        { kind: "text", key: "takeWith", label: "I'll take this with me" },
      ],
      whisper: "Another question? Start another Circle.",
    },
  ],

  accelerated: [
    {
      stage: "try",
      kicker: "Accelerated · Before",
      title: "What do I want to find out?",
      fields: [
        { kind: "text", key: "findOut", label: "What do I want to find out?" },
        { kind: "text", key: "couldTry", label: "I'll try…", rows: 2 },
        { kind: "text", key: "iThink", label: "I think…", rows: 2 },
      ],
      gate: { headline: "Go try it.", line: "Reality gets the next move.", action: "Go try it" },
    },
    {
      stage: "reboot",
      kicker: "Accelerated · After",
      title: "What happened?",
      fields: [
        { kind: "text", key: "whatHappened", label: "What happened?", rows: 2 },
        { kind: "text", key: "surprised", label: "What really surprised me?", rows: 2 },
        { kind: "text", key: "knowNow", label: "So… what do I know now?", rows: 2 },
        KCEL_FIELD,
      ],
      closing:
        "Eventually, you won't need this page. Because you'll know how to make your own next move.",
    },
  ],
};

/** Index of the first step after the reality gate, per mode. */
export const RETURN_STEP: Record<CircleMode, number> = {
  guided: FLOWS.guided.findIndex((s) => s.gate) + 1,
  independent: FLOWS.independent.findIndex((s) => s.gate) + 1,
  accelerated: FLOWS.accelerated.findIndex((s) => s.gate) + 1,
};

/** "Sometimes, don't experiment" — the workbook's boundary, kept verbatim in spirit. */
export const DONT_EXPERIMENT = {
  title: "Sometimes, don't experiment",
  body: [
    "Learning Circles are useful for a lot of things. But not everything needs to become an experiment.",
    "Sometimes what you're dealing with feels too big, too serious or simply too difficult to carry on your own.",
    "When that happens, the useful next step may not be “What could I try?” It may be “Who could I talk to?”",
    "A friend. Someone you trust. A lecturer, coach or someone whose job is to help. You do not have to figure everything out by yourself.",
  ],
  close: "Asking for help is also a next move.",
};
