import { Check, X } from "lucide-react";
import { Card, PageHeader, Pill, Whisper } from "@/components/ui";

const WILL = [
  "Ask contextual questions, in the order of the Learning Circle.",
  "Help you tell an observation from an interpretation.",
  "Challenge an assumption and offer alternative Best Guesses to consider.",
  "Help you shrink an experiment until it is small enough to actually do.",
  "Point to the REBOOT tool that fits what you are describing.",
  "Say so when a person would be a better next step than an experiment.",
];
const WONT = [
  "Diagnose you or assign you a personality type.",
  "Present a guess about you as a fact.",
  "Write your Best Guess, choose your experiment or interpret your result for you.",
  "Read reflections you have not explicitly opened to it.",
];

export default function CompanionPage() {
  return (
    <div>
      <PageHeader
        kicker="My AI Companion"
        title="To check your thinking. Not to do it."
        lead="The Companion follows the same rule the book sets for every AI tool: it amplifies whatever is already running underneath it."
      >
        <Pill tone="sun">Planned for phase 2 · not connected</Pill>
      </PageHeader>

      <div className="rounded-3xl border border-dashed border-ink/25 p-6 text-[15px] leading-relaxed text-mist">
        <strong className="text-ink">Nothing on this page talks to an AI model.</strong> The Companion is designed but not
        built in this prototype, so there is no chat box here pretending otherwise. What follows is the behaviour it
        will be held to.
      </div>

      <div className="mt-6 rounded-[2rem] bg-ink p-8 text-paper sm:p-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sun">The Amplifier Check</p>
        <p className="display mt-4 max-w-3xl text-[clamp(1.7rem,3.4vw,2.6rem)]">“Am I using this to do the thinking, or to check my thinking?”</p>
        <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-paper/70">
          Who just got better at analysing problems — you or the AI? If you outsource the thinking before you have
          learned how to think about the problem yourself, the output may improve while your own capability does not.
        </p>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <Card className="p-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">What it is being designed to do</p>
          <ul className="mt-4 grid gap-3">
            {WILL.map((w) => (
              <li key={w} className="flex gap-3 text-[15px] leading-snug"><Check size={17} className="mt-0.5 shrink-0 text-teal" />{w}</li>
            ))}
          </ul>
        </Card>
        <Card className="p-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose">What it must never do</p>
          <ul className="mt-4 grid gap-3">
            {WONT.map((w) => (
              <li key={w} className="flex gap-3 text-[15px] leading-snug"><X size={17} className="mt-0.5 shrink-0 text-rose" />{w}</li>
            ))}
          </ul>
        </Card>
      </div>
      <Whisper className="mt-8 max-w-2xl">The difference isn't the tool. It's the question you bring to it.</Whisper>
    </div>
  );
}
