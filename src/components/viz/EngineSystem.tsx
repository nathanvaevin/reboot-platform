"use client";

import { useMemo, useState } from "react";
import { BookOpen, CheckSquare, Repeat, Signpost, Sparkles, Target, Users, Zap } from "lucide-react";
import { ENGINES, ENGINE_LINKS, type EngineId } from "@/lib/content/framework";

const ICONS: Record<EngineId, typeof Zap> = {
  energy: Zap,
  decisions: Signpost,
  focus: Target,
  execution: CheckSquare,
  habits: Repeat,
  learning: BookOpen,
  support: Users,
  ai: Sparkles,
};
export { ICONS as ENGINE_ICONS };

const W = 640;
const C = W / 2;
const R = 226;
const NODE = 46;

const pos = Object.fromEntries(
  ENGINES.map((e, i) => {
    const a = (-90 + i * 45) * (Math.PI / 180);
    // Rounded so server and browser render identical markup.
    return [e.id, { x: Math.round((C + R * Math.cos(a)) * 100) / 100, y: Math.round((C + R * Math.sin(a)) * 100) / 100 }];
  }),
) as Record<EngineId, { x: number; y: number }>;

function path(from: EngineId, to: EngineId) {
  const a = pos[from];
  const b = pos[to];
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  // Pull the curve towards the core, and bow each direction to its own side
  // so a two-way link reads as two strands rather than one.
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const bow = 16;
  const cxp = mx + (C - mx) * 0.42 + (-dy / len) * bow;
  const cyp = my + (C - my) * 0.42 + (dx / len) * bow;
  const trim = (p: { x: number; y: number }, r: number) => {
    const l = Math.hypot(cxp - p.x, cyp - p.y) || 1;
    return { x: p.x + ((cxp - p.x) / l) * r, y: p.y + ((cyp - p.y) / l) * r };
  };
  const s = trim(a, NODE + 3);
  const e = trim(b, NODE + 9);
  return `M${s.x.toFixed(1)},${s.y.toFixed(1)} Q${cxp.toFixed(1)},${cyp.toFixed(1)} ${e.x.toFixed(1)},${e.y.toFixed(1)}`;
}

/** How far each engine is from `start`, following the direction of the links. */
export function ripple(start: EngineId): Record<EngineId, number> {
  const depth = {} as Record<EngineId, number>;
  depth[start] = 0;
  let frontier: EngineId[] = [start];
  while (frontier.length) {
    const next: EngineId[] = [];
    for (const f of frontier)
      for (const l of ENGINE_LINKS)
        if (l.from === f && depth[l.to] === undefined) {
          depth[l.to] = depth[f] + 1;
          next.push(l.to);
        }
    frontier = next;
  }
  return depth;
}

