"use client";

import { useEffect, useRef, useState } from "react";

import s8 from "../home-v8/v8.module.css";
import { BrandCompass } from "../home-v11/Compass";
import { SayA, SayB } from "../home-v11/Testimonials";
import s from "../home-v11/v11.module.css";
import o from "./opening.module.css";
import f from "./full.module.css";

const WHATSAPP = "https://wa.me/972532777569";

export function Arrow({ down, he }: { down?: boolean; he?: boolean }) {
  return (
    <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">
      {down ? (
        <path d="M7 2 V12 M3 8 L7 12 L11 8" />
      ) : he ? (
        <path d="M10.5 10.5 L3.5 3.5 M9.5 3.5 H3.5 V9.5" />
      ) : (
        <path d="M3.5 10.5 L10.5 3.5 M4.5 3.5 H10.5 V9.5" />
      )}
    </svg>
  );
}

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


/* ═══ 5 · SELECTED WORK — one grid: shared row heights, shared caption line, one gutter ═══ */
export function Work() {
  return (
    <section className={`${s.work} ${f.work}`} id="work" aria-labelledby="v11-work">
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
        <div className={f.wGrid}>
          <Story p={P.myjool} cls={`${f.narrow} ${f.r1}`} />
          <Story p={P.shapira} cls={`${f.wide} ${f.r1}`} />
          <Story p={P.sea} cls={`${f.full} ${f.r2}`} />
          <Story p={P.captain} cls={`${f.wide} ${f.r3}`} />
          <Story p={P.tozeret} cls={`${f.narrow} ${f.r3}`} />
        </div>
        <p className={`${s.allProjects} ${f.allProjects}`} lang="en" dir="ltr">
          <span className={s.pendingLink} aria-disabled="true">
            View all projects
          </span>
          <span className={s.pendingTag}>Projects index pending</span>
        </p>
      </div>
    </section>
  );
}

/* the project CTA: the outlined button with the lime dot, as in the hero */
function Story({ p, cls }: { p: Project; cls: string }) {
  const id = `story-${p.key}`;
  return (
    <article className={`${f.story} ${cls} ${p.href ? f.live : f.pending}`} aria-labelledby={id}>
      <figure className={f.img}>
        <img src={p.img.src} alt={p.img.alt} width={p.img.w} height={p.img.h} loading="lazy" className={f[`fp_${p.key}`]} />
      </figure>
      <div className={f.cap}>
        <p className={s.storyMeta}>
          <span lang={p.clientHe ? "he" : "en"} className={s.storyClient}>
            {p.client}
          </span>
          <span lang="en" dir="ltr">
            {p.meta}
          </span>
        </p>
        <h3 id={id} className={`${s.storyQ} ${f.q}`}>
          {p.q}
        </h3>
        {p.proposed && (
          <span className={`${s.pendingTag} ${f.tag}`} lang="en" dir="ltr">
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
        <div className={f.storyBtn}>
          {p.href ? (
            <a href={p.href} className={`${o.btn} ${o.btnSecondary} ${f.cardLink}`} lang="en" dir="ltr" aria-describedby={id}>
              <span className={o.btnLabel}>Discover the story</span>
              <span className={o.btnRing} aria-hidden="true">
                <Arrow />
              </span>
            </a>
          ) : (
            <span className={o.pendingCta}>
              <span className={`${o.btn} ${o.btnSecondary} ${o.btnPending}`} lang="en" dir="ltr" aria-disabled="true">
                <span className={o.btnLabel}>Discover the story</span>
                <span className={o.btnRing} aria-hidden="true">
                  <Arrow />
                </span>
              </span>
              <span className={f.pendingNote} lang="en" dir="ltr">
                Preview · case study pending
              </span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

/* ═══ 6 · SERVICES — THE BRAND COMPASS ═══ */
export function Services({ compass }: { compass: "a" | "b" }) {
  return (
    <section className={s.svcSec} id="services" aria-labelledby="v11-svc">
      <div className={s.grid}>
        <h2 id="v11-svc" className={s.svcHead} lang="en" dir="ltr">
          WHAT DO YOU NEED <span className={s.voice}>RIGHT NOW?</span>
        </h2>
        <div className={s.svcBody}>
          <BrandCompass variant={compass} />
        </div>
        <p className={s.svcNote} lang="en" dir="ltr">
          <span className={s.pendingTag}>Preview</span> Service pages aren&rsquo;t live yet. Each service link opens the contact form with that service
          filled in.
        </p>
      </div>
    </section>
  );
}

/* ═══ 7 · TESTIMONIALS ═══ */
export function Say({ say, head }: { say: "a" | "b"; head: "dont" | "they" }) {
  return <div className={f.say}>{say === "a" ? <SayA head={head} /> : <SayB head={head} />}</div>;
}

/* ═══ 8 · CONTACT ═══ */
export function Contact() {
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
              <button type="submit" className={`${o.btn} ${o.btnPrimary} ${f.submit}`}>
                <span className={o.btnLabel}>בואו נדבר</span>
                <span className={o.btnDot} aria-hidden="true">
                  <Arrow he />
                </span>
              </button>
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

