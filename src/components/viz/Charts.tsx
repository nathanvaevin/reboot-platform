"use client";

/**
 * Small, single-series charts for the admin area.
 *
 * One hue (teal) throughout: every chart here plots one series, so there is no
 * legend and no categorical palette. Marks are thin, grids are hairlines,
 * labels stay in text ink, every chart has a hover/focus tooltip and a table
 * view carrying the same values.
 */

import { useState } from "react";
import { Table2 } from "lucide-react";
import { cx } from "@/components/ui";

export type Datum = { label: string; value: number };
const MARK = "var(--color-teal)";
const INK = "#0b2233";

export const eur = (n: number) =>
  n >= 10000 ? `€${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K` : `€${n.toLocaleString("en-GB")}`;
export const num = (n: number) => n.toLocaleString("en-GB");

function niceTicks(max: number) {
  if (max <= 0) return [0, 1];
  const raw = max / 4;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw) ?? raw;
  const ticks: number[] = [];
  for (let t = 0; t < max + step * 0.999; t += step) ticks.push(Math.round(t * 100) / 100);
  return ticks;
}

export function ChartCard({
  title,
  subtitle,
  data,
  fmt = num,
  unit,
  dim = "Item",
  children,
  className,
}: {
  title: string;
  /** Column heading for the category in the table view. */
  dim?: string;
  subtitle?: string;
  data: Datum[];
  fmt?: (n: number) => string;
  unit: string;
  children: React.ReactNode;
  className?: string;
}) {
  const [table, setTable] = useState(false);
  return (
    <figure className={cx("rounded-3xl border border-line/70 bg-card p-6 shadow-soft", className)}>
      <figcaption className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[15px] font-semibold">{title}</p>
          {subtitle && <p className="text-[13px] text-mist">{subtitle}</p>}
        </div>
        <button
          onClick={() => setTable((t) => !t)}
          aria-pressed={table}
          className={cx("flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-semibold", table ? "border-ink bg-ink text-paper" : "border-line text-mist hover:text-ink")}
        >
          <Table2 size={13} /> Table
        </button>
      </figcaption>
      {table ? (
        <table className="w-full text-left text-[13.5px]">
          <thead className="text-[11px] uppercase tracking-[0.12em] text-mist">
            <tr><th className="pb-2 font-bold">{dim}</th><th className="pb-2 text-right font-bold">{unit}</th></tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.label} className="border-t border-line"><td className="py-1.5">{d.label}</td><td className="py-1.5 text-right tabular-nums">{fmt(d.value)}</td></tr>
            ))}
          </tbody>
        </table>
      ) : (
        children
      )}
    </figure>
  );
}

function Tip({ x, y, value, label }: { x: number; y: number; value: string; label: string }) {
  return (
    <div
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-xs text-paper shadow-lift"
      style={{ left: `${x}%`, top: `${y}%`, marginTop: -8 }}
      role="status"
    >
      <strong className="text-[13px]">{value}</strong> <span className="text-paper/65">{label}</span>
    </div>
  );
}

const W = 520;
const H = 230;
const P = { l: 48, r: 12, t: 14, b: 30 };

function Frame({ ticks, fmt, y }: { ticks: number[]; fmt: (n: number) => string; y: (v: number) => number }) {
  return (
    <g>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} stroke={INK} strokeOpacity={t === 0 ? 0.3 : 0.09} strokeWidth="1" />
          <text x={P.l - 8} y={y(t) + 4} textAnchor="end" fontSize="12" fill={INK} fillOpacity="0.6">{fmt(t)}</text>
        </g>
      ))}
    </g>
  );
}

/** Vertical columns: change over a handful of periods. */
export function Columns({ data, fmt = num }: { data: Datum[]; fmt?: (n: number) => string }) {
  const [hover, setHover] = useState<number | null>(null);
  const ticks = niceTicks(Math.max(...data.map((d) => d.value)));
  const top = ticks[ticks.length - 1];
  const y = (v: number) => P.t + (1 - v / top) * (H - P.t - P.b);
  const band = (W - P.l - P.r) / data.length;
  const bw = Math.min(24, band - 2);
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={data.map((d) => `${d.label}: ${fmt(d.value)}`).join("; ")}>
        <Frame ticks={ticks} fmt={fmt} y={y} />
        {data.map((d, i) => {
          const x = P.l + band * i + (band - bw) / 2;
          const h = Math.max(1, y(0) - y(d.value));
          const r = Math.min(4, h);
          return (
            <g key={d.label} tabIndex={0} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} style={{ outline: "none" }}>
              <rect x={P.l + band * i} y={P.t} width={band} height={H - P.t - P.b} fill="transparent" />
              <path
                d={`M${x},${y(0)} V${y(d.value) + r} Q${x},${y(d.value)} ${x + r},${y(d.value)} H${x + bw - r} Q${x + bw},${y(d.value)} ${x + bw},${y(d.value) + r} V${y(0)} Z`}
                fill={MARK}
                fillOpacity={hover === null || hover === i ? 1 : 0.45}
                style={{ transition: "fill-opacity .15s" }}
              />
              <text x={P.l + band * i + band / 2} y={H - 8} textAnchor="middle" fontSize="12" fill={INK} fillOpacity={hover === i ? 1 : 0.6}>{d.label}</text>
            </g>
          );
        })}
      </svg>
      {hover !== null && <Tip x={((P.l + band * hover + band / 2) / W) * 100} y={(y(data[hover].value) / H) * 100} value={fmt(data[hover].value)} label={data[hover].label} />}
    </div>
  );
}

