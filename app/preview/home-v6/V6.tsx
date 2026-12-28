"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motionValue } from "framer-motion";
import ProjectFooter from "@/components/layout/ProjectFooter";
import { SiteHeader } from "../home/BehindTheVisible";
import btv from "../home/btv.module.css";
import Metaphor from "./Metaphors";
import ThinkingLine from "./ThinkingLine";
import s from "./v6.module.css";

const GESTURE = "cubic-bezier(0.65, 0, 0.35, 1)";
const SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE_IN = "cubic-bezier(0.55, 0, 0.75, 0.25)";
const SEEN = "ia-intro-seen";
const WHATSAPP = "https://wa.me/972532777569";
const FULL = motionValue(1);

/* ── approved copy ───────────────────────────────────────────── */

const TERMS = [
  { key: "research", label: "RESEARCH", word: "Research." },
  { key: "strategy", label: "STRATEGY", word: "Strategy." },
  { key: "positioning", label: "POSITIONING", word: "Positioning." },
  { key: "messaging", label: "MESSAGING", word: "Messaging." },
  { key: "language", label: "LANGUAGE", word: "Language." },
] as const;

// the emphasised phrase stays inside the approved sentence; only its weight changes
const PAINS: [string, string, string][] = [
  ["כשאתם צריכים להסביר מה מיוחד בכם, אתם עונים ״מקצועיות, ניסיון ואיכות״, ", "בדיוק כמו המתחרים", "."],
  ["כשמישהו שואל אתכם מה בדיוק אתם עושים, ואחרי 10 דקות של הסברים ", "הוא עדיין לא מבין", "."],
  ["האתר, הסושיאל והמצגות נשמעים כאילו כתבו אותם חמישה אנשים שונים, ", "ואף אחד מהם לא נשמע כמוכם", "."],
  ["כשהמעצב כבר בסבב סקיצות שלישי, ואתם עדיין לא מצליחים להסביר ", "מה חסר בלוגו", "."],
];

const SERVICES = [
  {
    key: "understand" as const,
    name: "UNDERSTAND",
    title: "למצוא את הכיוון הנכון",
    body: "להבין מה מיוחד בכם, איפה נמצאת ההזדמנות שלכם ולמה שיבחרו דווקא בכם.",
    links: ["Brand Strategy", "Strategic Insights"],
  },
  {
    key: "express" as const,
    name: "EXPRESS",
    title: "להישמע כמו עצמכם",
    body: "למצוא את המילים, השפה והרעיונות שיבטאו את מה שהופך אתכם למי שאתם.",
    links: ["Messaging & Verbal Identity", "Naming & Creative"],
  },
  {
    key: "enable" as const,
    name: "ENABLE",
    title: "לתת ל-AI להבין את המותג שלכם",
    body: "להפוך את אסטרטגיית המותג לתשתית עבודה חכמה, שתאפשר לכם ולצוות שלכם לעבוד עם כלי AI שמכירים את המותג, מבינים את האסטרטגיה שלו ויודעים לדבר בשפה שלו.",
    links: ["Brand & AI Enablement"],
  },
  {
    key: "guide" as const,
    name: "GUIDE",
    title: "לדעת שיש עם מי להתייעץ",
    body: "לקבל ליווי אסטרטגי בהחלטות, במהלכים ובאתגרים שהמותג פוגש גם אחרי שהאסטרטגיה מוכנה.",
    links: ["Brand Advisory"],
  },
];

