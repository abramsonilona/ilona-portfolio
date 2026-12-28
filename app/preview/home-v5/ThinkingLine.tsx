"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

/*
  One drawing, four quarters, read right to left (RTL):
  x 900–1200  observation  — scattered points
  x 600–900   insight      — the points get connected
  x 300–600   decision     — the threads converge into one line
  x   0–300   expression   — the line becomes the brand loop
  `progress` runs 0 → 1 across the whole drawing.
  `quarter` crops the viewBox to one stage (mobile), so the line wraps
  from stage to stage like a line of Hebrew text.
*/

const VB_H = 300;
const BASE = 214; // the line the threads converge onto

const OBS_DOTS: [number, number, number, boolean][] = [
  // x, y, r, filled
  [1172, 74, 5, true],
  [1128, 196, 4, false],
  [1084, 118, 6, true],
  [1046, 246, 4, true],
  [1002, 58, 4, false],
  [966, 168, 5, true],
  [1150, 262, 4, true],
  [1018, 128, 3.5, true],
  [930, 236, 4, false],
  [944, 96, 3, true],
];

const INS_NODES: [number, number][] = [
  [872, 92],
  [826, 204],
  [774, 124],
  [726, 232],
  [684, 78],
  [646, 166],
];

const INS_PATHS = [
  "M872 92 L826 204 L774 124 L726 232 L684 78 L646 166",
  "M872 92 L774 124 L684 78",
  "M826 204 L726 232",
  "M774 124 L646 166",
];

// threads leave insight on the left edge …
const INS_EXITS = ["M684 78 C650 82, 626 96, 600 108", "M646 166 L600 166", "M726 232 C680 236, 640 224, 600 222"];
// … and re-enter decision on the right edge, converging onto the baseline
const DEC_THREADS = [
  "M600 108 C540 120, 500 196, 452 212",
  "M600 166 C548 172, 500 204, 452 213",
  "M600 222 C556 222, 500 216, 452 214",
];
const DEC_LINE = `M452 ${BASE} L300 ${BASE}`;

// the brand loop, drawn as one stroke (mirrored so it travels right → left)
const LOOP =
  `M300 ${BASE} C268 ${BASE} 244 210 238 192 ` +
  "C230 160 232 108 248 74 C260 46 280 42 282 70 C284 104 258 150 222 162 " +
  "C186 170 162 160 146 140 C132 120 128 78 152 74 C172 72 172 112 146 138 " +
  "C116 168 76 178 32 166";

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

function useSegment(p: MotionValue<number>, a: number, b: number) {
  return useTransform(p, (v) => ease(Math.min(1, Math.max(0, (v - a) / (b - a)))));
}

function Dot({ p, a, cx, cy, r, filled }: { p: MotionValue<number>; a: number; cx: number; cy: number; r: number; filled: boolean }) {
  const t = useSegment(p, a, a + 0.05);
  const scale = useTransform(t, (v) => 0.2 + 0.8 * v);
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      style={{ opacity: t, scale, transformOrigin: `${cx}px ${cy}px`, transformBox: "view-box" }}
      fill={filled ? "var(--ink)" : "var(--paper)"}
      stroke="var(--ink)"
      strokeWidth={filled ? 0 : 1.6}
    />
  );
}

function Stroke({ p, a, b, d, w, color = "var(--ink)" }: { p: MotionValue<number>; a: number; b: number; d: string; w: number; color?: string }) {
  const t = useSegment(p, a, b);
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ pathLength: t, opacity: useTransform(t, (v) => (v > 0.001 ? 1 : 0)) }}
    />
  );
}

export default function ThinkingLine({
  progress,
  quarter,
  className,
}: {
  progress: MotionValue<number>;
  quarter?: 0 | 1 | 2 | 3;
  className?: string;
}) {
  const p = progress;
  const viewBox = quarter === undefined ? `0 0 1200 ${VB_H}` : `${900 - quarter * 300} 24 300 ${VB_H - 40}`;
  // stage windows on the shared 0–1 timeline
  const Q = [0, 0.25, 0.5, 0.75, 1];

  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true" focusable="false" overflow={quarter === undefined ? "visible" : "hidden"}>
      {/* 01 observation */}
      {OBS_DOTS.map(([cx, cy, r, f], i) => (
        <Dot key={`o${i}`} p={p} a={Q[0] + (i / OBS_DOTS.length) * 0.19} cx={cx} cy={cy} r={r} filled={f} />
      ))}

      {/* 02 insight */}
      {INS_PATHS.map((d, i) => (
        <Stroke key={`ip${i}`} p={p} a={Q[1] + i * 0.03} b={Q[1] + 0.13 + i * 0.03} d={d} w={1.4} />
      ))}
      {INS_NODES.map(([cx, cy], i) => (
        <Dot key={`in${i}`} p={p} a={Q[1] + i * 0.012} cx={cx} cy={cy} r={4.5} filled />
      ))}
      {INS_EXITS.map((d, i) => (
        <Stroke key={`ix${i}`} p={p} a={Q[1] + 0.17} b={Q[2]} d={d} w={1.4} />
      ))}

      {/* 03 decision */}
      {DEC_THREADS.map((d, i) => (
        <Stroke key={`dt${i}`} p={p} a={Q[2]} b={Q[2] + 0.12} d={d} w={1.4 + i * 0.3} />
      ))}
      <Stroke p={p} a={Q[2] + 0.12} b={Q[3]} d={DEC_LINE} w={3} />
      <LimeKnot p={p} a={Q[2] + 0.1} />

      {/* 04 expression */}
      <Stroke p={p} a={Q[3]} b={Q[4] - 0.04} d={LOOP} w={5} />
      {/* the expression ends where the brand does: on a lime full stop */}
      <EndStop p={p} a={Q[4] - 0.05} />
    </svg>
  );
}

// the decision point: lime, ringed in ink so it reads on paper
function LimeKnot({ p, a }: { p: MotionValue<number>; a: number }) {
  const t = useSegment(p, a, a + 0.05);
  return (
    <motion.circle
      cx={452}
      cy={BASE}
      r={7}
      fill="var(--canvas)"
      stroke="var(--ink)"
      strokeWidth={1.6}
      style={{ opacity: t, scale: t, transformOrigin: `452px ${BASE}px`, transformBox: "view-box" }}
    />
  );
}

// the end of the line: the brand's lime full stop
function EndStop({ p, a }: { p: MotionValue<number>; a: number }) {
  const t = useSegment(p, a, a + 0.05);
  return (
    <motion.circle
      cx={16}
      cy={168}
      r={9}
      fill="var(--lime)"
      style={{ opacity: t, scale: t, transformOrigin: "16px 168px", transformBox: "view-box" }}
    />
  );
}
