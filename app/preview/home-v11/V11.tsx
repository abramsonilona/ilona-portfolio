"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import ProjectFooter from "@/components/layout/ProjectFooter";
import { SiteHeader } from "../home/BehindTheVisible";
import btv from "../home/btv.module.css";
import s8 from "../home-v8/v8.module.css";
import { BrandCompass } from "./Compass";
import { SayA, SayB } from "./Testimonials";
import s from "./v11.module.css";

const WHATSAPP = "https://wa.me/972532777569";
const SEEN = "ia-intro-seen";
const GESTURE = "cubic-bezier(0.65, 0, 0.35, 1)";
const SETTLE = "cubic-bezier(0.16, 1, 0.3, 1)";

const PAINS: [string, string][] = [
  ["אתם מנסים להסביר מה אתם עושים,", "אבל כל פעם זה נשמע קצת אחרת?"],
  ["מישהו שואל אתכם במה אתם שונים,", "ואתם לא מצליחים להעביר את המסר?"],
  ["האתר, הסושיאל והמצגות שלכם נשמעים טוב,", "אבל לא נשמעים כמוכם?"],
  ["המעצב כבר בסבב סקיצות שלישי,", "ואתם עדיין לא מצליחים להסביר מה חסר לכם?"],
];

type Project = {
  key: string;
  client: string;
  clientHe?: boolean;
  meta: string;
  q: string;
  proposed?: boolean; // a new question, waiting for approval
  img: { src: string; w: number; h: number; alt: string };
  credits: [string, string][];
  creditPending?: boolean;
  href?: string; // only for case studies that exist
};

const P: Record<string, Project> = {
  myjool: {
    key: "myjool",
    client: "MYJOOL",
    meta: "FMCG / NAMING",
    q: "איך נותנים לתמר ישראלי שם שיעבוד גם על מדף באירופה?",
    img: { src: "/preview-v11/myjool-display.jpg", w: 1200, h: 1600, alt: "מדף MYJOOL בתערוכה: אריזות ומארזי תמרים" },
    credits: [
      ["מיתוג וקריאייטיב", "סטודיו ברוך נאה"],
      ["איור", "אלונה מילגרם"],
    ],
    href: "/projects/myjool",
  },
  shapira: {
    key: "shapira",
    client: "בירה שפירא",
    clientHe: true,
    meta: "FOOD & BEVERAGE / TONE OF VOICE & WEBSITE COPY",
    q: "איך כותבים אתר שעושה חשק לבירה?",
    img: { src: "/preview-v11/shapira-beach.jpg", w: 1448, h: 1086, alt: "שלושה בקבוקי בירה שפירא בחול על חוף הים" },
    credits: [["מיתוג ועיצוב", "סטודיו יותם בצלאל"]],
    href: "/projects/bira-shapira",
  },
  sea: {
    key: "sea",
    client: "SEA VALIANT",
    meta: "B2B TECHNOLOGY / BRAND STRATEGY",
    q: "איך הופכים מוצר טכנולוגי מורכב להבטחה אנושית פשוטה?",
    img: { src: "/preview-v11/seavaliant-billboard.jpg", w: 2000, h: 1333, alt: "שלט חוצות של Sea Valiant על חזית בניין: Know where your B/L stands" },
    credits: [],
    creditPending: true,
  },
  tozeret: {
    key: "tozeret",
    client: "תוצרת",
    clientHe: true,
    meta: "FMCG / BRAND STRATEGY",
    q: "איך הופכים מוצר בסיסי מהמזווה למותג שסומכים עליו?",
    proposed: true,
    img: { src: "/preview-v11/tozeret-lentils.jpg", w: 1122, h: 1402, alt: "שקית עדשים אדומות של תוצרת" },
    credits: [],
    creditPending: true,
  },
  captain: {
    key: "captain",
    client: "CAPTAIN INVEST",
    meta: "REAL ESTATE / BRAND STRATEGY & VERBAL IDENTITY",
    q: "איך הופכים השקעת נדל״ן ראשונה מצעד מפחיד להחלטה בטוחה?",
    proposed: true,
    img: { src: "/preview-v11/captain-storefront.jpg", w: 1448, h: 1086, alt: "שלט וחזית המשרד של Captain Invest" },
    credits: [],
    creditPending: true,
  },
};

