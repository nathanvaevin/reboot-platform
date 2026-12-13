"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowLeftRight } from "lucide-react";
import { Logo, cx } from "@/components/ui";
import { useStore } from "@/lib/store";

export type NavItem = { href: string; label: string; icon: LucideIcon; soon?: boolean };

/** Shared frame for the three authenticated environments. */
export function Shell({
  area,
  nav,
  footer,
  children,
}: {
  area: string;
  nav: NavItem[];
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="z-30 border-line bg-card lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:border-r">
        <div className="flex items-center justify-between px-5 py-4 lg:block lg:px-6 lg:pb-2 lg:pt-7">
          <Link href="/" aria-label="REBOOT home">
            <Logo size={20} />
          </Link>
          <p className="flex items-center gap-3 text-[10.5px] font-bold uppercase tracking-[0.2em] text-mist lg:mt-5">
            {area}
            <Link href="/start" className="rounded-full border border-line p-1.5 text-ink/60 lg:hidden" aria-label="Switch environment">
              <ArrowLeftRight size={13} />
            </Link>
          </p>
        </div>
        {/* usePathname is runtime data on dynamic routes, so the links stream in behind Suspense. */}
        <Suspense fallback={<NavLinks area={area} nav={nav} path={null} />}>
          <ActiveNav area={area} nav={nav} />
        </Suspense>
        <div className="hidden space-y-3 border-t border-line p-4 lg:block">
          {footer}
          <Link href="/start" className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-[13px] font-medium text-mist hover:bg-sand hover:text-ink">
            <ArrowLeftRight size={15} /> Switch environment
          </Link>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:py-12">
          {children}
        </div>
      </div>
    </div>
  );
}

function ActiveNav({ area, nav }: { area: string; nav: NavItem[] }) {
  return <NavLinks area={area} nav={nav} path={usePathname()} />;
}

function NavLinks({ area, nav, path }: { area: string; nav: NavItem[]; path: string | null }) {
  const root = nav[0].href;
  const isOn = (href: string) => !!path && (href === root ? path === root : path.startsWith(href));
  return (
    <nav aria-label={area} className="flex gap-1 overflow-x-auto border-t border-line px-3 py-2 lg:mt-3 lg:flex-1 lg:flex-col lg:overflow-visible lg:border-0 lg:px-3">
      {nav.map((n) => {
        const on = isOn(n.href);
        return (
          <Link
            key={n.href}
            href={n.href}
            aria-current={on ? "page" : undefined}
            className={cx(
              "flex shrink-0 items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium transition-colors",
              on ? "bg-ink text-paper" : "text-ink/70 hover:bg-sand hover:text-ink",
            )}
          >
            <n.icon size={17} strokeWidth={1.8} />
            <span>{n.label}</span>
            {n.soon && <span className={cx("ml-auto hidden rounded-full px-1.5 text-[10px] font-bold uppercase tracking-wide lg:inline", on ? "bg-paper/20" : "bg-sand text-mist")}>Next</span>}
          </Link>
        );
      })}
    </nav>
  );
}

function Skeleton() {
  return (
    <div className="grid gap-4" aria-busy="true" aria-label="Loading">
      <div className="h-10 w-2/5 animate-pulse rounded-xl bg-sand" />
      <div className="h-40 animate-pulse rounded-3xl bg-sand/70" />
      <div className="h-64 animate-pulse rounded-3xl bg-sand/50" />
    </div>
  );
}

/**
 * Wraps a screen so its body only runs once the browser store has loaded.
 * The screen itself is always rendered (as a skeleton first), which keeps
 * Next's prerender happy and avoids reading dates or storage on the server.
 */
export function gated<P extends object>(Screen: React.ComponentType<P>) {
  return function Gated(props: P) {
    const { ready } = useStore();
    return ready ? <Screen {...props} /> : <Skeleton />;
  };
}
