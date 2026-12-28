import s from "./v6.module.css";

/*
  Four quiet marks, one family. Each says one thing, with as few lines as it takes:
  UNDERSTAND  scattered points → one point held in focus
  EXPRESS     flat noise → one clear signal
  ENABLE      separate points → one connected structure
  GUIDE       a start → an informed route → a direction
*/
type Kind = "understand" | "express" | "enable" | "guide";

export default function Metaphor({ kind }: { kind: Kind }) {
  return (
    <svg viewBox="0 0 120 56" className={s.mark} aria-hidden="true" focusable="false">
      {kind === "understand" && (
        <>
          {[
            [8, 14], [22, 40], [30, 20], [14, 30], [40, 34],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={1.6} className={s.mFaint} />
          ))}
          <circle cx={92} cy={28} r={17} className={s.mStroke} />
          <circle cx={92} cy={28} r={2.6} className={s.mFill} />
        </>
      )}
      {kind === "express" && (
        <>
          <path d="M4 22 H20 M8 30 H26 M4 38 H18" className={`${s.mStroke} ${s.mFaintStroke}`} />
          <path d="M40 30 C 58 30, 64 12, 80 12 S 100 30, 112 30" className={s.mStroke} />
          <circle cx={113} cy={30} r={2.6} className={s.mFill} />
        </>
      )}
      {kind === "enable" && (
        <>
          <path d="M34 14 H86 V42 H34 Z M34 14 L86 42" className={s.mStroke} />
          {[
            [34, 14], [86, 14], [86, 42], [34, 42],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={2.6} className={i === 0 ? s.mFill : s.mNode} />
          ))}
        </>
      )}
      {kind === "guide" && (
        <>
          <circle cx={10} cy={44} r={3.4} className={s.mStroke} />
          <path d="M14 42 C 40 34, 40 16, 66 18 S 96 24, 108 10" className={`${s.mStroke} ${s.mDotted}`} />
          <path d="M101 9 L109 9 L108 17" className={s.mStroke} />
        </>
      )}
    </svg>
  );
}
