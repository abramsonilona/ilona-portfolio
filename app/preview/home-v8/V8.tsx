"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import ProjectFooter from "@/components/layout/ProjectFooter";
import { SiteHeader } from "../home/BehindTheVisible";
import btv from "../home/btv.module.css";
import { EnHead, Familiar, GoodNews, Services, Work, Thinking, TheySay } from "./Sections";
import s from "./v8.module.css";

const GESTURE = "cubic-bezier(0.65, 0, 0.35, 1)";
const SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE_IN = "cubic-bezier(0.55, 0, 0.75, 0.25)";
const SEEN = "ia-intro-seen";
const WHATSAPP = "https://wa.me/972532777569";

/* ── approved copy ───────────────────────────────────────────── */

const TERMS = [
  { key: "research", label: "RESEARCH", word: "Research." },
  { key: "strategy", label: "STRATEGY", word: "Strategy." },
  { key: "positioning", label: "POSITIONING", word: "Positioning." },
  { key: "messaging", label: "MESSAGING", word: "Messaging." },
  { key: "language", label: "LANGUAGE", word: "Language." },
] as const;

/* ── page ────────────────────────────────────────────────────── */

export default function V8() {
  const root = useRef<HTMLDivElement>(null);
  const anims = useRef<Animation[]>([]);
  const timer = useRef<number | undefined>(undefined);
  const [slow, setSlow] = useState(false);
  const [news, setNews] = useState<"a" | "b">("b");
  const [sayBg, setSayBg] = useState<"soft" | "brand" | "neutral">("soft");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const n = q.get("news");
    const b = q.get("say");
    /* eslint-disable react-hooks/set-state-in-effect */
    if (n === "a" || n === "b") setNews(n);
    if (b === "soft" || b === "brand" || b === "neutral") setSayBg(b);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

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

      // 01 — WHAT YOU SEE, held still
      const reveal = t(1150);
      // 02 — one continuous gesture; the sheet leaves to the left so the full stop stays put
      const revealDur = t(1550);
      all("cover").forEach((n) => add(n, [{ transform: "translateX(0)" }, { transform: "translateX(-104%)" }], { delay: reveal, duration: revealDur, easing: GESTURE }));
      // 02 — WHAT YOU DON'T SEE, long enough to read
      const settle = reveal + revealDur + t(1250);

      // 03a — the terms settle, one at a time, into their annotations
      add(el.querySelector('[data-a="termLabel"]'), [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-6px)" }], {
        delay: settle,
        duration: t(420),
        easing: EASE_IN,
      });
      const travel = t(1050);
      const stagger = t(150);
      // the editorial rule surfaces as the first term arrives — no second movement across the words
      add(el.querySelector('[data-a="termRule"]'), [{ opacity: 0 }, { opacity: 0.8 }], {
        delay: settle + t(180) + travel * 0.85,
        duration: t(700),
        easing: SETTLE,
      });
      TERMS.forEach((term, i) => {
        const word = el.querySelector<HTMLElement>(`[data-term="${term.key}"]`);
        const note = el.querySelector<HTMLElement>(`[data-note="${term.key}"] [data-a="noteText"]`);
        const lead = el.querySelector<HTMLElement>(`[data-note="${term.key}"] [data-a="noteLead"]`);
        if (!word || !note) return;
        const a = word.getBoundingClientRect();
        const b = note.getBoundingClientRect();
        // bottom-up: the lower words leave first, so no path crosses a word still waiting
        const d = settle + t(180) + stagger * (TERMS.length - 1 - i);
        add(word, [{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.height / a.height})` }], {
          delay: d,
          duration: travel,
          easing: GESTURE,
        });
        add(word, [{ opacity: 1 }, { opacity: 0 }], { delay: d + travel * 0.55, duration: travel * 0.35, easing: "linear" });
        add(note, [{ opacity: 0 }, { opacity: 1 }], { delay: d + travel * 0.95, duration: t(420), easing: SETTLE });
        add(lead, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { delay: d + travel, duration: t(560), easing: SETTLE });
      });
      const termsLanded = settle + t(180) + stagger * (TERMS.length - 1) + travel;

      // 03b — the full stop takes its place first …
      const dot = el.querySelector<HTMLElement>('[data-a="travel"]');
      const from = el.querySelector<HTMLElement>("[data-cover-stop]");
      const stop = el.querySelector<HTMLElement>('[data-a="stop"]');
      const dotAt = termsLanded - t(250);
      const dotDur = t(950);
      if (dot && from && stop) {
        const h = el.getBoundingClientRect();
        const a = from.getBoundingClientRect();
        const b = stop.getBoundingClientRect();
        Object.assign(dot.style, { left: `${a.left - h.left}px`, top: `${a.top - h.top}px`, width: `${a.width}px`, height: `${a.height}px` });
        add(dot, [{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.width / a.width})` }], {
          delay: dotAt,
          duration: dotDur,
          easing: GESTURE,
        });
        add(dot, [{ opacity: 1 }, { opacity: 0 }], { delay: dotAt + dotDur + t(1300), duration: 1, easing: "linear" });
        add(stop, [{ opacity: 0 }, { opacity: 1 }], { delay: dotAt + dotDur + t(1300), duration: 1, easing: "linear" });
      }

      // 03c — … then the sentence appears around it, without masks or clipping
      const titleAt = dotAt + dotDur - t(150);
      all("titleLine").forEach((n, i) =>
        add(
          n,
          [
            { opacity: 0, transform: "translateY(0.12em)", filter: "blur(6px)" },
            { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
          ],
          { delay: titleAt + t(180) * i, duration: t(1200), easing: SETTLE },
        ),
      );

      // 03d — stillness, then the page around the cover
      const after = titleAt + t(180) + t(1200) + t(250);
      all("heroChrome").forEach((n) => add(n, [{ opacity: 0 }, { opacity: 1 }], { delay: after, duration: t(700), easing: SETTLE }));
      all("propLine").forEach((n, i) =>
        add(n, [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }], { delay: after + t(90) * i, duration: t(800), easing: SETTLE }),
      );
      all("below").forEach((n) => add(n, [{ opacity: 0 }, { opacity: 1 }], { delay: after + t(300), duration: t(800), easing: SETTLE }));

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
      {/* ═══ 1 · one opening: the concept beside the argument, the thinking on one rule beneath ═══ */}
      <section className={s.hero} aria-labelledby="v8-prop">
        <SiteHeader hrefs={{ Services: "#services", Projects: "#work" }} />
        <div className={`${btv.wrap} ${s.h8}`}>
          <div className={s.h8Grid} dir="ltr">
            <p className={`${s.title} ${s.h8Title}`} lang="en" dir="ltr">
              <span data-a="titleLine" className={`${s.tLine} ${s.line1}`}>
                The Other Side
              </span>
              <span data-a="titleLine" className={`${s.tLine} ${s.line2}`}>
                <span className={s.of}>of</span> <span className={s.upright}>Branding</span>
                <span className={s.srOnly}>.</span>
                <span className={s.stop} data-a="stop" aria-hidden="true" />
              </span>
            </p>
            <div className={s.h8Arg} dir="rtl" lang="he">
              <h1 id="v8-prop" className={s.argHead}>
                <span className={s.argPremise} data-a="propLine">
                  אתם טובים במה שאתם עושים.
                </span>{" "}
                <span className={s.argQuestion} data-a="propLine">
                  אבל האם הלקוחות שלכם מבינים את זה?
                </span>
              </h1>
              <p className={s.argSupport} data-a="propLine">
                אסטרטגיית מותג שתמקד אתכם, שפה שתבדל אתכם ומסרים שיהפכו את המורכב לפשוט{"\u00a0"}– כל מה שצריך כדי שלא
                יפספסו אתכם.
              </p>
              <div className={s.ctas} data-a="propLine">
                <TalkCta href="#contact" label="Let’s talk" />
                <a href="#work" className={s.work} lang="en" dir="ltr">
                  <span className={s.workLabel}>My projects</span>
                  <DownArrow />
                </a>
              </div>
            </div>
          </div>
          <div className={s.h8Terms} lang="en" dir="ltr">
            <span className={s.h8Rule} data-a="termRule" aria-hidden="true" />
            <ul className={s.h8Notes} aria-label="The other side of branding">
              {TERMS.map((n) => (
                <li key={n.key} className={s.h8Note} data-note={n.key}>
                  <span data-a="noteText">{n.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div data-a="below">
        <Familiar />
        <GoodNews variant={news} />
        <Services />
        <Work />
        <Thinking />
        <TheySay bg={sayBg} />
        <Contact />
        <ProjectFooter contactLinks />
      </div>

      {/* ═══ intro layers, pinned to the visible viewport ═══ */}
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
      <span className={s.travel} data-a="travel" aria-hidden="true" />

      <div className={btv.review} lang="en" dir="ltr" aria-label="Preview controls">
        <button type="button" onClick={() => play(slow ? 1.6 : 1)}>
          Replay intro
        </button>
        <button type="button" onClick={() => setSlow((v) => !v)} aria-pressed={slow}>
          {slow ? "Slow review" : "Review pace"}
        </button>
        <button type="button" onClick={() => setNews((v) => (v === "a" ? "b" : "a"))}>
          Good News: {news === "a" ? "A — green" : "B — editorial"}
        </button>
        <button type="button" onClick={() => setSayBg((v) => (v === "soft" ? "brand" : v === "brand" ? "neutral" : "soft"))}>
          They Say: {sayBg === "soft" ? "#F3EBFF" : sayBg === "brand" ? "#E8D4FF" : "neutral"}
        </button>
      </div>
    </div>
  );
}

/* ── shared bits ─────────────────────────────────────────────── */

function DownArrow() {
  return (
    <svg viewBox="0 0 12 16" aria-hidden="true" focusable="false">
      <path d="M6 1 V14 M1.5 9.5 L6 14 L10.5 9.5" />
    </svg>
  );
}

/* the Signature Dot — English (dot on the right) or Hebrew (dot on the left), light or dark */
function TalkCta({ href, label, he = false, dark = false, asButton = false }: { href?: string; label: string; he?: boolean; dark?: boolean; asButton?: boolean }) {
  const cls = `${s.talk} ${he ? s.talkHe : ""} ${dark ? s.talkDark : ""}`;
  const inner = (
    <>
      <span className={s.talkBg} aria-hidden="true" />
      <span className={s.talkLabel}>{label}</span>
      <span className={s.talkIcon} aria-hidden="true">
        <svg viewBox="0 0 14 14" focusable="false">
          {he ? <path d="M10.5 10.5 L3.5 3.5 M9.5 3.5 H3.5 V9.5" /> : <path d="M3.5 10.5 L10.5 3.5 M4.5 3.5 H10.5 V9.5" />}
        </svg>
      </span>
    </>
  );
  if (asButton)
    return (
      <button type="submit" className={cls}>
        {inner}
      </button>
    );
  return (
    <a href={href} className={cls} lang={he ? "he" : "en"} dir={he ? "rtl" : "ltr"}>
      {inner}
    </a>
  );
}

/* ═══ 9 · LET'S TALK — set like Naming's invitation ═══ */
function Contact() {
  const [notice, setNotice] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!String(f.get("name") || "").trim()) next.name = "נא למלא שם מלא";
    if (!/^\+?[\d\s\-()]{9,}$/.test(String(f.get("phone") || "").trim())) next.phone = "נא למלא מספר טלפון תקין";
    setErrors(next);
    if (Object.keys(next).length) return;
    setNotice("Preview only — the form is not connected to a submission service yet. Nothing was sent.");
  };
  return (
    <section className={s.sec} id="contact" aria-labelledby="v8-contact">
      <div className={btv.wrap}>
        <EnHead id="v8-contact-en">LET&rsquo;S TALK</EnHead>
        <div className={s.contactGrid}>
          <div className={s.contactIntro}>
            {/* the same portrait as the Naming page's "נעים מאוד" */}
            <img src="/naming/about-photo.jpg" alt="אילונה אברמסון" width={848} height={1131} loading="lazy" className={s.contactPortrait} />
            <h3 id="v8-contact" className={s.heHead}>
              מה האתגר של המותג שלכם כרגע?
            </h3>
            <p className={s.contactSub}>גם אם אתם לא בטוחים מה בדיוק אתם צריכים, תכתבו בפריסטייל.</p>
          </div>
          <form className={s.form} onSubmit={onSubmit} noValidate>
            <Field id="name" label="שם מלא *" autoComplete="name" required error={errors.name} />
            <Field id="phone" label="טלפון *" type="tel" autoComplete="tel" inputMode="tel" required error={errors.phone} ltr />
            <Field id="email" label="מייל" type="email" autoComplete="email" ltr />
            <Field id="about" label="ספרו לי קצת על העסק שלכם" textarea />
            <div className={s.formActions}>
              <TalkCta label="בואו נדבר" he asButton />
              <a href={WHATSAPP} className={s.whatsapp} target="_blank" rel="noopener noreferrer">
                מעדיפים וואטסאפ?
              </a>
            </div>
            <p className={s.formNotice} role="status" aria-live="polite" lang="en" dir="ltr">
              {notice}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  type = "text",
  textarea,
  required,
  error,
  ltr,
  ...rest
}: {
  id: string;
  label: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
  error?: string;
  ltr?: boolean;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  const common = {
    id,
    name: id,
    required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-err` : undefined,
    className: s.input,
    dir: ltr ? "ltr" : undefined,
  };
  return (
    <div className={`${s.field} ${textarea ? s.fieldWide : ""}`}>
      <label htmlFor={id} className={s.label}>
        {label}
      </label>
      {textarea ? <textarea {...common} rows={3} /> : <input {...common} type={type} {...rest} />}
      {error && (
        <span id={`${id}-err`} className={s.err}>
          {error}
        </span>
      )}
    </div>
  );
}