export default function V11() {
  const root = useRef<HTMLDivElement>(null);
  const anims = useRef<Animation[]>([]);
  const timer = useRef<number | undefined>(undefined);
  const [compass, setCompass] = useState<"a" | "b">("a");
  const [say, setSay] = useState<"a" | "b">("a");
  const [head, setHead] = useState<"dont" | "they">("dont");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    /* eslint-disable react-hooks/set-state-in-effect */
    if (q.get("compass") === "b") setCompass("b");
    if (q.get("say") === "b") setSay("b");
    if (q.get("head") === "they") setHead("they");
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  /* ── Behind the Visible, adapted: the cover lifts, the hidden work shows, the full stop finds the hero ── */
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
      // 01 — WHAT YOU SEE, held; 02 — the sheet leaves, the full stop stays where it was
      const reveal = t(950);
      const revealDur = t(1300);
      all("cover").forEach((n) => add(n, [{ transform: "translateX(0)" }, { transform: "translateX(-104%)" }], { delay: reveal, duration: revealDur, easing: GESTURE }));
      // 02 — WHAT YOU DON'T SEE, long enough to read, then it steps back
      const clear = reveal + revealDur + t(1150);
      add(el.querySelector('[data-a="under"]'), [{ opacity: 1 }, { opacity: 0 }], { delay: clear, duration: t(420), easing: "ease-in" });
      // 03 — the full stop travels to its place after "Branding", and the hero arrives around it
      const dot = el.querySelector<HTMLElement>('[data-a="travel"]');
      const from = el.querySelector<HTMLElement>("[data-cover-stop]");
      const stop = el.querySelector<HTMLElement>('[data-a="stop"]');
      const dotAt = clear + t(160);
      const dotDur = t(900);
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
        add(dot, [{ opacity: 1 }, { opacity: 0 }], { delay: dotAt + dotDur + t(700), duration: 1, easing: "linear" });
        add(stop, [{ opacity: 0 }, { opacity: 1 }], { delay: dotAt + dotDur + t(700), duration: 1, easing: "linear" });
      }
      const heroAt = dotAt + dotDur * 0.55;
      all("propLine").forEach((n, i) =>
        add(n, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }], { delay: heroAt + t(90) * i, duration: t(800), easing: SETTLE }),
      );
      all("titleLine").forEach((n, i) =>
        add(n, [{ opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0)" }], { delay: heroAt + t(220) + t(160) * i, duration: t(900), easing: SETTLE }),
      );
      all("heroChrome").forEach((n) => add(n, [{ opacity: 0 }, { opacity: 1 }], { delay: heroAt + t(500), duration: t(700), easing: SETTLE }));
      const after = heroAt + t(1100);
      all("below").forEach((n) => add(n, [{ opacity: 0 }, { opacity: 1 }], { delay: after, duration: t(600), easing: SETTLE }));
      timer.current = window.setTimeout(end, after + t(700));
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
    <div ref={root} className={`${btv.page} ${s8.page} ${s.page}`}>
      {/* ═══ 1 · HERO ═══ */}
      <section className={s.hero} aria-labelledby="v11-hero">
        <SiteHeader hrefs={{ Services: "#services", Projects: "#work" }} />
        <div className={`${s.grid} ${s.heroGrid}`}>
          <h1 id="v11-hero" className={s.heroHead} data-a="propLine">
            <span>אתם טובים במה שאתם עושים.</span>
            <span className={s.heroL2}>עכשיו צריך גם שהעולם יבין את זה.</span>
          </h1>
          <div className={s.heroSide}>
            <p className={s.heroSup} data-a="propLine">
              לפני שמתחילים במיתוג ויזואלי, צריך לבנות יסודות חזקים. להבין מי הקהל שלכם, מה מיוחד דווקא בכם, לפשט מסרים
              וליצור שפה עקבית שנשמעת כמוכם.
            </p>
            <p className={s.callIt} data-a="propLine">
              אני קוראת לזה
              <svg viewBox="0 0 60 14" aria-hidden="true" focusable="false">
                <path d="M58 7 H4 M10 1.5 L3 7 L10 12.5" />
              </svg>
            </p>
            <div className={s.heroCtas} data-a="propLine">
              <TalkCta href="#contact" label="Let’s talk" />
              <a href="#work" className={s8.work} lang="en" dir="ltr">
                <span className={s8.workLabel}>My projects</span>
              </a>
            </div>
          </div>
          <p className={s.heroBrand} lang="en" dir="ltr">
            <span className={s.voice} data-a="titleLine">
              The Other Side
            </span>
            <span className={s.brandL2} data-a="titleLine">
              <span className={s.voice}>of</span> <span className={s.serifB}>Branding</span>
              <span className={s.srOnly}>.</span>
              <span className={s.stop} data-a="stop" aria-hidden="true" />
            </span>
          </p>
        </div>
      </section>

      <div data-a="below">
        {/* ═══ 2 · PAIN POINTS ═══ */}
        <section className={s.pains} aria-labelledby="v11-pain">
          <div className={s.grid}>
            <h2 id="v11-pain" className={s.painLead}>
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
                  <span className={s.pqA}>{a}</span>
                  <strong className={s.pqB}>{b}</strong>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ═══ 3 · REALIZATION ═══ */}
        <section className={s.realSec} aria-label="תובנה">
          <div className={s.grid}>
            <div className={s.realField}>
              <p className={s.realText}>
                כל הדברים האלה קורים כשמתחילים למתג לפני שמחליטים <em className={s.realKey}>מה המותג רוצה להגיד.</em>
              </p>
              <img src="/preview-v11/scribble-lime.svg" alt="" width={392} height={460} className={s.realDoodle} aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ═══ 4 · INTRODUCTION ═══ */}
        <Intro />

        {/* ═══ 5 · SELECTED WORK — a collection of stories ═══ */}
        <section className={s.work} id="work" aria-labelledby="v11-work">
          <div className={s.grid}>
            <h2 id="v11-work" className={s.workHead} lang="en" dir="ltr">
              <span className={s.wh1}>
                GOOD <span className={s.voice}>QUESTIONS</span>
              </span>
              <span className={s.wh2}>
                MAKE BETTER BRANDS<span className={s.stop} aria-hidden="true" />
                <span className={s.srOnly}>.</span>
              </span>
            </h2>

            <div className={`${s.spread} ${s.spread1}`}>
              <Story p={P.myjool} cls={s.stMy} />
              <Story p={P.shapira} cls={s.stSh} />
            </div>
            <Story p={P.sea} cls={s.stSea} wide />
            <div className={`${s.spread} ${s.spread2}`}>
              <Story p={P.captain} cls={s.stCap} />
              <Story p={P.tozeret} cls={s.stToz} />
            </div>

            <p className={s.allProjects} lang="en" dir="ltr">
              <span className={s.pendingLink} aria-disabled="true">
                View all projects
              </span>
              <span className={s.pendingTag}>Projects index pending</span>
            </p>
          </div>
        </section>

        {/* ═══ 6 · SERVICES — THE BRAND COMPASS ═══ */}
        <section className={s.svcSec} id="services" aria-labelledby="v11-svc">
          <div className={s.grid}>
            <h2 id="v11-svc" className={s.svcHead} lang="en" dir="ltr">
              WHAT DO YOU NEED <span className={s.voice}>RIGHT NOW?</span>
            </h2>
            <div className={s.svcBody}>
              <BrandCompass variant={compass} />
            </div>
            <p className={s.svcNote} lang="en" dir="ltr">
              <span className={s.pendingTag}>Preview</span> Service pages aren&rsquo;t live yet. Each service link opens the contact form with that
              service filled in.
            </p>
          </div>
        </section>

        {/* ═══ 7 · TESTIMONIALS ═══ */}
        {say === "a" ? <SayA head={head} /> : <SayB head={head} />}

        {/* ═══ 8 · CONTACT ═══ */}
        <Contact />
        <ProjectFooter contactLinks />
      </div>

      {/* ═══ intro layers (V8's Behind the Visible, shortened) ═══ */}
      <div className={`${btv.under} ${s8.layer} ${s8.underLayer} ${s.underLayer}`} data-a="under" aria-hidden="true">
        <div className={s8.stack}>
          <p className={s8.layerLabel}>WHAT YOU DON&rsquo;T SEE</p>
          <p className={s8.terms} lang="en" dir="ltr">
            <span className={s8.term}>Research.</span>
            <span className={s8.term}>Strategy.</span>
            <span className={s8.term}>Language.</span>
          </p>
        </div>
      </div>
      <div className={`${btv.cover} ${s8.layer} ${s8.coverLayer}`} data-a="cover" aria-hidden="true" onClick={skip}>
        <div className={s8.stack}>
          <p className={`${s8.layerLabel} ${s8.onGreen}`}>WHAT YOU SEE</p>
          <p className={s8.brand} lang="en" dir="ltr">
            <span className={btv.the}>The</span> <span className={btv.brandWord}>Brand</span>
            <span className={s8.coverStop} data-cover-stop aria-hidden="true" />
          </p>
        </div>
      </div>
      <span className={s8.travel} data-a="travel" aria-hidden="true" />

      <div className={btv.review} lang="en" dir="ltr" aria-label="Preview controls">
        <button type="button" onClick={() => play(1)}>
          Replay intro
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

