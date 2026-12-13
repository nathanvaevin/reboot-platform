/**
 * Facilitator methodology.
 *
 * Source of truth: "REBOOT — Facilitator Guide: Supporting Students to Learn
 * How They Operate" by Koen Klokgieters. Wording is kept close to the guide.
 */

import type { StageId } from "./circle";

export type RoleId = "mirror" | "challenger" | "scaffold" | "release" | "safety";

export const ROLES: {
  id: RoleId;
  name: string;
  line: string;
  body: string;
  asks: string[];
  release: string;
}[] = [
  {
    id: "mirror",
    name: "Mirror",
    line: "Help the student see.",
    body: "Students often bring interpretations into a coaching conversation rather than observations. The Mirror brings the student back to reality — to distinguish what happened from what they think it means.",
    asks: [
      "What actually happened?",
      "Can you take me through the last time you noticed this?",
      "What happened immediately before that?",
      "What could I have seen if I had been sitting beside you?",
    ],
    release:
      "Release when the student can see the situation clearly enough to continue thinking without you. Do not keep asking Mirror questions simply because you have more questions available.",
  },
  {
    id: "challenger",
    name: "Challenger",
    line: "Help the student think.",
    body: "A Best Guess is not a diagnosis. The Challenger helps the student resist becoming too attached to the first explanation. The purpose is productive uncertainty — not replacing the student's explanation with a better one.",
    asks: [
      "What makes you think that?",
      "What are you assuming?",
      "Could something else explain what happened?",
      "When does this not happen? What was different then?",
      "What would you expect to see if your Best Guess were right?",
    ],
    release:
      "Release when the student has enough uncertainty to become curious again. The goal is not endless reflection. The goal is movement.",
  },
  {
    id: "scaffold",
    name: "Scaffold",
    line: "Help the student move.",
    body: "Sometimes students can see what is happening and have a reasonable Best Guess, but still cannot translate that into action. Temporarily provide structure. Scaffolding should build capability, not replace it.",
    asks: [
      "What could you try?",
      "Could you make that smaller?",
      "Could you test it once rather than redesign your entire week?",
      "What would give you useful information before we meet again?",
    ],
    release:
      "Never provide more structure than the student needs for the next move. If they can take the next step without you, stop helping.",
  },
  {
    id: "release",
    name: "Release",
    line: "Give the system back.",
    body: "Release is not a fourth coaching role. It is the movement that makes the other three developmental. Without Release, Mirror can become interrogation, Challenge can become direction and Scaffolding can become dependency.",
    asks: ["What do you think?", "Which one would you choose?", "What will you try?", "What is your next move?"],
    release: "Sometimes Release means saying nothing at all. Silence gives the student somewhere to think.",
  },
  {
    id: "safety",
    name: "Safety Net",
    line: "Know when this is no longer a coaching question.",
    body: "Not everything a student brings into REBOOT should become an experiment. Your responsibility is not to diagnose the student. It is to recognise the boundary of your role and help the student connect with appropriate support.",
    asks: [
      "Is this still primarily a developmental learning issue?",
      "Am I competent and authorised to support what is emerging?",
      "Is continuing this conversation likely to help the student?",
      "Does someone else have a responsibility or expertise that is now more appropriate?",
      "Is there a concern about the student's safety or the safety of someone else?",
    ],
    release:
      "If the final question is relevant, follow your institution's safeguarding procedure rather than the ordinary REBOOT process. The Learning Circle never overrides professional responsibility.",
  },
];

export const READING: Record<
  StageId,
  { question: string; trying: string; blockage: string; listen: string[]; role: string; ready: string }
> = {
  notice: {
    question: "Can the student see what is actually happening?",
    trying: "See what is happening",
    blockage: "Labels instead of observations",
    listen: [
      "Broad statements, and words such as always and never",
      "Personality labels",
      "Explanations presented as facts",
      "Conclusions without a specific situation underneath them",
    ],
    role: "Mirror",
    ready:
      "The student can describe a sufficiently concrete situation without immediately turning it into a judgement about themselves or somebody else.",
  },
  guess: {
    question: "Can the student hold an explanation lightly?",
    trying: "Make sense of it",
    blockage: "Certainty too quickly",
    listen: [
      "Certainty without evidence",
      "A single explanation for a complex situation",
      "Explanations borrowed from social media, friends, personality tests or previous feedback",
      "A solution already embedded in the explanation",
      "Looking to you for confirmation: “That's probably it, right?”",
    ],
    role: "Challenger",
    ready: "“I don't know whether this is the explanation, but it seems plausible enough to test.”",
  },
  try: {
    question: "Can the student turn thinking into a useful experiment?",
    trying: "Generate new information",
    blockage: "Reflection without action, or an experiment that is too large",
    listen: [
      "More reflection when enough reflection has already happened",
      "Large intentions: “I'm going to become more disciplined.”",
      "Complete system redesigns",
      "Vague experiments, or ones that cannot realistically be observed",
      "Repeated postponement",
    ],
    role: "Scaffold",
    ready:
      "The student knows what they are going to try and what they will pay attention to. Then release — do not coach the experiment while the student is supposed to be experiencing it.",
  },
  learn: {
    question: "Can the student let reality answer?",
    trying: "Read reality",
    blockage: "Success / failure thinking",
    listen: [
      "“It didn't work.” “I failed.”",
      "Selective attention to evidence supporting the original Best Guess",
      "Trying to explain the result before describing it",
      "A desire to abandon the whole process after one unsuccessful experiment",
    ],
    role: "Mirror → Challenger",
    ready:
      "The student can distinguish what happened, from what they expected to happen, from what they now think it might mean. Your first question is “What happened?” — not “Did it work?”",
  },
  reboot: {
    question: "Can the student convert learning into a next move?",
    trying: "Determine the next move",
    blockage: "Looking to the coach for the answer",
    listen: ["“What do you think I should do?”", "Waiting for you to improve their answer"],
    role: "Release",
    ready: "If the student can make a thoughtful next move, let it be theirs.",
  },
};