type Img = { src: string; w: number; h: number; alt: string };
const PROJECTS: { key: string; name: string; meta: string; q: string; imgs: Img[]; href?: string }[] = [
  {
    key: "sea",
    name: "SEA VALIANT",
    meta: "B2B TECHNOLOGY / BRAND STRATEGY",
    q: "איך הופכים מוצר טכנולוגי מורכב להבטחה אנושית פשוטה?",
    imgs: [],
  },
  {
    key: "myjool",
    name: "MYJOOL",
    meta: "FMCG / NAMING",
    q: "איך נותנים לתמר ישראלי שם שיעבוד גם על מדף באירופה?",
    imgs: [
      { src: "/naming/web/myjool-3.jpg", w: 1536, h: 2048, alt: "חנות MYJOOL בתערוכה" },
      { src: "/naming/web/myjool-2.jpg", w: 2048, h: 1536, alt: "דוכן MYJOOL" },
      { src: "/naming/web/myjool-4.jpg", w: 1536, h: 2048, alt: "מדף MYJOOL" },
    ],
    href: "/projects/myjool",
  },
  {
    key: "shapira",
    name: "בירה שפירא",
    meta: "FOOD & BEVERAGE / TONE OF VOICE & WEBSITE COPY",
    q: "איך כותבים אתר שעושה חשק לבירה?",
    imgs: [
      { src: "/preview-v6/shapira-1.jpg", w: 1000, h: 1072, alt: "עמוד הבית של אתר בירה שפירא" },
      { src: "/preview-v6/shapira-2.jpg", w: 1000, h: 1121, alt: "עמוד בירה באתר בירה שפירא" },
      { src: "/preview-v6/shapira-3.jpg", w: 1000, h: 1121, alt: "עמוד בירה נוסף באתר בירה שפירא" },
    ],
    href: "/projects/bira-shapira",
  },
];

const STAGES = [
  ["01 / OBSERVATION", "שואלת הרבה שאלות", "מראיינת, חוקרת, חופרת ולומדת את העסק שלכם ואת הסביבה שבה הוא פועל."],
  ["02 / INSIGHT", "מחברת את הנקודות", "עושה סדר בכל המידע שאספתי, מזהה פערים, דפוסים והזדמנויות ומגיעה לתובנות שלא תמיד רואים במבט ראשון."],
  ["03 / STRATEGIC DECISION", "מקבלת החלטות", "מגדירה כיוון ברור למותג על בסיס מחקר, דאטה ותובנות שעלו מהשטח."],
  ["04 / CREATIVE EXPRESSION", "הופכת את הרעיון למציאות", "מתרגמת את ההחלטות האסטרטגיות לרעיונות, לשפה ולתוצרים שאפשר לעבוד איתם."],
] as const;

const QUOTES = [
  {
    text: "״אילונה מאד מדויקת, מקצועית ופרקטית. היא יודעת להבין תכלס מה חשוב בעסק ולבנות אסטרטגיה יישימה שאפשר לרוץ איתה״",
    name: "יוחאי בן שושן",
    role: "CEO, תוצרת",
  },
  {
    text: "״הצלחתי לקבל מילים לדברים שהיו לי בראש אבל לא ידעתי לבטא אותם. לא הייתי מצליח לחדד ולזקק את הכיוון האסטרטגי לבד״",
    name: "רן קוריס",
    role: "Founder & CEO, SEA VALIANT",
  },
  {
    text: "״סופר מקצועית ומבינה בצורה רחבה את העסק״",
    name: "יהב שפינרד",
    role: "Founder & CEO, Captain Invest",
  },
];

/* ── page ────────────────────────────────────────────────────── */

