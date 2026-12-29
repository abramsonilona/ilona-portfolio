"use client";

import { useRef, useState } from "react";

import s from "./v11.module.css";

/* approved testimonials and attributions, verbatim */
export const QUOTES = [
  {
    key: "tozeret",
    text: "״אילונה מאד מדויקת, מקצועית ופרקטית. היא יודעת להבין תכלס מה חשוב בעסק ולבנות אסטרטגיה יישימה שאפשר לרוץ איתה״",
    name: "יוחאי בן שושן",
    role: "CEO, תוצרת",
    logo: { src: "/preview-v8/logo-tozeret-mono.png", w: 150, h: 200, alt: "תוצרת" },
  },
  {
    key: "seavaliant",
    text: "״הצלחתי לקבל מילים לדברים שהיו לי בראש אבל לא ידעתי לבטא אותם. לא הייתי מצליח לחדד ולזקק את הכיוון האסטרטגי לבד״",
    name: "רן קוריס",
    role: "Founder & CEO, SEA VALIANT",
    logo: { src: "/preview-v11/logo-seavaliant-mono.png", w: 396, h: 67, alt: "Sea Valiant" },
  },
  {
    key: "captain",
    text: "״סופר מקצועית ומבינה בצורה רחבה את העסק״",
    name: "יהב שפינרד",
    role: "Founder & CEO, Captain Invest",
    logo: { src: "/preview-v8/logo-captain-invest-mono.png", w: 399, h: 160, alt: "Captain Invest" },
  },
] as const;

/* client names for the wider roster (names only, no logos until approved) */
const ROSTER = ["קרן הפילהרמונית הישראלית", "MYJOOL", "בירה שפירא", "הפסגה"];

export function SayHead({ head, id }: { head: "dont" | "they"; id: string }) {
  return head === "dont" ? (
    <h2 id={id} className={s.sayHead} lang="en" dir="ltr">
      DON&rsquo;T TAKE MY <span className={s.voice}>WORD</span> FOR IT<span className={s.stop} aria-hidden="true" />
      <span className={s.srOnly}>.</span>
    </h2>
  ) : (
    <h2 id={id} className={s.sayHead} lang="en" dir="ltr">
      THEY <span className={s.voice}>SAY</span>
    </h2>
  );
}

function Chevron({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      {back ? <path d="M6 3 L11 8 L6 13" /> : <path d="M10 3 L5 8 L10 13" />}
    </svg>
  );
}

/* ── A · one voice at a time, given the page ── */
export function SayA({ head = "dont", idp = "say" }: { head?: "dont" | "they"; idp?: string }) {
  const [i, setI] = useState(0);
  const q = QUOTES[i];
  const n = QUOTES.length;
  return (
    <section className={`${s.say} ${s.sayA}`} aria-labelledby={`${idp}-h`}>
      <div className={s.grid}>
        <SayHead head={head} id={`${idp}-h`} />
        <div className={s.saField}>
          <figure className={s.saQuote} aria-live="polite" key={q.key}>
            <blockquote>
              <p>{q.text}</p>
            </blockquote>
            <figcaption>
              <img src={q.logo.src} alt={q.logo.alt} width={q.logo.w} height={q.logo.h} className={`${s.saLogo} ${s["lg_" + q.key]}`} />
              <span className={s.saWho}>
                <b>{q.name}</b>
                <span lang="en" dir="ltr">
                  {q.role}
                </span>
              </span>
            </figcaption>
          </figure>
          <div className={s.saNav} dir="ltr" lang="en">
            <span className={s.saCount} aria-hidden="true">
              {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            <button type="button" className={s.saBtn} onClick={() => setI((i - 1 + n) % n)} aria-label="Previous testimonial">
              <Chevron />
            </button>
            <button type="button" className={s.saBtn} onClick={() => setI((i + 1) % n)} aria-label="Next testimonial">
              <Chevron back />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── B · the clients are the index: choose a logo, hear that client ── */
export function SayB({ head = "dont", idp = "sayb" }: { head?: "dont" | "they"; idp?: string }) {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const q = QUOTES[i];
  const onKey = (e: React.KeyboardEvent) => {
    const n = QUOTES.length;
    let k = -1;
    if (e.key === "ArrowLeft") k = (i + 1) % n; // RTL: left moves forward
    if (e.key === "ArrowRight") k = (i - 1 + n) % n;
    if (e.key === "Home") k = 0;
    if (e.key === "End") k = n - 1;
    if (k < 0) return;
    e.preventDefault();
    setI(k);
    tabs.current[k]?.focus();
  };
  return (
    <section className={`${s.say} ${s.sayB}`} aria-labelledby={`${idp}-h`}>
      <div className={s.grid}>
        <SayHead head={head} id={`${idp}-h`} />
        <div className={s.sbIndex} role="tablist" aria-label="Clients" onKeyDown={onKey}>
          {QUOTES.map((c, k) => (
            <button
              key={c.key}
              ref={(el) => {
                tabs.current[k] = el;
              }}
              type="button"
              role="tab"
              id={`${idp}-tab-${c.key}`}
              aria-selected={k === i}
              aria-controls={`${idp}-panel`}
              tabIndex={k === i ? 0 : -1}
              className={s.sbTab}
              onClick={() => setI(k)}
            >
              <img src={c.logo.src} alt={c.logo.alt} width={c.logo.w} height={c.logo.h} className={`${s.sbLogo} ${s["lg_" + c.key]}`} />
            </button>
          ))}
        </div>
        <div className={s.sbPanel} role="tabpanel" id={`${idp}-panel`} aria-labelledby={`${idp}-tab-${q.key}`}>
          <figure className={s.sbQuote} key={q.key}>
            <blockquote>
              <p>{q.text}</p>
            </blockquote>
            <figcaption className={s.saWho}>
              <b>{q.name}</b>
              <span lang="en" dir="ltr">
                {q.role}
              </span>
            </figcaption>
          </figure>
        </div>
        <p className={s.sbRoster}>
          <span className={s.sbRosterLead}>ועוד בין הלקוחות:</span> {ROSTER.join(" · ")}
          <span className={s.pendingTag} lang="en" dir="ltr">
            Roster to approve
          </span>
        </p>
      </div>
    </section>
  );
}