/* ── the introduction, with the zoom-out aside ── */
function Intro() {
  const aside = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = aside.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    // the line is always readable; only the scribble is staged, and only once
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
    <section className={s.introSec} aria-labelledby="v11-intro">
      <div className={s.grid}>
        <div className={s.introField}>
          <h2 id="v11-intro" className={s.introLead}>
            אני אילונה, אסטרטגית מותג עם חושים של קופי ונשמה של עיתונאית.
          </h2>
          <p className={s.introBody}>
            זה אומר שאני אוהבת להבין דברים לעומק, לחקור ולשאול עד שאני מוצאת סיפור טוב. והרבה פעמים, דווקא בשיחות עם בעלי
            עסקים, אני מגלה שהסיפור הכי מעניין מסתתר בין השורות – במה שהם לא אומרים או במה שהם לוקחים כמובן מאליו.
          </p>
          <p className={s.introAside} ref={aside}>
            איך אומרים? אין כמו זום אאוט טוב כדי למצוא את ה
            <span className={s.focusWord}>
              פוקוס
              <img src="/preview-v11/scribble-purple.svg" alt="" width={392} height={460} className={s.focusScribble} aria-hidden="true" />
            </span>
            .
          </p>
          <div className={s.introFoot}>
            <p className={s.since} lang="en" dir="ltr">
              IN THE BUSINESS OF WORDS SINCE 2008<span className={s.stop} aria-hidden="true" />
              <span className={s.srOnly}>.</span>
            </p>
            <span className={s.pendingCta}>
              <PendingDot label="A little more about me" />
              <span className={s.pendingTag} lang="en" dir="ltr">
                About page pending update
              </span>
            </span>
          </div>
        </div>
        <img src="/preview-v11/portrait-wide.jpg" alt="אילונה אברמסון" width={1448} height={1158} loading="lazy" className={s.portrait} />
      </div>
    </section>
  );
}

