"use client";

import { Compass, Users } from "lucide-react";
import { Shell } from "@/components/shell/Shell";
import { COHORT } from "@/lib/sample/cohort";

const NAV = [
  { href: "/facilitator", label: "My cohort", icon: Users },
  { href: "/facilitator/craft", label: "The craft", icon: Compass },
];

export default function FacilitatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell
      area="Facilitator environment"
      nav={NAV}
      footer={
        <div className="rounded-2xl bg-sand/70 p-3 text-[12px] leading-relaxed text-mist">
          <p className="font-semibold text-ink">{COHORT.name} · sample cohort</p>
          <p>{COHORT.programme}</p>
          <p className="mt-1">Invented students. Sam's row reads live from the personal demo account.</p>
        </div>
      }
    >
      {children}
    </Shell>
  );
}