export default function V6() {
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
      TERMS.forEach((term, i) => {
        const word = el.querySelector<HTMLElement>(`[data-term="${term.key}"]`);
        const note = el.querySelector<HTMLElement>(`[data-note="${term.key}"] [data-a="noteText"]`);
        const lead = el.querySelector<HTMLElement>(`[data-note="${term.key}"] [data-a="noteLead"]`);
        if (!word || !note) return;
        const a = word.getBoundingClientRect();
        const b = note.getBoundingClientRect();
        const d = settle + t(180) + stagger * i;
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
      {/* ═══ 1 · the cover ═══ */}
      <section className={s.hero} aria-labelledby="v6-title">
        <Rails quarters />
        <SiteHeader hrefs={{ Services: "#services", Projects: "#work" }} />
        <div className={`${btv.wrap} ${s.cover}`}>
          <h1 id="v6-title" className={s.title} lang="en" dir="ltr">
            <span data-a="titleLine" className={`${s.tLine} ${s.line1}`}>
              The Other Side
            </span>
            <span data-a="titleLine" className={`${s.tLine} ${s.line2}`}>
              <span className={s.of}>of</span> <span className={s.upright}>Branding</span>
              <span className={s.srOnly}>.</span>
              <span className={s.stop} data-a="stop" aria-hidden="true" />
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

      {/* ═══ 2 · the proposition ═══ */}
      <section className={s.prop} aria-labelledby="v6-prop">
        <div className={`${btv.wrap} ${s.propBody}`}>
          <h2 id="v6-prop" className={s.propHead}>
            <span className={s.premise} data-a="propLine">
              אתם טובים במה שאתם עושים.
            </span>{" "}
            <span className={s.question} data-a="propLine">
              אבל האם הלקוחות שלכם
              <br className={s.brWide} /> מבינים את זה?
            </span>
          </h2>
          <p className={s.support} data-a="propLine">
            אסטרטגיית מותג שתמקד אתכם, שפה שתבדל אתכם ומסרים שיהפכו את המורכב לפשוט{"\u00a0"}– כל מה שצריך כדי שלא יפספסו
            אתכם.
          </p>
          <div className={s.ctas} data-a="propLine">
            <TalkCta href="#contact" label="Let’s talk" />
            <a href="#work" className={s.work} lang="en" dir="ltr">
              <span className={s.workLabel}>My projects</span>
              <DownArrow />
            </a>
          </div>
        </div>
      </section>

      <div data-a="below">
        <Pains />
        <GoodNews />
        <Services />
        <Work />
        <Thinking />
        <TheySay />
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
      </div>
    </div>
  );
}

/* ── shared bits ─────────────────────────────────────────────── */

function Rails({ quarters = false }: { quarters?: boolean }) {
  return (
    <div className={s.rails} aria-hidden="true" dir="ltr">
      <div className={`${s.railsInner} ${quarters ? s.railsQuarters : ""}`}>
        {(quarters ? [0, 1, 2, 3] : [0]).map((i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  );
}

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

/* ═══ 3 · נשמע מוכר? — the reader's own scenes, set quietly ═══ */
function Pains() {
  return (
    <section className={`${s.sec} ${s.ruled}`} aria-labelledby="v6-familiar">
      <div className={btv.wrap}>
        <div className={s.painsGrid}>
          <h2 id="v6-familiar" className={s.heHead}>
            נשמע מוכר?
          </h2>
          <div className={s.painsList}>
            {PAINS.map(([a, em, z], i) => (
              <p key={i} className={s.pain}>
                {a}
                <strong>{em}</strong>
                {z}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* English section heading over a single rule — the Naming page's "Brands I named" */
function EnHead({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className={s.enHeadRow}>
      <h2 id={id} className={s.enHead} lang="en" dir="ltr">
        {children}
      </h2>
    </div>
  );
}

/* ═══ 4 · THE GOOD NEWS IS — the turn, in type alone ═══ */
function GoodNews() {
  return (
    <section className={s.sec} aria-labelledby="v6-good">
      <div className={btv.wrap}>
        <EnHead id="v6-good">THE GOOD NEWS IS</EnHead>
        <div className={s.goodGrid}>
          <p className={s.goodHead}>
            הפתרון נמצא בצד השני של המיתוג.
            <br className={s.brWide} /> והגעתם אליו ממש עכשיו.
          </p>
          <div className={s.goodBody}>
            <p>
              קשה להסביר מה מבדל אתכם כשאתם לא בטוחים בזה בעצמכם, לייצר שפה עקבית כשלמותג אין אישיות מוגדרת, או לקבל
              החלטות עיצוביות כשאין כיוון אסטרטגי ברור.
            </p>
            <p>לפני שמחליטים איך המותג ייראה ואיך הוא יישמע, צריך להחליט מה הוא בכלל רוצה להגיד.</p>
            <p className={s.goodClose}>
              וזה בדיוק ה־
              <span lang="en" dir="ltr" className={s.goodBrand}>
                The Other Side of Branding.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══ 5 · WHAT DO YOU NEED RIGHT NOW? ═══ */
function Services() {
  return (
    <section className={s.sec} id="services" aria-labelledby="v6-services">
      <div className={btv.wrap}>
        <EnHead id="v6-services">WHAT DO YOU NEED RIGHT NOW?</EnHead>
        <div className={s.serviceGrid}>
          {SERVICES.map((sv) => (
            <article key={sv.key} className={s.service} aria-labelledby={`sv-${sv.key}`}>
              <Metaphor kind={sv.key} />
              <p className={s.serviceName} lang="en" dir="ltr">
                {sv.name}
              </p>
              <h3 id={`sv-${sv.key}`} className={s.serviceTitle}>
                {sv.title}
              </h3>
              <p className={s.serviceBody}>{sv.body}</p>
              <p className={s.serviceLinks} lang="en" dir="ltr">
                {sv.links.map((l) => (
                  <span key={l} className={s.serviceLink} aria-disabled="true">
                    {l}
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══ 6 · SELECTED WORK — Naming's case format, shortened ═══ */
function Work() {
  return (
    <section className={s.sec} id="work" aria-labelledby="v6-work">
      <div className={btv.wrap}>
        <div className={s.enHeadRow}>
          <p className={s.kicker} lang="en" dir="ltr">
            SELECTED WORK
          </p>
          <h2 id="v6-work" className={s.enHead} lang="en" dir="ltr">
            GOOD QUESTIONS MAKE BETTER BRANDS.
          </h2>
        </div>
        {PROJECTS.map((p) => (
          <article key={p.key} className={s.case} aria-labelledby={`case-${p.key}`}>
            <div className={s.caseHead}>
              <p className={s.caseMeta} lang="en" dir="ltr">
                {p.meta}
              </p>
              <h3 id={`case-${p.key}`} className={s.caseName} lang={p.key === "shapira" ? "he" : "en"} dir={p.key === "shapira" ? "rtl" : "ltr"}>
                {p.href ? <a href={p.href}>{p.name}</a> : p.name}
              </h3>
              <p className={s.caseQ}>{p.q}</p>
              {p.href && (
                <a href={p.href} className={s.work} lang="en" dir="ltr">
                  <span className={s.workLabel}>View project</span>
                </a>
              )}
            </div>
            {p.imgs.length ? (
              <div className={s.row}>
                {p.imgs.map((im) => (
                  <div key={im.src} className={s.cell} style={{ flexGrow: im.w / im.h, aspectRatio: `${im.w} / ${im.h}` }}>
                    <img src={im.src} alt={im.alt} width={im.w} height={im.h} loading="lazy" />
                  </div>
                ))}
              </div>
            ) : (
              <div className={s.placeholder} role="img" aria-label="Sea Valiant — project imagery pending">
                <span lang="en" dir="ltr">TEMPORARY PLACEHOLDER — Sea Valiant imagery pending</span>
              </div>
            )}
          </article>
        ))}
        <p className={s.allRow}>
          <span className={s.work} lang="en" dir="ltr" aria-disabled="true">
            <span className={s.workLabel}>View all projects</span>
          </span>
        </p>
      </div>
    </section>
  );
}

/* ═══ 7 · HOW I THINK — one still line, the method made visible ═══ */
function Thinking() {
  return (
    <section className={`${s.sec} ${s.ruled}`} aria-labelledby="v6-think">
      <div className={btv.wrap}>
        <div className={s.thinkHead}>
          <p className={s.kicker} lang="en" dir="ltr">
            HOW I THINK
          </p>
          <h2 id="v6-think" className={s.heHead}>
            לכל החלטה קריאטיבית טובה יש סיבה אסטרטגית. ככה אני מגיעה לשם:
          </h2>
        </div>
        <ThinkingLine className={s.line} progress={FULL} />
        <ol className={s.stages}>
          {STAGES.map((st, i) => (
            <li key={i} className={s.stage}>
              <ThinkingLine className={s.stageLine} quarter={i as 0 | 1 | 2 | 3} progress={FULL} />
              <p className={s.stageNum} lang="en" dir="ltr">
                {st[0]}
              </p>
              <h3 className={s.stageTitle}>{st[1]}</h3>
              <p className={s.stageBody}>{st[2]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ═══ 8 · THEY SAY — the one lavender moment ═══ */
function TheySay() {
  return (
    <section className={s.say} aria-labelledby="v6-say">
      <div className={btv.wrap}>
        <EnHead id="v6-say">THEY SAY</EnHead>
        <div className={s.quotes}>
          {QUOTES.map((q) => (
            <figure key={q.name} className={s.quote}>
              <blockquote>
                <p className={s.qText}>{q.text}</p>
              </blockquote>
              <figcaption className={s.qBy}>
                <span className={s.qName}>{q.name}</span>
                <span className={s.qRole}>{q.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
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
    <section className={s.sec} id="contact" aria-labelledby="v6-contact">
      <div className={btv.wrap}>
        <EnHead id="v6-contact-en">LET&rsquo;S TALK</EnHead>
        <div className={s.contactGrid}>
          <div>
            <h3 id="v6-contact" className={s.heHead}>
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
