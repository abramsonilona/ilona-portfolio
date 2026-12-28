"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SiteHeader } from "../home/BehindTheVisible";
import btv from "../home/btv.module.css";
import s from "./v4.module.css";

/* one long, even gesture for the reveal; softer arrivals for everything that settles */
const GESTURE = "cubic-bezier(0.65, 0, 0.35, 1)";
const SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE_IN = "cubic-bezier(0.55, 0, 0.75, 0.25)";
const SEEN = "ia-intro-seen";

/* the five terms — revealed whole, then each settles into its annotation */
const TERMS = [
  { key: "research", label: "RESEARCH", word: "Research." },
  { key: "strategy", label: "STRATEGY", word: "Strategy." },
  { key: "positioning", label: "POSITIONING", word: "Positioning." },
  { key: "messaging", label: "MESSAGING", word: "Messaging." },
  { key: "language", label: "LANGUAGE", word: "Language." },
] as const;

const CHALLENGES = [
  {
    label: "DIFFERENTIATION",
    text: "כשאתם צריכים להסביר מה מיוחד בכם, אתם עונים ״מקצועיות, ניסיון ואיכות״, בדיוק כמו המתחרים.",
  },
  {
    label: "CLARITY",
    text: "כשמישהו שואל אתכם מה בדיוק אתם עושים, ואחרי 10 דקות של הסברים הוא עדיין לא מבין.",
  },
  {
    label: "EXPRESSION",
    text: "האתר, הסושיאל והמצגות נשמעים כאילו כתבו אותם חמישה אנשים שונים, ואף אחד מהם לא נשמע כמוכם.",
  },
  {
    label: "DIRECTION",
    text: "כשהמעצב כבר בסבב סקיצות שלישי, ואתם עדיין לא מצליחים להסביר מה חסר בלוגו.",
  },
] as const;

