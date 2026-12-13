import type { Metadata } from "next";
import { Button, Kicker, Whisper } from "@/components/ui";

export const metadata: Metadata = { title: "About Koen Klokgieters" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-8 lg:pt-28">
      <Kicker>About Koen Klokgieters</Kicker>
      <h1 className="display mt-6 max-w-4xl text-[clamp(2.4rem,6vw,4.6rem)]">
        “I learned how to build a system that helped me keep moving forward, even when life became complicated.”
      </h1>

      <div className="mt-16 grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-5 text-[17px] leading-relaxed text-ink/85">
          <p>
            Koen Klokgieters is the author of REBOOT and the intellectual founder of the Student Operating System. He
            has worked as an entrepreneur, consultant, lecturer and coach, and across those settings with hundreds of
            students and professionals.
          </p>
          <p>
            His own student journey did not go according to plan. He struggled at secondary school, found himself in a
            bachelor's programme that wasn't right for him, and later completed his master's degree while working more
            than full-time — graduating in the year his first son was born. Not, as he puts it, because he was more
            intelligent than anyone else, but because over time he learned how to build a system.
          </p>
          <p>
            That is what REBOOT is about. Not a collection of quick fixes or motivational clichés, but a practical
            Operating System for students: a framework that helps you create structure, make better decisions, manage
            stress and steadily move towards the future you want to build.
          </p>
          <Whisper>
            “That's why I don't believe in the myth of the self-made student. Success is something we build together.”
          </Whisper>
          <p>
            As a lecturer in higher education, Koen also wrote REBOOT for the people who support students. The
            Facilitator Guide turns on one question: what is the least amount of support this student needs to make
            their own next move?
          </p>
        </div>

        <aside className="space-y-4">
          <div className="rounded-3xl bg-ink p-7 text-paper">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sun">The principle</p>
            <p className="display mt-3 text-[2.1rem]">Learn. Earn. Return.</p>
            <p className="mt-4 text-sm leading-relaxed text-paper/70">
              Keep learning. Use what you learn to build something meaningful. Then give your knowledge and experience
              back to the next generation.
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-card p-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">Published by</p>
            <p className="mt-2 text-[15px] font-semibold">InnoPlot Academy</p>
            <p className="text-sm text-mist">Delden, The Netherlands · InnoPlot.com</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button href="/books" size="sm" variant="outline">The books</Button>
              <Button href="/contact" size="sm">Contact</Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
