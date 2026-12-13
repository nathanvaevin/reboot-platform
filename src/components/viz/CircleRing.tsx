"use client";

import { motion } from "motion/react";
import { STAGES, type StageId } from "@/lib/content/circle";

const VW = 580;
const VH = 430;
const CX = VW / 2;
const CY = 196;
const R = 116;
const DEG = [-90, -18, 54, 126, 198];

const at = (deg: number, r: number) => {
  const a = deg * (Math.PI / 180);
  // Rounded so server and browser render identical markup.
  return [Math.round((CX + r * Math.cos(a)) * 100) / 100, Math.round((CY + r * Math.sin(a)) * 100) / 100] as const;
};
const arc = (from: number, to: number) => {
  const [x1, y1] = at(from, R);
  const [x2, y2] = at(to, R);
  return `M${x1},${y1} A${R},${R} 0 0 1 ${x2},${y2}`;
};
// Between TRY and LEARN the path leaves the circle: that stretch is reality.
const [tx, ty] = at(54, R);
const [lx, ly] = at(126, R);
const REALITY = `M${tx},${ty} C${tx + 46},${ty + 92} ${lx - 46},${ly + 92} ${lx},${ly}`;
const DUST = [
  [-34, 58, 2.2], [-12, 74, 1.4], [8, 62, 2.6], [26, 78, 1.6], [40, 56, 1.2], [-48, 80, 1.3],
  [-22, 92, 1.8], [16, 96, 1.3], [52, 88, 1.9], [-4, 50, 1.2], [62, 68, 1.2], [-62, 64, 1.5],
];

export function CircleRing({
  stage,
  phase = "thinking",
  onSelect,
  tone = "light",
  compact = false,
  className,
}: {
  /** Ring only, no labels: for small placements where a caption sits beside it. */
  compact?: boolean;
  stage: StageId | null;
  phase?: "thinking" | "reality" | "done";
  onSelect?: (s: StageId) => void;
  tone?: "light" | "dark";
  className?: string;
}) {
  const ink = tone === "dark" ? "#f7f4ed" : "#0b2233";
  const surface = tone === "dark" ? "#0b2233" : "#f7f4ed";
  const idx = stage ? STAGES.findIndex((s) => s.id === stage) : -1;
  const inReality = phase === "reality";
  const allDone = phase === "done";
  const reached = (i: number) => allDone || i <= idx;

  return (
    <svg viewBox={compact ? `${CX - 152} 54 304 322` : `0 0 ${VW} ${VH}`} className={className} role="group" aria-label="The Learning Circle">
      {/* segments */}
      {STAGES.map((s, i) => {
        const passed = allDone || i < idx || (inReality && i === 2);
        if (i === 2)
          return (
            <g key={s.id}>
              <path d={REALITY} fill="none" stroke={ink} strokeOpacity={passed || inReality ? 0.75 : 0.22} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" className={inReality ? "animate-flow" : undefined} />
              {DUST.map(([dx, dy, r], k) => (
                <circle key={k} cx={CX + dx} cy={CY + R * 0.81 + dy - 28} r={r} fill={ink} fillOpacity={inReality ? 0.55 : 0.16}>
                  {inReality && <animate attributeName="fill-opacity" values="0.15;0.7;0.15" dur={`${2 + (k % 4) * 0.6}s`} repeatCount="indefinite" />}
                </circle>
              ))}
            </g>
          );
        return (
          <path
            key={s.id}
            d={arc(DEG[i], DEG[i] + 72)}
            fill="none"
            stroke={passed ? s.color : ink}
            strokeOpacity={passed ? 0.9 : 0.16}
            strokeWidth={passed ? 3 : 2}
            strokeLinecap="round"
            style={{ transition: "stroke-opacity .5s" }}
          />
        );
      })}

      {!compact && <text x={CX} y={VH - 14} textAnchor="middle" fontSize="20" fill={ink} fillOpacity={inReality ? 0.95 : 0.45} style={{ fontFamily: "var(--font-hand)" }}>
        {inReality ? "reality has the next move" : "reality"}
      </text>}

      {/* stages */}
      {STAGES.map((s, i) => {
        const [x, y] = at(DEG[i], R);
        const [tx2, ty2] = at(DEG[i], R + 30);
        const current = i === idx && !allDone && !inReality;
        const fill = s.id === "try" ? ink : s.color;
        const anchor = i === 0 ? "middle" : i < 3 ? "start" : "end";
        return (
          <g
            key={s.id}
            role={onSelect ? "button" : undefined}
            tabIndex={onSelect ? 0 : undefined}
            aria-label={`${s.name}: ${s.ask}`}
            aria-current={current ? "step" : undefined}
            onClick={() => onSelect?.(s.id)}
            onKeyDown={(e) => {
              if (onSelect && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                onSelect(s.id);
              }
            }}
            style={{ cursor: onSelect ? "pointer" : "default", outline: "none" }}
          >
            {current && (
              <motion.circle
                cx={x}
                cy={y}
                r={16}
                fill="none"
                stroke={fill}
                strokeWidth="1.5"
                initial={{ opacity: 0.7, scale: 1 }}
                animate={{ opacity: 0, scale: 1.9 }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                style={{ originX: `${x}px`, originY: `${y}px`, transformBox: "view-box" }}
              />
            )}
            <motion.circle
              cx={x}
              cy={y}
              initial={false}
              animate={{ r: current ? 15 : 10 }}
              fill={reached(i) ? fill : surface}
              stroke={reached(i) ? surface : ink}
              strokeOpacity={reached(i) ? 1 : 0.35}
              strokeWidth={reached(i) ? 3 : 1.5}
            />
            {!compact && (
              <>
            <text
              x={tx2}
              y={i === 0 ? ty2 - 12 : ty2}
              textAnchor={anchor}
              fontSize="12"
              fontWeight="800"
              letterSpacing="1.8"
              fill={ink}
              fillOpacity={current || allDone ? 1 : reached(i) ? 0.8 : 0.5}
            >
              {s.name.toUpperCase()}
            </text>
            <text
              x={tx2}
              y={(i === 0 ? ty2 - 12 : ty2) + 16}
              textAnchor={anchor}
              fontSize="12"
              fill={ink}
              fillOpacity="0.55"
            >
              {s.ask}
            </text>
              </>
            )}
            {compact && <title>{`${s.name}: ${s.ask}`}</title>}
          </g>
        );
      })}
    </svg>
  );
}
