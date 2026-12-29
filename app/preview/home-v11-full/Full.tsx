"use client";

import { useEffect, useRef, useState } from "react";

import ProjectFooter from "@/components/layout/ProjectFooter";
import { SiteHeader } from "../home/BehindTheVisible";
import btv from "../home/btv.module.css";
import s8 from "../home-v8/v8.module.css";
import v11 from "../home-v11/v11.module.css";
import f from "./full.module.css";
import s from "./opening.module.css";
import { Contact, Services, Say, Work } from "./Rest";

/* approved copy, verbatim */
const TERMS = [
  { key: "research", label: "RESEARCH" },
  { key: "strategy", label: "STRATEGY" },
  { key: "positioning", label: "POSITIONING" },
  { key: "messaging", label: "MESSAGING" },
  { key: "language", label: "LANGUAGE" },
] as const;

const PAINS: [string, string][] = [
  ["מישהו שואל אתכם במה אתם שונים,", "ואתם לא מצליחים להעביר את המסר?"],
  ["האתר, הסושיאל והמצגות שלכם נשמעים טוב,", "אבל לא נשמעים כמוכם?"],
  ["המעצב כבר בסבב סקיצות שלישי,", "ואתם עדיין לא מצליחים להסביר מה חסר לכם?"],
];

function Arrow({ down }: { down?: boolean }) {
  return (
    <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">
      {down ? <path d="M7 2 V12 M3 8 L7 12 L11 8" /> : <path d="M3.5 10.5 L10.5 3.5 M4.5 3.5 H10.5 V9.5" />}
    </svg>
  );
}