/* ── one project: client and category quietly, the question loudly, one image as evidence ── */
function Story({ p, cls, wide }: { p: Project; cls: string; wide?: boolean }) {
  const id = `story-${p.key}`;
  return (
    <article className={`${s.story} ${cls} ${wide ? s.storyWide : ""}`} aria-labelledby={id}>
      <figure className={s.storyImg}>
        <img src={p.img.src} alt={p.img.alt} width={p.img.w} height={p.img.h} loading="lazy" />
      </figure>
      <div className={s.storyText}>
        <p className={s.storyMeta}>
          <span lang={p.clientHe ? "he" : "en"} className={s.storyClient}>
            {p.client}
          </span>
          <span lang="en" dir="ltr">
            {p.meta}
          </span>
        </p>
        <h3 id={id} className={s.storyQ}>
          {p.q}
        </h3>
        {p.proposed && (
          <span className={s.pendingTag} lang="en" dir="ltr">
            Proposed question · for approval
          </span>
        )}
        <p className={s.storyCredits}>
          {p.credits.map(([l, n]) => (
            <span key={l}>
              <b>{l}</b> {n}
            </span>
          ))}
          {p.creditPending && (
            <span className={s.pendingTag} lang="en" dir="ltr">
              Design credit to confirm
            </span>
          )}
        </p>
        {p.href ? (
          <TalkCta href={p.href} label="Discover the story" describedBy={id} />
        ) : (
          <span className={s.pendingCta}>
            <PendingDot label="Discover the story" />
            <span className={s.pendingTag} lang="en" dir="ltr">
              Case study pending
            </span>
          </span>
        )}
      </div>
    </article>
  );
}

