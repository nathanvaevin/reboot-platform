"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

/** REBOOT mark: the four-part ring from the book covers, plus the wordmark. */
export function Logo({ tone = "ink", size = 22 }: { tone?: "ink" | "paper"; size?: number }) {
  const arcs = ["var(--color-teal)", "var(--color-sun)", "var(--color-how)", "var(--color-who)"];
  const c = 2 * Math.PI * 9;
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="REBOOT">
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        {arcs.map((col, i) => (
          <circle
            key={i}
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke={col}
            strokeWidth="5"
            strokeDasharray={`${c / 4 - 2.2} ${c - (c / 4 - 2.2)}`}
            transform={`rotate(${-180 + i * 90 + 4} 12 12)`}
          />
        ))}
      </svg>
      <span
        className={cx(
          "font-sans font-extrabold tracking-[0.14em]",
          tone === "paper" ? "text-paper" : "text-ink",
        )}
        style={{ fontSize: size * 0.82 }}
      >
        REBOOT
      </span>
    </span>
  );
}

type BtnProps = {
  href?: string;
  variant?: "primary" | "sun" | "outline" | "ghost" | "paper";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className">;

export function Button({ href, variant = "primary", size = "md", className, children, ...rest }: BtnProps) {
  const cls = cx(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap",
    size === "sm" && "px-3.5 py-1.5 text-[13px]",
    size === "md" && "px-5 py-2.5 text-sm",
    size === "lg" && "px-7 py-3.5 text-[15px]",
    variant === "primary" && "bg-ink text-paper hover:bg-navy-2 shadow-soft",
    variant === "sun" && "bg-sun text-ink hover:brightness-105 shadow-soft",
    variant === "paper" && "bg-paper text-ink hover:bg-white",
    variant === "outline" && "border border-ink/20 text-ink hover:border-ink/50 hover:bg-ink/[0.03]",
    variant === "ghost" && "text-ink/70 hover:text-ink hover:bg-ink/[0.05]",
    className,
  );
  if (href)
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}

export function Kicker({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cx("text-[11px] font-bold uppercase tracking-[0.2em] text-teal", className)}>
      {children}
    </p>
  );
}

export function Card({
  children,
  className,
  as: As = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "li";
}) {
  return (
    <As className={cx("rounded-3xl border border-line/70 bg-card shadow-soft", className)}>{children}</As>
  );
}

/** The small italic margin line used throughout the workbook. */
export function Whisper({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cx("border-l-2 border-line pl-3 text-sm italic text-mist", className)}>{children}</p>
  );
}

export function Pill({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "teal" | "sun" | "ink" | "sky" | "rose";
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold",
        tone === "neutral" && "bg-sand text-ink/70",
        tone === "teal" && "bg-teal-soft text-teal-deep",
        tone === "sun" && "bg-sun-soft text-ink/80",
        tone === "ink" && "bg-ink text-paper",
        tone === "sky" && "bg-sky-soft text-navy",
        tone === "rose" && "bg-rose/10 text-rose",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** A line to write on. Grows with the text, like a page rather than a form. */
export function Write({
  value,
  onChange,
  placeholder,
  rows = 1,
  className,
  label,
  autoFocus,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  className?: string;
  label?: string;
  autoFocus?: boolean;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);
  return (
    <textarea
      ref={ref}
      rows={rows}
      value={value}
      aria-label={label}
      placeholder={placeholder}
      autoFocus={autoFocus}
      onChange={(e) => onChange(e.target.value)}
      className={cx("writing", className)}
    />
  );
}

export function SampleNote({ children }: { children?: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-ink/25 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-mist">
      {children ?? "Sample data"}
    </span>
  );
}

export function PageHeader({
  kicker,
  title,
  lead,
  children,
}: {
  kicker?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-2xl">
        {kicker && <Kicker className="mb-2">{kicker}</Kicker>}
        <h1 className="display text-[clamp(2rem,4vw,3rem)]">{title}</h1>
        {lead && <p className="mt-3 text-[17px] leading-relaxed text-mist">{lead}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  );
}