export default function V4() {
  const root = useRef<HTMLDivElement>(null);
  const anims = useRef<Animation[]>([]);
  const timer = useRef<number | undefined>(undefined);
  const [slow, setSlow] = useState(false);

  const end = useCallback(() => {
    window.clearTimeout(timer.current);
    anims.current.forEach((a) => a.cancel());
    anims.current = [];
    document.documentElement.removeAttribute("data-intro");
    document.documentElement.style.overflow = "";
    try {
      sessionStorage.setItem(SEEN, "1");
    } catch {}
  }, []);

  const skip = useCallback(() => {
    anims.current.forEach((a) => a.finish());
    end();
  }, [end]);

  const play = useCallback(
    (k: number) => {
      const el = root.current;
      if (!el) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return end();
      end();
      document.documentElement.setAttribute("data-intro", "");
      document.documentElement.style.overflow = "hidden";
      window.scrollTo(0, 0);

      const t = (ms: number) => ms * k;
      const all = (sel: string) => Array.from(el.querySelectorAll<HTMLElement>(`[data-a="${sel}"]`));
      const add = (n: Element | null, frames: Keyframe[], o: KeyframeAnimationOptions) => {
        if (n) anims.current.push(n.animate(frames, { fill: "both", ...o }));
      };

      /* ── 01 WHAT YOU SEE — a held, centred composition (0 → 1.15s) ───────── */
      const reveal = t(1150);

      /* ── 02 the reveal — one continuous physical gesture (1.15 → 2.7s).
            The sheet is drawn away to the left, so the full stop stays exactly where it is. */
      const revealDur = t(1550);
      all("cover").forEach((n) => add(n, [{ transform: "translateX(0)" }, { transform: "translateX(-104%)" }], { delay: reveal, duration: revealDur, easing: GESTURE }));

      /* ── 02 hold — WHAT YOU DON'T SEE, long enough to read (2.7 → 3.9s) ─── */
      const settle = reveal + revealDur + t(1200);

      /* ── 03 settle — the label steps back, then each term travels to its place,
            one after another; the title rises only once the terms have left ───── */
      add(el.querySelector('[data-a="termLabel"]'), [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-6px)" }], {
        delay: settle,
        duration: t(420),
        easing: EASE_IN,
      });

      const travel = t(1000);
      const stagger = t(110);
      TERMS.forEach((term, i) => {
        const word = el.querySelector<HTMLElement>(`[data-term="${term.key}"]`);
        const note = el.querySelector<HTMLElement>(`[data-note="${term.key}"] [data-a="noteText"]`);
        const lead = el.querySelector<HTMLElement>(`[data-note="${term.key}"] [data-a="noteLead"]`);
        if (!word || !note) return;
        const a = word.getBoundingClientRect();
        const b = note.getBoundingClientRect();
        const sc = b.height / a.height;
        const dx = b.left - a.left;
        const dy = b.top - a.top;
        const d = settle + t(160) + stagger * i;
        add(word, [{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${dx}px,${dy}px) scale(${sc})` }], { delay: d, duration: travel, easing: GESTURE });
        // the word is gone before it lands, so it never sits on top of its label
        add(word, [{ opacity: 1 }, { opacity: 0 }], { delay: d + travel * 0.55, duration: travel * 0.35, easing: "linear" });
        add(note, [{ opacity: 0 }, { opacity: 1 }], { delay: d + travel * 0.95, duration: t(380), easing: SETTLE });
        add(lead, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { delay: d + travel, duration: t(520), easing: SETTLE });
      });
      const termsDone = settle + t(160) + stagger * (TERMS.length - 1) + travel;

      // the title rises into the space the terms have cleared
      const rise = settle + t(160) + stagger * 4 + travel * 0.42;
      const riseDur = t(1000);
      all("titleLine").forEach((n, i) =>
        add(n, [{ transform: "translateY(130%)" }, { transform: "translateY(0)" }], { delay: rise + t(140) * i, duration: riseDur, easing: SETTLE }),
      );

      // the lime full stop travels from "The Brand" to "Branding" and lands with the second line
      const dot = el.querySelector<HTMLElement>('[data-a="travel"]');
      const from = el.querySelector<HTMLElement>("[data-cover-stop]");
      const stop = el.querySelector<HTMLElement>('[data-a="stop"]');
      if (dot && from && stop) {
        const h = el.getBoundingClientRect();
        const a = from.getBoundingClientRect();
        const b = stop.getBoundingClientRect();
        const line = stop.closest<HTMLElement>('[data-a="titleLine"]');
        const lift = line ? new DOMMatrix(getComputedStyle(line).transform).m42 : 0;
        Object.assign(dot.style, { left: `${a.left - h.left}px`, top: `${a.top - h.top}px`, width: `${a.width}px`, height: `${a.height}px` });
        const landed = rise + t(140) + riseDur;
        add(dot, [{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${b.left - a.left}px,${b.top - lift - a.top}px) scale(${b.width / a.width})` }], {
          delay: rise + t(140),
          duration: riseDur,
          easing: SETTLE,
        });
        add(dot, [{ opacity: 1 }, { opacity: 0 }], { delay: landed, duration: 1, easing: "linear" });
        add(stop, [{ opacity: 0 }, { opacity: 1 }], { delay: landed, duration: 1, easing: "linear" });
      }

      // a short stillness, then the page around the cover comes in quietly
      const after = Math.max(termsDone, rise + t(140) + riseDur) + t(200);
      all("heroChrome").forEach((n) => add(n, [{ opacity: 0 }, { opacity: 1 }], { delay: after, duration: t(700), easing: SETTLE }));
      all("propLine").forEach((n, i) =>
        add(n, [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }], { delay: after + t(90) * i, duration: t(800), easing: SETTLE }),
      );
      add(el.querySelector('[data-a="chapter2"]'), [{ opacity: 0 }, { opacity: 1 }], { delay: after + t(300), duration: t(900), easing: SETTLE });
      add(el.querySelector('[data-a="rule"]'), [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { delay: after, duration: t(900), easing: SETTLE });

      timer.current = window.setTimeout(end, after + t(1300));
    },
    [end],
  );

  useEffect(() => {
    if (document.documentElement.hasAttribute("data-intro")) play(1);
    const onKey = (e: KeyboardEvent) => {
      if (document.documentElement.hasAttribute("data-intro") && ["Escape", "Enter", " "].includes(e.key)) skip();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      end();
    };
  }, [play, skip, end]);

  return (
    <div ref={root} className={`${btv.page} ${s.page}`}>
      {/* ═══ the cover: conceptual hero ═══ */}
      <section className={s.hero} aria-labelledby="v4-title">
        <div className={s.grid} aria-hidden="true" dir="ltr">
          <div className={s.gridInner}>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} />
            ))}
          </div>
        </div>

        <SiteHeader />

        <div className={`${btv.wrap} ${s.cover}`}>
          <h1 id="v4-title" className={s.title} lang="en" dir="ltr">
            <span className={s.mask}>
              <span data-a="titleLine" className={s.line1}>
                The Other Side
              </span>
            </span>
            <span className={s.mask}>
              <span data-a="titleLine" className={s.line2}>
                <span className={s.of}>of</span> <span className={s.upright}>Branding</span>
                <span className={s.srOnly}>.</span>
                <span className={s.stop} data-a="stop" aria-hidden="true" />
              </span>
            </span>
          </h1>

          {TERMS.map((n) => (
            <p key={n.key} className={`${s.note} ${s[n.key]}`} data-note={n.key} lang="en" dir="ltr">
              <span className={s.noteLead} data-a="noteLead" aria-hidden="true" />
              <span data-a="noteText">{n.label}</span>
            </p>
          ))}
        </div>

      </section>

      {/* ═══ the proposition — same canvas, after a hairline ═══ */}
      <section className={s.prop} aria-labelledby="v4-prop">
        <div className={s.propRails} aria-hidden="true" dir="ltr">
          <div className={s.propRailsInner} />
        </div>
        <div className={btv.wrap}>
          <hr className={s.rule} data-a="rule" />
          <div className={s.propBody}>
            <h2 id="v4-prop" className={s.propHead}>
              <span className={s.premise} data-a="propLine">
                אתם טובים במה שאתם עושים.
              </span>{" "}
              <span className={s.question} data-a="propLine">
                אבל האם הלקוחות שלכם
                <br className={s.brWide} /> מבינים את זה?
              </span>
            </h2>
            <p className={s.support} data-a="propLine">
              אסטרטגיית מותג שתמקד אתכם, שפה שתבדל אתכם ומסרים שיהפכו את המורכב לפשוט{"\u00a0"}– כל מה שצריך כדי שלא
              יפספסו אתכם.
            </p>
            <div className={s.ctas} data-a="propLine">
              <a href="#contact" className={s.talk} lang="en" dir="ltr">
                <span className={s.talkBg} aria-hidden="true" />
                <span className={s.talkLabel}>Let&rsquo;s talk</span>
                <span className={s.talkIcon} aria-hidden="true">
                  <svg viewBox="0 0 14 14" focusable="false">
                    <path d="M3.5 10.5 L10.5 3.5 M4.5 3.5 H10.5 V9.5" />
                  </svg>
                </span>
              </a>
              <a href="#work" className={s.work} lang="en" dir="ltr">
                <span className={s.workLabel}>My projects</span>
                <svg viewBox="0 0 12 16" aria-hidden="true" focusable="false">
                  <path d="M6 1 V14 M1.5 9.5 L6 14 L10.5 9.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ chapter two: the challenges, on lavender ═══ */}
      <section className={s.challenges} data-a="chapter2" aria-labelledby="v4-familiar">
        <div className={`${btv.wrap} ${s.chGrid}`}>
          <h2 id="v4-familiar" className={s.chHead}>
            נשמע מוכר?
          </h2>
          <ol className={s.chList}>
            {CHALLENGES.map((c) => (
              <li key={c.label} className={s.chItem}>
                <p className={s.chLabel} lang="en" dir="ltr">
                  {c.label}
                </p>
                <p className={s.chText}>{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div id="work" className={s.after} />

      {/* ═══ intro layers — fixed to the visible viewport ═══ */}
      <div className={`${btv.under} ${s.layer} ${s.underLayer}`} data-a="under" aria-hidden="true">
        <div className={s.stack}>
          <p className={s.layerLabel} data-a="termLabel">
            WHAT YOU DON&rsquo;T SEE
          </p>
          <p className={s.terms} lang="en" dir="ltr">
            {TERMS.map((n) => (
              <span key={n.key} className={s.term}>
                <span data-term={n.key}>{n.word}</span>
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className={`${btv.cover} ${s.layer} ${s.coverLayer}`} data-a="cover" aria-hidden="true" onClick={skip}>
        <div className={s.stack}>
          <p className={`${s.layerLabel} ${s.onGreen}`}>WHAT YOU SEE</p>
          <p className={s.brand} lang="en" dir="ltr">
            <span className={btv.the}>The</span> <span className={btv.brandWord}>Brand</span>
            <span className={s.srOnly}>.</span>
            <span className={s.coverStop} data-cover-stop aria-hidden="true" />
          </p>
        </div>
      </div>

      {/* the full stop that travels from the cover into the title */}
      <span className={s.travel} data-a="travel" aria-hidden="true" />

      {/* review-only controls */}
      <div className={btv.review} lang="en" dir="ltr" aria-label="Preview controls">
        <button type="button" onClick={() => play(slow ? 1.6 : 1)}>
          Replay intro
        </button>
        <button type="button" onClick={() => setSlow((v) => !v)} aria-pressed={slow}>
          {slow ? "Slow review" : "Review pace"}
        </button>
      </div>
    </div>
  );
}