function PendingDot({ label }: { label: string }) {
  return (
    <span className={`${s8.talk} ${s.talkPending}`} lang="en" dir="ltr" aria-disabled="true">
      <span className={s8.talkBg} aria-hidden="true" />
      <span className={s8.talkLabel}>{label}</span>
      <span className={s8.talkIcon} aria-hidden="true">
        <svg viewBox="0 0 14 14" focusable="false">
          <path d="M3.5 10.5 L10.5 3.5 M4.5 3.5 H10.5 V9.5" />
        </svg>
      </span>
    </span>
  );
}

function TalkCta({
  href,
  label,
  he = false,
  asButton = false,
  describedBy,
}: {
  href?: string;
  label: string;
  he?: boolean;
  asButton?: boolean;
  describedBy?: string;
}) {
  const cls = `${s8.talk} ${he ? s8.talkHe : ""}`;
  const inner = (
    <>
      <span className={s8.talkBg} aria-hidden="true" />
      <span className={s8.talkLabel}>{label}</span>
      <span className={s8.talkIcon} aria-hidden="true">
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
    <a href={href} className={cls} lang={he ? "he" : "en"} dir={he ? "rtl" : "ltr"} aria-describedby={describedBy}>
      {inner}
    </a>
  );
}

function Contact() {
  const [notice, setNotice] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const about = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const on = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      const el = about.current;
      if (!el) return;
      if (!el.value.includes(name)) el.value = el.value ? `${el.value}\n${name} — ` : `${name} — `;
      window.setTimeout(() => el.focus({ preventScroll: true }), 400);
    };
    window.addEventListener("v11:service", on);
    return () => window.removeEventListener("v11:service", on);
  }, []);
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
    <section className={s.contact} id="contact" aria-labelledby="v11-contact">
      <div className={s.grid}>
        <div className={s.contactField}>
          <div className={s.contactHead}>
            <p className={s.kicker} lang="en" dir="ltr">
              LET&rsquo;S TALK<span className={s.stop} aria-hidden="true" />
            </p>
            <h2 id="v11-contact" className={s.contactTitle}>
              מה האתגר של המותג שלכם כרגע?
            </h2>
            <p className={s.contactSub}>גם אם אתם לא בטוחים מה בדיוק אתם צריכים, תכתבו בפריסטייל.</p>
            <img src="/preview-v11/scribble-lime.svg" alt="" width={392} height={460} className={s.contactScribble} aria-hidden="true" />
          </div>
          <form className={`${s8.form} ${s.form}`} onSubmit={onSubmit} noValidate>
            <Field id="name" label="שם מלא *" autoComplete="name" required error={errors.name} />
            <Field id="phone" label="טלפון *" type="tel" autoComplete="tel" inputMode="tel" required error={errors.phone} ltr />
            <Field id="email" label="מייל" type="email" autoComplete="email" ltr />
            <div className={`${s8.field} ${s8.fieldWide}`}>
              <label htmlFor="about" className={s8.label}>
                ספרו לי קצת על העסק שלכם
              </label>
              <textarea id="about" name="about" rows={3} className={s8.input} ref={about} />
            </div>
            <div className={s8.formActions}>
              <TalkCta label="בואו נדבר" he asButton />
              <a href={WHATSAPP} className={s8.whatsapp} target="_blank" rel="noopener noreferrer">
                מעדיפים וואטסאפ?
              </a>
            </div>
            <p className={s8.formNotice} role="status" aria-live="polite" lang="en" dir="ltr">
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
  required,
  error,
  ltr,
  ...rest
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  error?: string;
  ltr?: boolean;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  return (
    <div className={s8.field}>
      <label htmlFor={id} className={s8.label}>
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        className={s8.input}
        dir={ltr ? "ltr" : undefined}
        {...rest}
      />
      {error && (
        <span id={`${id}-err`} className={s8.err}>
          {error}
        </span>
      )}
    </div>
  );
}
