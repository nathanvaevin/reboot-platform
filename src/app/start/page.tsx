"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, GraduationCap, LayoutDashboard, UserRound } from "lucide-react";
import { Button, Kicker, Logo } from "@/components/ui";
import { useStore } from "@/lib/store";

export default function StartPage() {
  const router = useRouter();
  const { ready, state, reset } = useStore();
  const [name, setName] = useState("");
  const continuing = ready && !state.me.demo && state.me.name;

  return (
    <main className="relative flex min-h-screen flex-col">
      <div className="paper-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_65%)]" />
      <div className="relative mx-auto w-full max-w-6xl px-5 py-8 sm:px-8">
        <Link href="/"><Logo /></Link>
        <div className="mt-16 max-w-2xl">
          <Kicker>Get started</Kicker>
          <h1 className="display mt-5 text-[clamp(2.4rem,5.5vw,4.2rem)]">Which environment would you like to open?</h1>
          <p className="mt-5 text-[16.5px] leading-relaxed text-mist">
            This is a product prototype. There are no accounts or passwords yet: each door opens a working environment
            whose data lives in this browser only.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <section className="flex flex-col rounded-[2rem] border border-line bg-card p-7 shadow-soft">
            <UserRound className="text-teal" />
            <h2 className="display-sm mt-5 text-[1.6rem]">Personal REBOOT platform</h2>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              Dashboard, Life Compass, the eight engines, Learning Circles and development.
            </p>
            <div className="mt-6 grid gap-3">
              {continuing && (
                <Button href="/my" variant="sun">
                  Continue as {state.me.name} <ArrowRight size={16} />
                </Button>
              )}
              <Button
                onClick={() => {
                  if (!state.me.demo) {
                    const hasWork = state.me.circles.length > 0 || state.me.beliefs.some((b) => b.text.trim()) || !!state.me.compass.cause.trim();
                    if (hasWork && !confirm("This replaces what you have written in this browser with Sam's demo account. Continue?")) return;
                    reset("sam");
                  }
                  router.push("/my");
                }}
              >
                Explore as Sam <ArrowRight size={16} />
              </Button>
              <p className="text-xs leading-relaxed text-mist">
                Sam is the composite student from the books. The demo account is filled with Sam's worked examples.
              </p>
              <form
                className="mt-2 flex gap-2 border-t border-line pt-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!name.trim()) return;
                  if (continuing && !confirm("This clears what you have written in this browser and starts a new blank account. Continue?")) return;
                  reset("blank", name.trim());
                  router.push("/my");
                }}
              >
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your first name"
                  aria-label="Your first name"
                  className="min-w-0 flex-1 rounded-full border border-line bg-paper px-4 py-2 text-sm focus:border-teal focus:outline-none"
                />
                <Button type="submit" variant="outline" size="sm" disabled={!name.trim()}>
                  Start blank
                </Button>
              </form>
            </div>
          </section>

          <section className="flex flex-col rounded-[2rem] border border-line bg-card p-7 shadow-soft">
            <GraduationCap className="text-how" />
            <h2 className="display-sm mt-5 text-[1.6rem]">Facilitator environment</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">
              A cohort view built on the Coaching Rhythm and the five Anchor Encounters — showing participation and
              what students chose to share, never their private reflections.
            </p>
            <Button href="/facilitator" variant="outline" className="mt-6">
              Open as facilitator <ArrowRight size={16} />
            </Button>
          </section>

          <section className="flex flex-col rounded-[2rem] border border-line bg-card p-7 shadow-soft">
            <LayoutDashboard className="text-who" />
            <h2 className="display-sm mt-5 text-[1.6rem]">Administration & CRM</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">
              Contacts, organisations, the sales pipeline, programmes, activities and reporting — on invented sample
              data, kept separate from personal development content.
            </p>
            <Button href="/admin" variant="outline" className="mt-6">
              Open as administrator <ArrowRight size={16} />
            </Button>
          </section>
        </div>
      </div>
    </main>
  );
}
