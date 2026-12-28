"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SiteHeader } from "../home/BehindTheVisible";
import btv from "../home/btv.module.css";
import s from "./v3.module.css";

const SLIDE = "cubic-bezier(0.77, 0, 0.18, 1)";
const OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const MOVE = "cubic-bezier(0.65, 0, 0.25, 1)";
const SEEN = "ia-intro-seen";

/* the four annotations; the first three are the terms the reveal exposes */
const NOTES = [
  { key: "research", label: "RESEARCH", from: "Research." },
  { key: "strategy", label: "STRATEGY", from: "Strategy." },
  { key: "messaging", label: "MESSAGING", from: null },
  { key: "language", label: "LANGUAGE", from: "Language." },
] as const;

export default function V3() {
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

      const q = (sel: string) => Array.from(el.querySelectorAll<HTMLElement>(`[data-a="${sel}"]`));
      const t = (ms: number) => ms * k;
      const add = (n: Element, frames: Keyframe[], o: KeyframeAnimationOptions) =>
        anims.current.push(n.animate(frames, { fill: "both", ...o }));
      const each = (sel: string, frames: Keyframe[], o: KeyframeAnimationOptions, stagger = 0) =>
        q(sel).forEach((n, i) => add(n, frames, { ...o, delay: (o.delay as number) + t(stagger) * i }));

      // FRAME 01 → 02 — the green surface is lifted off, as before
      const coverAt = t(1050);
      const coverDur = t(1150);
      each("cover", [{ transform: "translateX(0)" }, { transform: "translateX(112%)" }], { delay: coverAt, duration: coverDur, easing: SLIDE });
      each("coverInk", [{ transform: "translateX(0)" }, { transform: "translateX(-14%)" }], { delay: coverAt, duration: coverDur, easing: SLIDE });
      each("under", [{ transform: "translateX(-2.5%)" }, { transform: "translateX(0)" }], { delay: coverAt, duration: coverDur, easing: SLIDE });

      // FRAME 03 → 04 — the strategic terms don't leave: each one travels to its place on the grid
      const move = coverAt + coverDur + t(900);
      const moveDur = t(900);
      NOTES.forEach((n, i) => {
        const target = el.querySelector<HTMLElement>(`[data-note="${n.key}"] [data-a="noteText"]`);
        if (!target) return;
        const delay = move + t(70) * i;
        if (n.from) {
          const word = el.querySelector<HTMLElement>(`[data-term="${n.key}"]`);
          if (word) {
            const a = word.getBoundingClientRect();
            const b = target.getBoundingClientRect();
            const sc = b.height / a.height;
            const dx = b.left - a.left;
            const dy = b.top - a.top;
            add(word, [{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${dx}px,${dy}px) scale(${sc})` }], {
              delay,
              duration: moveDur,
              easing: MOVE,
            });
            // hand over to the small caps label as it lands
            add(word, [{ opacity: 1 }, { opacity: 0 }], { delay: delay + moveDur * 0.78, duration: t(140), easing: "linear" });
          }
        }
        // the small caps label takes over where the word lands
        add(target, [{ opacity: 0 }, { opacity: 1 }], { delay: delay + moveDur * 0.86, duration: t(220), easing: OUT });
        const lead = el.querySelector(`[data-note="${n.key}"] [data-a="noteLead"]`);
        if (lead) add(lead, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { delay: delay + moveDur * 0.8, duration: t(420), easing: OUT });
      });
      each("termLabel", [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], { delay: move, duration: t(380), easing: MOVE });

      // the title rises into the space the terms vacate
      const rise = move + moveDur * 0.8;
      each("titleLine", [{ transform: "translateY(130%)" }, { transform: "translateY(0)" }], { delay: rise, duration: t(950), easing: OUT }, 90);
      each("heroChrome", [{ opacity: 0 }, { opacity: 1 }], { delay: rise + t(500), duration: t(600), easing: OUT });

      // the lime full stop never leaves: from "The Brand" it travels to "Branding"
      const travel = el.querySelector<HTMLElement>('[data-a="travel"]');
      const from = el.querySelector<HTMLElement>("[data-cover-stop]");
      const stop = el.querySelector<HTMLElement>('[data-a="stop"]');
      const hero = el.querySelector<HTMLElement>("section");
      if (travel && from && stop && hero) {
        const h = hero.getBoundingClientRect();
        const a = from.getBoundingClientRect();
        const b = stop.getBoundingClientRect();
        const line = stop.closest<HTMLElement>('[data-a="titleLine"]');
        const lift = line ? new DOMMatrix(getComputedStyle(line).transform).m42 : 0;
        Object.assign(travel.style, { left: `${a.left - h.left}px`, top: `${a.top - h.top}px`, width: `${a.width}px`, height: `${a.height}px` });
        const dx = b.left - a.left;
        const dy = b.top - lift - a.top;
        const sc = b.width / a.width;
        add(travel, [{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${dx}px,${dy}px) scale(${sc})` }], {
          delay: rise,
          duration: t(950),
          easing: OUT,
          transformOrigin: "0 0",
        } as KeyframeAnimationOptions);
        add(travel, [{ opacity: 1 }, { opacity: 0 }], { delay: rise + t(950), duration: 1, easing: "linear" });
        add(stop, [{ opacity: 0 }, { opacity: 1 }], { delay: rise + t(950), duration: 1, easing: "linear" });
      }

      // the next chapter opens: the lavender rises from below
      const chapter = rise + t(700);
      each("chapter", [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { delay: chapter, duration: t(900), easing: MOVE });
      each("chapterLine", [{ transform: "translateY(130%)" }, { transform: "translateY(0)" }], { delay: chapter + t(300), duration: t(900), easing: OUT }, 80);

      timer.current = window.setTimeout(end, chapter + t(1500));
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
      {/* ── chapter 0: the cover (the conceptual hero) ─────────── */}
      <section className={s.hero} aria-labelledby="v3-title">
        <div className={s.grid} aria-hidden="true" dir="ltr">
          <div className={s.gridInner}>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} />
            ))}
          </div>
        </div>

        <SiteHeader />

        <div className={`${btv.wrap} ${s.cover}`}>
          <h1 id="v3-title" className={s.title} lang="en" dir="ltr">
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

          {NOTES.map((n) => (
            <p key={n.key} className={`${s.note} ${s[n.key]}`} data-note={n.key} lang="en" dir="ltr">
              <span className={s.noteLead} data-a="noteLead" aria-hidden="true" />
              <span data-a="noteText">{n.label}</span>
            </p>
          ))}
        </div>

        {/* the full stop that travels: lime on the cover, lime in the title */}
        <span className={s.travel} data-a="travel" aria-hidden="true" />

        {/* intro layers — FRAME 03: what you don't see */}
        <div className={`${btv.under} ${s.under}`} data-a="under" aria-hidden="true">
          <div className={`${btv.wrap} ${btv.layerGrid}`}>
            <p className={btv.label} data-a="termLabel">
              WHAT YOU DON&rsquo;T SEE
            </p>
            <p className={`${btv.terms} ${s.terms}`} lang="en" dir="ltr">
              {NOTES.filter((n) => n.from).map((n) => (
                <span key={n.key} className={s.term}>
                  <span data-term={n.key}>{n.from}</span>
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* FRAME 01: what you see */}
        <div className={`${btv.cover} ${s.coverLayer}`} data-a="cover" aria-hidden="true" onClick={skip}>
          <div className={`${btv.wrap} ${btv.layerGrid}`} data-a="coverInk">
            <p className={btv.label}>WHAT YOU SEE</p>
            <p className={btv.brand} lang="en" dir="ltr">
              <span className={btv.the}>The</span> <span className={btv.brandWord}>Brand</span>
              <span className={s.srOnly}>.</span>
              <span className={s.coverStop} data-cover-stop aria-hidden="true" />
            </p>
          </div>
        </div>
      </section>

      {/* ── chapter 1: the proposition ─────────────────────────── */}
      <section className={s.chapter} data-a="chapter" aria-labelledby="v3-prop">
        <div className={`${btv.wrap} ${s.chapterGrid}`}>
          <h2 id="v3-prop" className={s.prop}>
            <span className={s.premise}>
              <span className={s.mask}>
                <span data-a="chapterLine">אתם טובים במה שאתם עושים.</span>
              </span>
            </span>{" "}
            <span className={s.question}>
              {/* two lines on wide screens, three on a phone — breaking at natural pauses */}
              <span className={s.qWide}>
                <span className={s.mask}>
                  <span data-a="chapterLine">אבל האם הלקוחות שלכם</span>
                </span>{" "}
                <span className={s.mask}>
                  <span data-a="chapterLine">מבינים את זה?</span>
                </span>
              </span>
              <span className={s.qNarrow}>
                <span className={s.mask}>
                  <span data-a="chapterLine">אבל האם</span>
                </span>{" "}
                <span className={s.mask}>
                  <span data-a="chapterLine">הלקוחות שלכם</span>
                </span>{" "}
                <span className={s.mask}>
                  <span data-a="chapterLine">מבינים את זה?</span>
                </span>
              </span>
            </span>
          </h2>
          <p className={s.support}>
            <span className={s.mask}>
              <span data-a="chapterLine">
                אסטרטגיית מותג שתמקד אתכם, שפה שתבדל אתכם ומסרים שיהפכו את המורכב לפשוט{"\u00a0"}– כל מה שצריך כדי
                שלא יפספסו אתכם.
              </span>
            </span>
          </p>
          <div className={s.ctas}>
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
      </section>

      <div id="work" className={s.after} />

      {/* review-only controls */}
      <div className={btv.review} lang="en" dir="ltr" aria-label="Preview controls">
        <button type="button" onClick={() => play(slow ? 1.7 : 1)}>
          Replay intro
        </button>
        <button type="button" onClick={() => setSlow((v) => !v)} aria-pressed={slow}>
          {slow ? "Slow review" : "Production pace"}
        </button>
      </div>
    </div>
  );
}
