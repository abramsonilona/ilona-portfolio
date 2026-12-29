"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import s from "./v11.module.css";

/* ── approved service copy (V11 brief), verbatim ── */
export type Key = "voice" | "direction" | "advice" | "ai";

export const TERRITORIES: {
  key: Key;
  en: string;
  he: string;
  body: string;
  links: string[];
  /* visual position on the 2×2 */
  pos: "tl" | "tr" | "bl" | "br";
  angle: number;
}[] = [
  {
    key: "voice",
    en: "VOICE",
    he: "להגיד את הדברים הנכונים בסטייל שלכם",
    body: "להפוך מסרים מורכבים לפשוטים, לבנות שפה עם אישיות ולמצוא את המילים שיגרמו ללקוחות להבין, להתחבר ולבחור בכם.",
    links: ["Messaging & Verbal Identity", "Naming & Creative"],
    pos: "tl",
    angle: 315,
  },
  {
    key: "direction",
    en: "DIRECTION",
    he: "למצוא את המקום שלכם בשוק",
    body: "לקרוא את המפה, לזהות הזדמנויות, לגלות מה באמת מבדל אתכם ולבנות אסטרטגיית מותג שתהפוך את כל אלה ליתרון תחרותי.",
    links: ["Brand Strategy", "Strategic Insights"],
    pos: "tr",
    angle: 45,
  },
  {
    key: "advice",
    en: "ADVICE",
    he: "לדעת שיש עם מי לחשוב",
    body: "לקבל נקודת מבט אסטרטגית על ההחלטות, המהלכים והאתגרים שהעסק שלכם פוגש לאורך הדרך.",
    links: ["Brand Advisory"],
    pos: "bl",
    angle: 225,
  },
  {
    key: "ai",
    en: "AI READY",
    he: "לתת ל־AI להבין את המותג שלכם",
    body: "לבנות תשתית שתאפשר לכם ולצוות שלכם לעבוד עם כלי AI שמכירים את המותג, מבינים את האסטרטגיה שלו ומדברים בשפה שלו.",
    links: ["Brand & AI Enablement"],
    pos: "br",
    angle: 135,
  },
];

/* Until service pages exist, each service opens the contact form with its name filled in. */
export function pickService(name: string) {
  window.dispatchEvent(new CustomEvent("v11:service", { detail: name }));
}

/* ── the compass: hand-drawn ring and ticks, a needle that turns on its own, the lime dot as pivot ── */
const RING =
  "M81.1,24.3C84.1,23.6 92.9,20.8 99.0,20.3C105.1,19.8 111.5,20.0 117.6,21.2C123.6,22.4 129.7,24.6 135.2,27.4C140.7,30.2 145.9,33.9 150.4,38.0C155.0,42.1 159.1,46.9 162.7,51.8C166.2,56.7 169.2,62.1 171.7,67.6C174.2,73.2 176.2,79.0 177.5,84.9C178.8,90.9 179.6,97.1 179.5,103.2C179.3,109.3 178.5,115.6 176.8,121.4C175.1,127.2 172.5,133.1 169.3,138.2C166.0,143.3 161.9,148.0 157.5,152.1C153.2,156.1 148.1,159.6 143.1,162.5C138.0,165.4 132.6,167.7 127.1,169.6C121.7,171.5 116.1,173.0 110.4,173.9C104.7,174.8 98.9,175.3 93.0,175.2C87.2,175.0 81.2,174.3 75.5,172.8C69.8,171.3 64.1,169.1 58.9,166.1C53.7,163.2 48.8,159.4 44.6,155.2C40.4,150.9 36.7,145.9 33.6,140.8C30.6,135.7 28.2,130.0 26.4,124.3C24.5,118.7 23.3,112.7 22.6,106.8C21.9,100.8 21.6,94.7 22.1,88.7C22.6,82.6 23.6,76.4 25.5,70.5C27.4,64.7 30.0,58.8 33.3,53.6C36.7,48.3 40.9,43.4 45.6,39.3C50.3,35.2 55.8,31.8 61.3,29.0C66.9,26.3 72.9,24.2 78.9,22.9C84.9,21.5 94.2,21.3 97.2,20.9";
const TICKS = ["M49.1,49.1L57.7,56.3", "M150.9,49.1L145.3,54.9", "M150.9,150.9L143.2,141.8", "M49.1,150.9L57.0,143.2"];

export function CompassMark({ angle, variant = "a", className = "" }: { angle: number; variant?: "a" | "b"; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`${s.compass} ${className}`} aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="79" className={s.cFace} />
      <path d={RING} className={s.cRing} />
      {TICKS.map((d) => (
        <path key={d} d={d} className={s.cTick} />
      ))}
      <g className={s.cNeedle} style={{ transform: `rotate(${angle}deg)` }}>
        {variant === "a" ? (
          <>
            {/* a drawn lozenge: the pointing half inked, the tail left open */}
            <path d="M100.6,31 C104.8,52 108.6,76 110.2,99.4 L89.9,100.6 C91.6,77 95.4,53 100.6,31 Z" className={s.cNeedleHead} />
            <path d="M89.9,100.6 C91.2,123 95.2,148 99.6,168.5 C104.4,147 108.4,123 110.2,99.4" className={s.cNeedleTail} />
          </>
        ) : (
          <>
            {/* a single stroke: arrow-head at the point, the brand loop at the tail */}
            <path d="M100,36 L100.8,98 C101.2,124 99.4,140 96,152 C92.6,164 82,166 81.6,156.4 C81.2,147 96.4,147.6 103.6,160.4 C106.2,165 106.8,170 106,174" className={s.cNeedleLine} />
            <path d="M88.6,54 L100,33.4 L111.8,53.4" className={s.cNeedleLine} />
          </>
        )}
      </g>
      <circle cx="100" cy="100" r="10.5" className={s.cPivot} />
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M3 9 L9 3 M4 3 H9 V8" />
    </svg>
  );
}

