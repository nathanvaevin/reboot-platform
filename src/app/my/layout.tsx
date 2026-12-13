"use client";

import { Activity, Bot, Compass, Home, Library, RefreshCw, Settings2 } from "lucide-react";
import { Shell } from "@/components/shell/Shell";
import { useStore } from "@/lib/store";

const NAV = [
  { href: "/my", label: "My Dashboard", icon: Home },
  { href: "/my/compass", label: "My Life Compass", icon: Compass },
  { href: "/my/system", label: "My Operating System", icon: Settings2 },
  { href: "/my/circles", label: "My Learning Circles", icon: RefreshCw },
  { href: "/my/development", label: "My Development", icon: Activity },
  { href: "/my/tools", label: "My Resources", icon: Library },
  { href: "/my/companion", label: "My AI Companion", icon: Bot, soon: true },
];

export default function MyLayout({ children }: { children: React.ReactNode }) {
  const { ready, state, reset } = useStore();
  return (
    <Shell
      area="Personal platform"
      nav={NAV}
      footer={
        ready && (
          <div className="rounded-2xl bg-sand/70 p-3 text-[12px] leading-relaxed text-mist">
            <p className="font-semibold text-ink">
              {state.me.name || "You"}
              {state.me.demo && " · demo account"}
            </p>
            <p>Stored in this browser only.</p>
            {state.me.demo ? (
              <button onClick={() => reset("blank", "")} className="mt-1 font-semibold text-teal-deep hover:underline">
                Clear Sam's data and start blank
              </button>
            ) : (
              <button
                onClick={() => {
                  if (confirm("This replaces everything you have written in this browser with Sam's demo account. Continue?")) reset("sam");
                }} className="mt-1 font-semibold text-teal-deep hover:underline">
                Load Sam's demo account
              </button>
            )}
          </div>
        )
      }
    >
      {children}
    </Shell>
  );
}