export const ANCHORS = [
  {
    n: 1,
    name: "Enter",
    sub: "Discover the Student OS",
    body: "Help students understand what REBOOT is and, equally importantly, what it is not. Do not encourage students to analyse everything. The first objective is curiosity.",
    ask: "What is something about the way you operate that you would genuinely like to understand better?",
  },
  {
    n: 2,
    name: "Learn the Moves",
    sub: "Experience the Learning Circle",
    body: "Use a real but manageable situation. This is where more Scaffolding is appropriate. The key is experience, not explanation: students understand the Learning Circle properly when they have completed one.",
    ask: "What did you notice?",
  },
  {
    n: 3,
    name: "Go Individual",
    sub: "Follow your own system",
    body: "Students begin choosing where to focus. Different students may work on different engines. Resist bringing everyone back into the same journey for administrative convenience.",
    ask: "Where are you in your Learning Circle?",
  },
  {
    n: 4,
    name: "Step Back",
    sub: "Notice how you are learning",
    body: "An encounter in which students do not primarily examine their Student OS. They examine how they are using REBOOT. This is development becoming visible to the student.",
    ask: "Which parts of the Learning Circle now happen naturally?",
  },
  {
    n: 5,
    name: "Move Beyond REBOOT",
    sub: "Internalise the capability",
    body: "Shift attention away from completing REBOOT. The most important outcome is not a completed workbook. It is the ability to say: “Something isn't working. I know how to start finding out what is happening.”",
    ask: "What will remain when the module ends?",
  },
] as const;

export const FIELD_KIT = [
  {
    n: "01",
    when: "Before",
    name: "Before You Intervene",
    line: "Pause. Notice. Choose.",
    prompts: [
      "Notice — What is actually happening?",
      "Check — What am I assuming?",
      "Locate — Where has the Learning Circle stopped moving?",
      "Choose — What is the least support needed now?",
    ],
    tag: "Don't solve yet.",
  },
  {
    n: "02",
    when: "During",
    name: "The Learning Circle Conversation",
    line: "Help the student find their next move.",
    prompts: [
      "What actually happened?",
      "What do you think might be going on?",
      "What could you try?",
      "What happened when you tried it?",
      "What will you keep, change, explore or let go?",
    ],
    tag: "Follow the learning. Not the form.",
  },
  {
    n: "03",
    when: "With peers",
    name: "Peer Conversation",
    line: "Help each other think. Don't solve for each other.",
    prompts: [
      "Listen — What is the person actually describing?",
      "Mirror — What did you hear?",
      "Question — What could help them think differently?",
      "Share — Do I have an experience that might be useful as evidence?",
      "Return — What does the person want to try?",
    ],
    tag: "Share experience as evidence, not as prescription.",
  },
  {
    n: "04",
    when: "At the boundary",
    name: "Safety Net Check",
    line: "Know when to step out.",
    prompts: [
      "Is the student safe?",
      "Is this within my role and competence?",
      "Do institutional responsibilities apply?",
      "How can I hand over or involve the right person?",
    ],
    tag: "Stop coaching. Connect to appropriate support.",
  },
  {
    n: "05",
    when: "After",
    name: "Facilitator Reboot",
    line: "Your operating system is in the room too.",
    prompts: [
      "When did I feel the urge to step in?",
      "What made me think the student needed me?",
      "What could I do differently next time?",
      "Did my intervention create movement or dependency?",
      "What will I keep, change, explore or let go?",
    ],
    tag: "Am I supporting or carrying?",
  },
  {
    n: "06",
    when: "Together",
    name: "Team Reboot",
    line: "Build collective judgement without creating a protocol.",
    prompts: [
      "What actually happened?",
      "What did you think was happening?",
      "What did you do, and why?",
      "What else might have been possible?",
      "What happened next?",
      "What are we learning from this?",
    ],
    tag: "Calibrate the compass. Not the route.",
  },
] as const;

export const PRINCIPLES = [
  "Support without taking over.",
  "Challenge without judging.",
  "Structure without creating dependency.",
  "Release as soon as the student can move.",
];