function Links({ links }: { links: string[] }) {
  return (
    <ul className={s.svcLinks}>
      {links.map((l) => (
        <li key={l}>
          <a href="#contact" className={s.svcLink} lang="en" dir="ltr" onClick={() => pickService(l)} aria-label={`${l} (preview: opens the contact form)`}>
            <span>{l}</span>
            <Arrow />
          </a>
        </li>
      ))}
    </ul>
  );
}

/* shortest turn from the current needle angle to the target, so the needle never spins */
function turnTo(current: number, target: number) {
  const d = ((((target - current) % 360) + 540) % 360) - 180;
  return current + d;
}

export function BrandCompass({ variant = "a" }: { variant?: "a" | "b" }) {
  const [active, setActive] = useState<Key | null>(null);
  const [angle, setAngle] = useState(0);
  const leave = useRef<number | undefined>(undefined);
  const angleRef = useRef(0);

  const go = useCallback((k: Key | null) => {
    window.clearTimeout(leave.current);
    setActive(k);
    const target = k ? TERRITORIES.find((t) => t.key === k)!.angle : 0;
    const next = turnTo(angleRef.current, target);
    angleRef.current = next;
    setAngle(next);
  }, []);
  const soonRest = () => {
    window.clearTimeout(leave.current);
    leave.current = window.setTimeout(() => go(null), 160);
  };
  useEffect(() => () => window.clearTimeout(leave.current), []);

  /* mobile: the index turns the needle first, then takes the reader to the territory */
  const jump = (e: React.MouseEvent<HTMLAnchorElement>, k: Key) => {
    e.preventDefault();
    go(k);
    const el = document.getElementById(`t-${k}`);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(
      () => {
        el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        el?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
      },
      reduce ? 0 : 520,
    );
  };

  return (
    <div className={s.bc} data-active={active ?? "none"}>
      {/* ═ desktop & tablet: one object, four territories meeting at the compass ═ */}
      <div
        className={s.quad}
        dir="ltr"
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") soonRest();
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) go(null);
        }}
      >
        {TERRITORIES.map((t) => (
          <section
            key={t.key}
            className={`${s.terr} ${s["t_" + t.key]} ${s["p_" + t.pos]}`}
            aria-labelledby={`h-${t.key}`}
            data-on={active === t.key ? "" : undefined}
            onPointerEnter={() => go(t.key)}
            onFocus={() => go(t.key)}
          >
            <p className={s.terrEn} lang="en" dir="ltr" aria-hidden="true">
              {t.en}
            </p>
            <div className={s.terrText} dir="rtl" lang="he">
              <h3 id={`h-${t.key}`} className={s.terrHe}>
                <span className={s.srOnly} lang="en">
                  {t.en}:{" "}
                </span>
                {t.he}
              </h3>
              <p className={s.terrBody}>{t.body}</p>
              <Links links={t.links} />
            </div>
          </section>
        ))}
        <div className={s.pivot} aria-hidden="true">
          <CompassMark angle={angle} variant={variant} />
        </div>
      </div>

      {/* ═ phone: the compass as an index of the four territories, then each territory in full ═ */}
      <div className={s.mobileCompass}>
        <nav className={s.mIndex} dir="ltr" aria-label="Service territories">
          {TERRITORIES.map((t) => (
            <a
              key={t.key}
              href={`#t-${t.key}`}
              className={`${s.mCell} ${s["t_" + t.key]} ${s["p_" + t.pos]}`}
              data-on={active === t.key ? "" : undefined}
              onClick={(e) => jump(e, t.key)}
              lang="en"
            >
              {t.en}
            </a>
          ))}
          <span className={s.mPivot} aria-hidden="true">
            <CompassMark angle={angle} variant={variant} />
          </span>
        </nav>
        {TERRITORIES.map((t) => (
          <section key={t.key} id={`t-${t.key}`} className={`${s.mTerr} ${s["t_" + t.key]}`} aria-labelledby={`mh-${t.key}`}>
            <div className={s.mHead} dir="ltr">
              <p className={s.mEn} lang="en" aria-hidden="true">
                {t.en}
              </p>
              <CompassMark angle={t.angle} variant={variant} className={s.mMini} />
            </div>
            <h3 id={`mh-${t.key}`} className={s.terrHe}>
              <span className={s.srOnly} lang="en">
                {t.en}:{" "}
              </span>
              {t.he}
            </h3>
            <p className={s.terrBody}>{t.body}</p>
            <Links links={t.links} />
          </section>
        ))}
      </div>
    </div>
  );
}