export function EngineSystem({
  selected,
  onSelect,
  focus,
  tone = "light",
  showRipple = false,
  counts,
  className,
}: {
  selected: EngineId | null;
  onSelect: (id: EngineId | null) => void;
  /** The engine the person has chosen as their current development focus. */
  focus?: EngineId | null;
  tone?: "light" | "dark";
  /** Also light up second-order knock-on links. */
  showRipple?: boolean;
  /** Small count badge per engine, e.g. Learning Circles linked to it. */
  counts?: Partial<Record<EngineId, number>>;
  className?: string;
}) {
  const [hover, setHover] = useState<EngineId | null>(null);
  const active = hover ?? selected;
  const depth = useMemo(() => (active ? ripple(active) : null), [active]);
  const dark = tone === "dark";
  const ink = dark ? "#f7f4ed" : "#0b2233";
  const surface = dark ? "#12324a" : "#fffdf8";

  return (
    <svg
      viewBox={`0 0 ${W} ${W}`}
      className={className}
      role="group"
      aria-label="The eight engines of the Student Operating System, drawn as one connected system"
    >
      <defs>
        <marker id="arr-out" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M1,1 L8,5 L1,9" fill="none" stroke="var(--color-teal)" strokeWidth="1.8" strokeLinecap="round" />
        </marker>
        <marker id="arr-in" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M1,1 L8,5 L1,9" fill="none" stroke="var(--color-amber)" strokeWidth="1.8" strokeLinecap="round" />
        </marker>
        <radialGradient id="core-glow">
          <stop offset="0" stopColor="var(--color-sun)" stopOpacity={dark ? 0.35 : 0.5} />
          <stop offset="1" stopColor="var(--color-sun)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={C} cy={C} r={R} fill="none" stroke={ink} strokeOpacity={0.08} strokeDasharray="2 7" />
      <circle cx={C} cy={C} r={118} fill="url(#core-glow)" />

      {/* links */}
      {ENGINE_LINKS.map((l) => {
        const out = active === l.from;
        const inn = active === l.to;
        const second =
          showRipple && !!depth && depth[l.from] === 1 && depth[l.to] === 2 && !out && !inn;
        const lit = out || inn;
        return (
          <path
            key={`${l.from}-${l.to}`}
            d={path(l.from, l.to)}
            fill="none"
            stroke={out ? "var(--color-teal)" : inn ? "var(--color-amber)" : second ? "var(--color-teal)" : ink}
            strokeWidth={lit ? 2.2 : second ? 1.4 : 1}
            strokeOpacity={lit ? 1 : second ? 0.45 : active ? 0.05 : 0.14}
            strokeDasharray={out ? "6 8" : second ? "2 6" : undefined}
            strokeLinecap="round"
            markerEnd={out ? "url(#arr-out)" : inn ? "url(#arr-in)" : undefined}
            className={out ? "animate-flow" : undefined}
            style={{ transition: "stroke-opacity .35s, stroke-width .35s" }}
          />
        );
      })}

      {/* core */}
      <g>
        <circle cx={C} cy={C} r={60} fill={dark ? "#0b2233" : "#0b2233"} />
        <circle
          cx={C}
          cy={C}
          r={70}
          fill="none"
          stroke="var(--color-sun)"
          strokeWidth="1.5"
          strokeDasharray="1 9"
          strokeLinecap="round"
        >
          <animateTransform attributeName="transform" type="rotate" from={`0 ${C} ${C}`} to={`360 ${C} ${C}`} dur="60s" repeatCount="indefinite" />
        </circle>
        <text x={C} y={C - 4} textAnchor="middle" fill="#f7f4ed" fontSize="17" fontWeight="800" letterSpacing="2">
          YOU
        </text>
        <text x={C} y={C + 15} textAnchor="middle" fill="#f7f4ed" fillOpacity="0.7" fontSize="10.5" fontWeight="700" letterSpacing="2.4">
          IN ACTION
        </text>
      </g>

      {/* engines */}
      {ENGINES.map((e) => {
        const p = pos[e.id];
        const Icon = ICONS[e.id];
        const isSel = active === e.id;
        const d = depth?.[e.id];
        const linked = !!active && ENGINE_LINKS.some((l) => (l.from === active && l.to === e.id) || (l.to === active && l.from === e.id));
        const dim = !!active && !isSel && !linked && !(showRipple && d === 2);
        return (
          <g
            key={e.id}
            role="button"
            tabIndex={0}
            aria-pressed={selected === e.id}
            aria-label={`${e.name}: ${e.question}`}
            onMouseEnter={() => setHover(e.id)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(e.id)}
            onBlur={() => setHover(null)}
            onClick={() => onSelect(selected === e.id ? null : e.id)}
            onKeyDown={(ev) => {
              if (ev.key === "Enter" || ev.key === " ") {
                ev.preventDefault();
                onSelect(selected === e.id ? null : e.id);
              }
            }}
            style={{ cursor: "pointer", opacity: dim ? 0.38 : 1, transition: "opacity .35s", outline: "none" }}
          >
            {focus === e.id && (
              <circle cx={p.x} cy={p.y} r={NODE + 9} fill="none" stroke="var(--color-sun)" strokeWidth="2.5" strokeDasharray="3 6" strokeLinecap="round" />
            )}
            <circle
              cx={p.x}
              cy={p.y}
              r={NODE}
              fill={isSel ? "var(--color-teal)" : surface}
              stroke={isSel ? "var(--color-teal)" : ink}
              strokeOpacity={isSel ? 1 : 0.18}
              strokeWidth={1.5}
              style={{ transition: "fill .3s", filter: "drop-shadow(0 6px 14px rgb(11 34 51 / .14))" }}
            />
            <Icon x={p.x - 11} y={p.y - 23} width={22} height={22} strokeWidth={1.7} color={isSel ? "#fffdf8" : dark ? "#f7f4ed" : "var(--color-teal-deep)"} />
            <text x={p.x} y={p.y + 19} textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="0.4" fill={isSel ? "#fffdf8" : ink}>
              {e.name}
            </text>
            {!!counts?.[e.id] && (
              <g>
                <circle cx={p.x + 33} cy={p.y - 33} r={11} fill="var(--color-sun)" stroke={surface} strokeWidth="2" />
                <text x={p.x + 33} y={p.y - 29} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0b2233">
                  {counts[e.id]}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