export default function Full() {
  /* A: the fields as they were (floating, overlapping). B: anchored, wider, meeting edge to edge. */
  const [fields, setFields] = useState<"a" | "b">("b");
  const [compass, setCompass] = useState<"a" | "b">("a");
  const [say, setSay] = useState<"a" | "b">("a");
  const [head, setHead] = useState<"dont" | "they">("dont");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    /* eslint-disable react-hooks/set-state-in-effect */
    if (q.get("fields") === "a") setFields("a");
    if (q.get("compass") === "b") setCompass("b");
    if (q.get("say") === "b") setSay("b");
    if (q.get("head") === "they") setHead("they");
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  return (
    <div className={`${btv.page} ${s8.page} ${v11.page} ${s.page} ${f.page} ${fields === "b" ? `${s.anchored} ${f.anchored}` : ""}`}>
      {/* ═══ 1 · HERO — centred, brand-led; the asymmetry starts below it ═══ */}
      <section className={s.hero} aria-labelledby="op-hero">
        <SiteHeader hrefs={{ Services: "#services", Projects: "#work" }} />
        <div className={s.cover}>
          <p className={s.title} lang="en" dir="ltr">
            <span className={s.line1}>The Other Side</span>
            <span className={s.line2}>
              <span className={s.of}>of</span> <span className={s.upright}>Branding</span>
              <span className={s.srOnly}>.</span>
              <span className={s.stop} aria-hidden="true" />
            </span>
          </p>
          {TERMS.map((n) => (
            <p key={n.key} className={`${s.note} ${s[n.key]}`} lang="en" dir="ltr" aria-hidden="true">
              <span className={s.noteLead} />
              <span>{n.label}</span>
            </p>
          ))}
        </div>
        <div className={s.argument}>
          <h1 id="op-hero" className={s.argHead}>
            <span className={s.argA}>אתם טובים במה שאתם עושים.</span>{" "}
            <span className={s.argB}>עכשיו צריך גם שהעולם יבין את זה.</span>
          </h1>
          <div className={s.ctas}>
            <a href="#contact" className={`${s.btn} ${s.btnPrimary}`} lang="en" dir="ltr">
              <span className={s.btnLabel}>Let&rsquo;s talk</span>
              <span className={s.btnDot} aria-hidden="true">
                <Arrow />
              </span>
            </a>
            <a href="#work" className={`${s.btn} ${s.btnSecondary}`} lang="en" dir="ltr">
              <span className={s.btnLabel}>My projects</span>
              <span className={s.btnRing} aria-hidden="true">
                <Arrow down />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ═══ 2 · PAIN POINTS — the right side of the page, the left left open ═══ */}
      <section className={s.pains} aria-labelledby="op-pain">
        <div className={s.grid}>
          <div className={s.painBox}>
            {/* the brand scribble, in lime, written underneath the questions */}
            <img src="/preview-v11/scribble-lime.svg" alt="" width={392} height={460} className={s.painScribble} aria-hidden="true" />
            <h2 id="op-pain" className={s.painLead}>
              מכירים את זה ש<span className={s.srOnly}>...</span>
              <span className={s.dots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </h2>
            <ul className={s.painList}>
              {PAINS.map(([a, b], i) => (
                <li key={i} className={`${s.pq} ${s["pq" + i]}`}>
                  <span className={s.pqA}>{a}</span> <strong className={s.pqB}>{b}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ 3 · STRATEGIC PERSPECTIVE — lower, to the left, on green ═══ */}
      <section className={s.persp} aria-labelledby="op-persp">
        <div className={s.grid}>
          <div className={s.perspField}>
            <p className={s.perspText}>
              לפני שמתחילים במיתוג ויזואלי, צריך לבנות יסודות חזקים. להבין מי הקהל שלכם, מה מיוחד דווקא בכם, לפשט מסרים וליצור
              שפה עקבית שנשמעת כמוכם.
            </p>
            <h2 id="op-persp" className={s.welcome} lang="en" dir="ltr">
              <span className={s.wLine1}>Welcome to</span>
              <span className={s.wLine2}>
                <span className={s.of}>the</span> <span className={s.upright}>other side</span>
                <span className={s.srOnly}>.</span>
                <span className={s.stop} aria-hidden="true" />
              </span>
            </h2>
          </div>
        </div>
      </section>

      {/* ═══ 4 · INTRODUCTION — back toward the right ═══ */}
      <Intro />

      {/* ═══ 5–8 · the rest of V11, in the opening's language ═══ */}
      <Work />
      <Services compass={compass} />
      <Say say={say} head={head} />
      <Contact />
      <ProjectFooter contactLinks />

      <div className={btv.review} lang="en" dir="ltr" aria-label="Preview controls">
        <button type="button" aria-pressed={fields === "b"} onClick={() => setFields(fields === "a" ? "b" : "a")}>
          Fields {fields === "b" ? "B · anchored" : "A · floating"}
        </button>
        <button type="button" aria-pressed={compass === "b"} onClick={() => setCompass(compass === "a" ? "b" : "a")}>
          Compass {compass.toUpperCase()}
        </button>
        <button type="button" aria-pressed={say === "b"} onClick={() => setSay(say === "a" ? "b" : "a")}>
          Testimonials {say.toUpperCase()}
        </button>
        <button type="button" aria-pressed={head === "they"} onClick={() => setHead(head === "dont" ? "they" : "dont")}>
          {head === "dont" ? "Heading: Don’t take…" : "Heading: They say"}
        </button>
      </div>
    </div>
  );
}

function Intro() {
  const aside = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = aside.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    // the sentence is always readable; only the scribble is staged, once
    el.setAttribute("data-armed", "");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.setAttribute("data-seen", "");
          io.disconnect();
        }
      },
      { threshold: 0.9 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className={s.intro} aria-labelledby="op-intro">
      <div className={s.grid}>
        <div className={s.introField}>
          <h2 id="op-intro" className={s.introLead}>
            אני אילונה, אסטרטגית מותג עם חושים של קופי ונשמה של עיתונאית.
          </h2>
          <p className={s.introBody}>
            זה אומר שאני אוהבת להבין דברים לעומק, לחקור ולשאול עד שאני מוצאת סיפור טוב. והרבה פעמים, דווקא בשיחות עם בעלי
            עסקים, אני מגלה שהסיפור הכי מעניין מסתתר בין השורות – במה שהם לא אומרים או במה שהם לוקחים כמובן מאליו.
          </p>
          <p className={s.aside} ref={aside}>
            איך אומרים? אין כמו זום אאוט טוב כדי למצוא את{" "}
            <span className={s.nowrap}>
              ה
              <span className={s.focusWord}>
                פוקוס
                <img src="/preview-v11/scribble-purple.svg" alt="" width={392} height={460} className={s.focusScribble} aria-hidden="true" />
              </span>
              .
            </span>
          </p>
          <div className={s.introFoot}>
            <p className={s.since} lang="en" dir="ltr">
              IN THE BUSINESS OF WORDS SINCE 2008<span className={s.stopSm} aria-hidden="true" />
              <span className={s.srOnly}>.</span>
            </p>
            <span className={s.pendingCta}>
              <span className={`${s.btn} ${s.btnSecondary} ${s.btnPending}`} lang="en" dir="ltr" aria-disabled="true">
                <span className={s.btnLabel}>A little more about me</span>
                <span className={s.btnRing} aria-hidden="true">
                  <Arrow />
                </span>
              </span>
              <span className={s.pendingTag} lang="en" dir="ltr">
                Preview · About page pending
              </span>
            </span>
          </div>
        </div>
        <img src="/preview-v11/portrait-wide.jpg" alt="אילונה אברמסון" width={1448} height={1158} className={s.portrait} />
      </div>
    </section>
  );
}
