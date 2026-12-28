"use client";

import { useEffect, useRef, useState } from "react";
import s from "./v5.module.css";

/*
  Four editorial diagrams, one family: the same grid, hairlines and dots.
  Each has exactly one lime point — the thing that matters in that service.
*/

type Kind = "understand" | "express" | "enable" | "guide";

// fixed "random" scatter so server and client render the same thing
const SCATTER: [number, number][] = [
  [18, 30], [42, 92], [30, 136], [66, 48], [80, 118], [58, 20], [100, 74], [12, 104],
  [92, 142], [118, 28], [126, 128], [74, 84], [40, 60], [108, 100], [20, 70],
];

function Understand() {
  const inside: [number, number][] = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) inside.push([176 + c * 14, 66 + r * 14]);
  return (
    <>
      {SCATTER.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.2} className={s.mDim} style={{ ["--i" as string]: i }} />
      ))}
      <circle cx={190} cy={80} r={40} className={s.mLine} pathLength={1} />
      {inside.map(([x, y], i) => (
        <circle key={`f${i}`} cx={x} cy={y} r={2.6} className={i === 4 ? s.mLime : s.mDot} style={{ ["--i" as string]: i + 6 }} />
      ))}
    </>
  );
}

function Express() {
  const noise = [
    [12, 40, 34], [20, 66, 52], [10, 98, 30], [28, 124, 46], [46, 52, 70], [54, 110, 82], [36, 84, 60], [62, 136, 90],
  ];
  return (
    <>
      {noise.map(([x, y, x2], i) => (
        <line key={i} x1={x} y1={y} x2={x2} y2={y} className={s.mNoise} style={{ ["--i" as string]: i }} />
      ))}
      <path d="M96 80 C 130 80, 140 44, 170 44 S 204 80, 222 80" className={s.mLine} pathLength={1} />
      <circle cx={226} cy={80} r={5} className={s.mLime} style={{ ["--i" as string]: 12 }} />
    </>
  );
}

function Enable() {
  const nodes: [number, number][] = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) nodes.push([48 + c * 48, 32 + r * 48]);
  const edges = "M48 32 H192 M48 80 H192 M48 128 H192 M48 32 V128 M96 32 V128 M144 32 V128 M192 32 V128";
  return (
    <>
      <path d={edges} className={s.mLine} pathLength={1} />
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 5 ? 5 : 3.4} className={i === 5 ? s.mLime : s.mNode} style={{ ["--i" as string]: i }} />
      ))}
    </>
  );
}

function Guide() {
  const field: [number, number][] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) field.push([24 + c * 38, 24 + r * 38]);
  return (
    <>
      {field.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.6} className={s.mDim} style={{ ["--i" as string]: i % 8 }} />
      ))}
      <circle cx={24} cy={138} r={6} className={s.mRing} />
      <path d="M30 134 C 80 120, 70 62, 120 62 S 170 100, 206 34" className={`${s.mLine} ${s.mDash}`} pathLength={1} />
      <path d="M197 34 L208 31 L206 42" className={s.mTick} />
      <circle cx={214} cy={24} r={5} className={s.mLime} style={{ ["--i" as string]: 12 }} />
    </>
  );
}

export default function Metaphor({ kind }: { kind: Kind }) {
  const ref = useRef<SVGSVGElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <svg ref={ref} viewBox="0 0 240 160" className={s.metaphor} data-on={on} aria-hidden="true" focusable="false">
      {kind === "understand" && <Understand />}
      {kind === "express" && <Express />}
      {kind === "enable" && <Enable />}
      {kind === "guide" && <Guide />}
    </svg>
  );
}
