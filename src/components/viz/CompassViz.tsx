"use client";

import { motion } from "motion/react";
import { COMPASS_PARTS, type CompassPartId } from "@/lib/content/framework";

const S = 440;
const C = S / 2;
const R = 150;
const ANGLE: Record<CompassPartId, number> = { values: 0, character: 90, lifestyle: 180, principles: 270 };
const SHORT: Record<CompassPartId, string> = {
  values: "VALUES",
  character: "CHARACTER",
  lifestyle: "LIFESTYLE",
  principles: "PRINCIPLES",
};

const pt = (deg: number, r: number) => {
  const a = (deg - 90) * (Math.PI / 180);
  // Rounded so server and browser render identical markup.
  return [Math.round((C + r * Math.cos(a)) * 100) / 100, Math.round((C + r * Math.sin(a)) * 100) / 100] as const;
};

function wedge(center: number) {
  const [x1, y1] = pt(center - 45, R - 6);
  const [x2, y2] = pt(center + 45, R - 6);
  return `M${C},${C} L${x1},${y1} A${R - 6},${R - 6} 0 0 1 ${x2},${y2} Z`;
}

export function CompassViz({
  filled,
  active,
  onSelect,
  tone = "light",
  className,
}: {
  filled: Record<CompassPartId, boolean>;
  active: CompassPartId | null;
  onSelect?: (id: CompassPartId) => void;
  tone?: "light" | "dark";
  className?: string;
}) {
  const ink = tone === "dark" ? "#f7f4ed" : "#0b2233";
  const done = Object.values(filled).filter(Boolean).length;
  // With nothing chosen the needle rests north; it steadies as the compass fills in.
  const target = active ? ANGLE[active] : 0;

  return (
    <svg viewBox={`0 0 ${S} ${S}`} className={className} role="group" aria-label="Your Life Compass">
      <circle cx={C} cy={C} r={R + 14} fill="none" stroke={ink} strokeOpacity="0.12" />
      <circle cx={C} cy={C} r={R} fill={tone === "dark" ? "#12324a" : "#fffdf8"} stroke={ink} strokeOpacity="0.22" strokeWidth="1.5" />

      {COMPASS_PARTS.map((p) => (
        <motion.path
          key={p.id}
          d={wedge(ANGLE[p.id])}
          initial={false}
          animate={{
            fill: filled[p.id] ? "var(--color-teal)" : "var(--color-sand)",
            fillOpacity: active === p.id ? (filled[p.id] ? 0.3 : 0.9) : filled[p.id] ? 0.16 : 0.0,
          }}
          transition={{ duration: 0.5 }}
          onClick={() => onSelect?.(p.id)}
          style={{ cursor: onSelect ? "pointer" : "default" }}
        />
      ))}

      {Array.from({ length: 72 }, (_, i) => {
        const major = i % 9 === 0;
        const [x1, y1] = pt(i * 5, R - (major ? 14 : 7));
        const [x2, y2] = pt(i * 5, R - 1);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={ink} strokeOpacity={major ? 0.5 : 0.18} strokeWidth={major ? 1.5 : 1} />;
      })}

      {COMPASS_PARTS.map((p) => {
        const a = ANGLE[p.id];
        const [lx, ly] = pt(a, R + 34);
        const [dx, dy] = pt(a, R - 30);
        const isActive = active === p.id;
        return (
          <g
            key={p.id}
            role={onSelect ? "button" : undefined}
            tabIndex={onSelect ? 0 : undefined}
            aria-label={`${p.name}${filled[p.id] ? " — drafted" : " — not drafted yet"}`}
            onClick={() => onSelect?.(p.id)}
            onKeyDown={(e) => {
              if (onSelect && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                onSelect(p.id);
              }
            }}
            style={{ cursor: onSelect ? "pointer" : "default", outline: "none" }}
          >
            <text x={dx} y={dy + 6} textAnchor="middle" fontSize="17" fontWeight="800" fill={ink} fillOpacity={isActive ? 1 : 0.55}>
              {p.dir}
            </text>
            <text
              x={lx}
              y={ly + 4}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              letterSpacing="2.2"
              fill={isActive ? "var(--color-teal)" : ink}
              fillOpacity={isActive ? 1 : filled[p.id] ? 0.85 : 0.4}
              transform={a === 90 ? `rotate(90 ${lx} ${ly})` : a === 270 ? `rotate(-90 ${lx} ${ly})` : undefined}
            >
              {SHORT[p.id]}
            </text>
            {filled[p.id] && (
              <circle
                cx={pt(a, R + 14)[0]}
                cy={pt(a, R + 14)[1]}
                r="4"
                fill="var(--color-teal)"
                stroke={tone === "dark" ? "#0b2233" : "#f7f4ed"}
                strokeWidth="2"
              />
            )}
          </g>
        );
      })}

      {/* rose */}
      <g opacity="0.9">
        {[0, 90, 180, 270].map((a) => {
          const [tx, ty] = pt(a, 78);
          const [l1x, l1y] = pt(a - 90, 11);
          const [l2x, l2y] = pt(a + 90, 11);
          return (
            <g key={a}>
              <path d={`M${C},${C} L${l1x},${l1y} L${tx},${ty} Z`} fill={ink} fillOpacity="0.85" />
              <path d={`M${C},${C} L${l2x},${l2y} L${tx},${ty} Z`} fill={ink} fillOpacity="0.3" />
            </g>
          );
        })}
        {[45, 135, 225, 315].map((a) => {
          const [tx, ty] = pt(a, 44);
          const [l1x, l1y] = pt(a - 90, 8);
          const [l2x, l2y] = pt(a + 90, 8);
          return <path key={a} d={`M${l1x},${l1y} L${tx},${ty} L${l2x},${l2y} Z`} fill={ink} fillOpacity="0.22" />;
        })}
      </g>

      {/* needle */}
      <motion.g
        initial={false}
        animate={{ rotate: target }}
        transition={{ type: "spring", stiffness: 38 + done * 14, damping: 5 + done * 2.5, mass: 1 }}
        style={{ originX: `${C}px`, originY: `${C}px`, transformBox: "view-box" }}
      >
        <path d={`M${C},${C - 118} L${C + 9},${C} L${C - 9},${C} Z`} fill="var(--color-sun)" />
        <path d={`M${C},${C + 86} L${C + 9},${C} L${C - 9},${C} Z`} fill={ink} fillOpacity="0.35" />
      </motion.g>
      <circle cx={C} cy={C} r="9" fill={ink} />
      <circle cx={C} cy={C} r="3.5" fill="var(--color-sun)" />
    </svg>
  );
}