/** A single line with a crosshair that snaps to the nearest period. */
export function LineChart({ data, fmt = num }: { data: Datum[]; fmt?: (n: number) => string }) {
  const [hover, setHover] = useState<number | null>(null);
  const ticks = niceTicks(Math.max(...data.map((d) => d.value)));
  const top = ticks[ticks.length - 1];
  const y = (v: number) => P.t + (1 - v / top) * (H - P.t - P.b);
  const right = W - P.r - 44; // room for the end label
  const x = (i: number) => P.l + 10 + (i * (right - P.l - 10)) / Math.max(1, data.length - 1);
  const pts = data.map((d, i) => `${x(i)},${y(d.value)}`).join(" ");
  const last = data.length - 1;
  const seek = (clientX: number, el: SVGSVGElement) => {
    const b = el.getBoundingClientRect();
    const vx = ((clientX - b.left) / b.width) * W;
    let best = 0;
    data.forEach((_, i) => { if (Math.abs(x(i) - vx) < Math.abs(x(best) - vx)) best = i; });
    setHover(best);
  };
  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        tabIndex={0}
        aria-label={data.map((d) => `${d.label}: ${fmt(d.value)}`).join("; ")}
        onMouseMove={(e) => seek(e.clientX, e.currentTarget)}
        onMouseLeave={() => setHover(null)}
        onFocus={() => setHover(last)}
        onBlur={() => setHover(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setHover((h) => Math.max(0, (h ?? last) - 1));
          if (e.key === "ArrowRight") setHover((h) => Math.min(last, (h ?? 0) + 1));
        }}
      >
        <Frame ticks={ticks} fmt={fmt} y={y} />
        <polygon points={`${x(0)},${y(0)} ${pts} ${x(last)},${y(0)}`} fill={MARK} fillOpacity="0.1" />
        <polyline points={pts} fill="none" stroke={MARK} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={P.t} y2={y(0)} stroke={INK} strokeOpacity="0.35" strokeWidth="1" />}
        <circle cx={x(hover ?? last)} cy={y(data[hover ?? last].value)} r="5" fill={MARK} stroke="var(--color-card)" strokeWidth="2" />
        {hover === null && <text x={x(last) + 10} y={y(data[last].value) + 4} fontSize="12" fontWeight="700" fill={INK}>{fmt(data[last].value)}</text>}
        {data.map((d, i) => (
          <text key={d.label} x={x(i)} y={H - 8} textAnchor="middle" fontSize="12" fill={INK} fillOpacity={hover === i ? 1 : 0.6}>{d.label}</text>
        ))}
      </svg>
      {hover !== null && <Tip x={(x(hover) / W) * 100} y={(y(data[hover].value) / H) * 100} value={fmt(data[hover].value)} label={data[hover].label} />}
    </div>
  );
}

/** Horizontal bars: comparing a few named things. Value sits at the bar tip. */
export function Bars({ data, fmt = num }: { data: Datum[]; fmt?: (n: number) => string }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <ul className="grid gap-2.5">
      {data.map((d, i) => (
        <li
          key={d.label}
          tabIndex={0}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(null)}
          onFocus={() => setHover(i)}
          onBlur={() => setHover(null)}
          className="grid grid-cols-[112px_1fr] items-center gap-3 rounded-lg text-[13px] outline-none focus-visible:ring-2 focus-visible:ring-teal"
        >
          <span className={cx("truncate", hover === i ? "text-ink" : "text-ink/70")}>{d.label}</span>
          <span className="flex items-center gap-2">
            <span
              className="h-3.5 rounded-r-[4px] transition-opacity"
              style={{ width: `${Math.max(0.5, (d.value / max) * 82)}%`, background: MARK, opacity: hover === null || hover === i ? 1 : 0.45 }}
            />
            <span className="tabular-nums font-semibold">{fmt(d.value)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Part-of-whole meter for table cells, e.g. active of enrolled. */
export function Meter({ value, of, label }: { value: number; of: number; label?: string }) {
  const pct = of ? Math.round((value / of) * 100) : 0;
  return (
    <span className="flex items-center gap-2" title={`${value} of ${of}${label ? ` ${label}` : ""}`}>
      <span className="h-1.5 w-20 overflow-hidden rounded-full bg-sand">
        <span className="block h-full rounded-full bg-teal" style={{ width: `${pct}%` }} />
      </span>
      <span className="tabular-nums text-[13px]">{value}<span className="text-mist"> / {of}</span></span>
    </span>
  );
}

export function StatTile({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-3xl border border-line/70 bg-card p-5 shadow-soft">
      <p className="text-[12.5px] text-mist">{label}</p>
      <p className="mt-1 text-[1.9rem] font-semibold tracking-tight tabular-nums">{value}</p>
      {note && <p className="mt-0.5 text-[12px] text-mist">{note}</p>}
    </div>
  );
}

export function downloadCsv(name: string, rows: (string | number)[][]) {
  const esc = (v: string | number) => {
    const s = String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const blob = new Blob([rows.map((r) => r.map(esc).join(",")).join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}
