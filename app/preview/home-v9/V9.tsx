"use client";

import { useEffect, useRef, useState } from "react";

import ProjectFooter from "@/components/layout/ProjectFooter";
import { SiteHeader } from "../home/BehindTheVisible";
import btv from "../home/btv.module.css";
import { TheySay } from "../home-v8/Sections";
import s8 from "../home-v8/v8.module.css";
import s from "./v9.module.css";

const WHATSAPP = "https://wa.me/972532777569";

/* ── approved copy (from the brief and the sketch, verbatim) ── */
const PAINS: [string, string][] = [
  ["אתם מנסים להסביר מה אתם עושים,", "אבל כל פעם זה נשמע קצת אחרת?"],
  ["מישהו שואל אתכם במה אתם שונים,", "ואתם לא מצליחים להעביר את המסר?"],
  ["האתר, הסושיאל והמצגות שלכם נשמעים טוב,", "אבל לא נשמעים כמוכם?"],
  ["המעצב כבר בסבב סקיצות שלישי,", "ואתם עדיין לא מצליחים להסביר מה חסר לכם?"],
];

type Svc = { key: string; en: string; he: string; body: string; links: string[] };
const SERVICES: Svc[] = [
  { key: "understand", en: "UNDERSTAND", he: "למצוא את הכיוון הנכון", body: "להבין מה מיוחד בכם, איפה נמצאת ההזדמנות שלכם ולמה שיבחרו דווקא בכם.", links: ["Brand Strategy", "Strategic Insights"] },
  { key: "express", en: "EXPRESS", he: "להישמע כמו עצמכם", body: "למצוא את המילים, השפה והרעיונות שיבטאו את מה שהופך אתכם למי שאתם.", links: ["Messaging & Verbal Identity", "Naming & Creative"] },
  {
    key: "enable",
    en: "ENABLE",
    he: "לתת ל-AI להבין את המותג שלכם",
    body: "להפוך את אסטרטגיית המותג לתשתית עבודה חכמה, שתאפשר לכם ולצוות שלכם לעבוד עם כלי AI שמכירים את המותג, מבינים את האסטרטגיה שלו ויודעים לדבר בשפה שלו.",
    links: ["Brand & AI Enablement"],
  },
  { key: "guide", en: "GUIDE", he: "לדעת שיש עם מי להתייעץ", body: "לקבל ליווי אסטרטגי בהחלטות, במהלכים ובאתגרים שהמותג פוגש גם אחרי שהאסטרטגיה מוכנה.", links: ["Brand Advisory"] },
];

export default function V9() {
  const [pain, setPain] = useState<"a" | "b">("a");
  const [sayBg, setSayBg] = useState<"soft" | "brand" | "neutral">("neutral");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get("pain");
    const b = q.get("say");
    /* eslint-disable react-hooks/set-state-in-effect */
    if (p === "a" || p === "b") setPain(p);
    if (b === "soft" || b === "brand" || b === "neutral") setSayBg(b);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  return (
    <div className={`${btv.page} ${s8.page} ${s.page}`}>
      {/* ═══ 1 · HERO — the Hebrew proposition leads; the brand name is its conclusion ═══ */}
      <section className={s.heroSec} aria-labelledby="v9-hero">
        <SiteHeader hrefs={{ Services: "#services", Projects: "#work" }} />
        <div className={s.grid}>
          <div className={s.heroField}>
            <h1 id="v9-hero" className={s.heroHead}>
              <span className={s.heroL1}>אתם טובים במה שאתם עושים.</span>
              <span className={s.heroL2}>עכשיו צריך גם שהעולם יבין את זה.</span>
            </h1>
            <p className={s.heroSup}>
              לפני שמתחילים במיתוג ויזואלי, צריך לבנות יסודות חזקים.
              <br className={s.brD} /> להבין מי הקהל שלכם, מה מיוחד דווקא בכם, לפשט מסרים וליצור שפה עקבית שנשמעת כמוכם.
              <br /> <span className={s.callIt}>אני קוראת לזה</span>
            </p>
            <p className={s.heroBrand} lang="en" dir="ltr">
              <span className={s.voice}>The Other Side of</span> <span className={s.serifB}>Branding</span>
              <span className={s.stop} aria-hidden="true" />
            </p>
            <div className={s.heroCtas}>
              <TalkCta href="#contact" label="Let’s talk" />
              <a href="#work" className={s8.work} lang="en" dir="ltr">
                <span className={s8.workLabel}>My projects</span>
                <DownArrow />
              </a>
            </div>
            {/* the arrow from the sketch: the brand statement points down into the conversation */}
            <svg className={s.heroArrow} viewBox="0 0 24 120" aria-hidden="true" focusable="false">
              <path d="M12 2 C 11 40, 13 80, 12 112 M4 102 L12 114 L20 102" />
            </svg>
          </div>
        </div>
      </section>

      {/* ═══ 2 · מכירים את זה ש... — two treatments to compare ═══ */}
      {pain === "a" ? <PainsA /> : <PainsB />}

      {/* ═══ 3 · the realization, and the person behind it ═══ */}
      <section className={s.realSec} aria-label="תובנה">
        <div className={s.grid}>
          <div className={s.realField}>
            <p className={s.realText}>
              כל הדברים האלה קורים כשמתחילים למתג לפני שמחליטים <em className={s.realKey}>מה המותג רוצה להגיד.</em>
            </p>
            <img src="/preview-v9/doodle-lime.png" alt="" width={340} height={400} className={s.realDoodle} aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className={s.introSec} aria-labelledby="v9-intro">
        <div className={s.grid}>
          <div className={s.introField}>
            <h2 id="v9-intro" className={s.introLead}>
              אני אילונה אברמסון,
              <br /> אסטרטגית מותג, קופירייטרית ועיתונאית.
            </h2>
            <p className={s.introBody}>
              בעסקי התוכן והמיתוג כבר מ-2012.
              <br />
              אני טובה בלהפוך דברים שנראים מורכבים לפשוטים, פשוטים למעניינים, ומאמינה שכל עסק יכול להפוך למותג - רק צריך להבין
              מה חסר לו כדי להגיע לשם.
            </p>
          </div>
          {/* the same portrait as the Naming page's "נעים מאוד" */}
          <img src="/naming/about-photo.jpg" alt="אילונה אברמסון" width={848} height={1131} loading="lazy" className={s.portrait} />
        </div>
      </section>

      {/* ═══ 5 · SELECTED WORK — the question tells the story, the image is the evidence ═══ */}
      <section className={s.workSec} id="work" aria-labelledby="v9-work">
        <div className={s.grid}>
          <h2 id="v9-work" className={s.enHead} lang="en" dir="ltr">
            GOOD QUESTIONS MAKE BETTER BRANDS.
          </h2>

          <article className={`${s.proj} ${s.pMyjool}`} aria-labelledby="p-myjool">
            <figure className={s.pFig}>
              <img src="/preview-v8/myjool-booth.jpg" alt="ביתן MYJOOL בתערוכה בינלאומית" width={1800} height={1350} loading="lazy" />
            </figure>
            <ProjCap
              id="p-myjool"
              meta="FMCG / NAMING"
              name="MYJOOL"
              q="איך נותנים לתמר ישראלי שם שיעבוד גם על מדף באירופה?"
              credits={[
                ["מיתוג וקריאייטיב", "סטודיו ברוך נאה"],
                ["איור", "אלונה מילגרם"],
              ]}
              href="/projects/myjool"
            />
          </article>

          <article className={`${s.proj} ${s.pShapira}`} aria-labelledby="p-shapira">
            <figure className={s.pFig}>
              <img src="/preview-v9/shapira-site-top.jpg" alt="עמוד הבית באתר בירה שפירא: ״הבירה של הבירה״" width={1100} height={589} loading="lazy" />
            </figure>
            <ProjCap
              id="p-shapira"
              meta="FOOD & BEVERAGE / TONE OF VOICE & WEBSITE COPY"
              name="בירה שפירא"
              nameHe
              q="איך כותבים אתר שעושה חשק לבירה?"
              credits={[]}
              creditPending
              href="/projects/bira-shapira"
            />
          </article>

          <article className={`${s.proj} ${s.pSea}`} aria-labelledby="p-sea">
            <div className={s.seaPanel}>
              <p className={s.seaQ}>איך הופכים מוצר טכנולוגי מורכב להבטחה אנושית פשוטה?</p>
            </div>
            <ProjCap id="p-sea" meta="B2B TECHNOLOGY / BRAND STRATEGY" name="SEA VALIANT" credits={[]} pending />
          </article>

          <p className={s.allProjects} lang="en" dir="ltr">
            <span className={s.pendingLink} aria-disabled="true">
              View all projects
            </span>
          </p>
        </div>
      </section>

      {/* ═══ 6 · WHAT DO YOU NEED RIGHT NOW? — one composition in the brand's four colours ═══ */}
      <section className={s.svcSec} id="services" aria-labelledby="v9-svc">
        <div className={s.grid}>
          <h2 id="v9-svc" className={`${s.enHead} ${s.svcHead}`} lang="en" dir="ltr">
            WHAT DO YOU NEED RIGHT NOW?
          </h2>
          <div className={s.svcGrid}>
            {SERVICES.map((v) => (
              <article key={v.key} className={`${s.svc} ${s["s_" + v.key]}`} aria-labelledby={`sv-${v.key}`}>
                <p className={s.svcEn} lang="en" dir="ltr" aria-hidden="true">
                  {v.en}
                </p>
                <div className={s.svcText}>
                  <h3 id={`sv-${v.key}`} className={s.svcHe}>
                    <span className={s.srOnly} lang="en">
                      {v.en}:{" "}
                    </span>
                    {v.he}
                  </h3>
                  <p className={s.svcBody}>{v.body}</p>
                  <ul className={s.svcLinks} lang="en" dir="ltr">
                    {v.links.map((l) => (
                      <li key={l}>
                        <span className={s.svcLink} aria-disabled="true">
                          {l}
                          <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">
                            <path d="M10.5 10.5 L3.5 3.5 M9.5 3.5 H3.5 V9.5" />
                          </svg>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TheySay bg={sayBg} />
      <Contact />
      <ProjectFooter contactLinks />

      <div className={btv.review} lang="en" dir="ltr" aria-label="Preview controls">
        <button type="button" onClick={() => setPain((v) => (v === "a" ? "b" : "a"))}>
          Pain points: {pain === "a" ? "A — typographic" : "B — sequential"}
        </button>
        <button type="button" onClick={() => setSayBg((v) => (v === "neutral" ? "soft" : v === "soft" ? "brand" : "neutral"))}>
          They Say: {sayBg === "soft" ? "#F3EBFF" : sayBg === "brand" ? "#E8D4FF" : "neutral"}
        </button>
      </div>
    </div>
  );
}

/* ── 2A · the four questions as one typographic descent toward the realization ── */
function PainsA() {
  return (
    <section className={s.painSec} aria-labelledby="v9-pain">
      <div className={s.grid}>
        <h2 id="v9-pain" className={s.painLead}>
          מכירים את זה ש...
        </h2>
        <ul className={s.painList}>
          {PAINS.map(([a, b], i) => (
            <li key={i} className={`${s.painQ} ${s["q" + i]}`}>
              <span className={s.qA}>{a}</span> <strong className={s.qB}>{b}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 2B · one question at a time, at reading pace; nothing is pinned or hijacked ── */
function PainsB() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = list.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const items = Array.from(el.children) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) setActive(items.indexOf(e.target as HTMLElement));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);
  return (
    <section className={`${s.painSec} ${s.painB}`} aria-labelledby="v9-pain">
      <div className={s.grid}>
        <div className={s.painBLeadCol}>
          <h2 id="v9-pain" className={`${s.painLead} ${s.painBLead}`}>
            מכירים את זה ש...
          </h2>
        </div>
        <ol className={s.painBList} ref={list}>
          {PAINS.map(([a, b], i) => (
            <li key={i} className={s.painBQ} data-on={i === active ? "" : undefined}>
              {a} <strong>{b}</strong>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProjCap({
  id,
  meta,
  name,
  nameHe,
  q,
  credits,
  creditPending,
  href,
  pending,
}: {
  id: string;
  meta: string;
  name: string;
  nameHe?: boolean;
  q?: string;
  credits: [string, string][];
  creditPending?: boolean;
  href?: string;
  pending?: boolean;
}) {
  return (
    <div className={s.pCap}>
      <p className={s.pMeta} lang="en" dir="ltr">
        {meta}
      </p>
      <h3 id={id} className={s.pName} lang={nameHe ? "he" : "en"} dir={nameHe ? "rtl" : "ltr"}>
        {name}
      </h3>
      {q && <p className={s.pQ}>{q}</p>}
      {(credits.length > 0 || creditPending) && (
        <p className={s.pCredits}>
          {credits.map(([l, n]) => (
            <span key={l}>
              <b>{l}</b> {n}
            </span>
          ))}
          {creditPending && (
            <span>
              <b>עיצוב</b>{" "}
              <span className={s8.pending} lang="en" dir="ltr">
                Design credit to confirm
              </span>
            </span>
          )}
        </p>
      )}
      {href ? (
        <a href={href} className={s8.work} lang="en" dir="ltr" aria-describedby={id}>
          <span className={s8.workLabel}>View project</span>
        </a>
      ) : pending ? (
        <span className={s8.projPending} lang="en" dir="ltr">
          Case study coming soon
        </span>
      ) : null}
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

/* the Signature Dot — as in V7/V8 */
function TalkCta({ href, label, he = false, asButton = false }: { href?: string; label: string; he?: boolean; asButton?: boolean }) {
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
    <a href={href} className={cls} lang={he ? "he" : "en"} dir={he ? "rtl" : "ltr"}>
      {inner}
    </a>
  );
}

/* ═══ 8 · LET'S TALK — approved copy; the portrait now lives in the introduction ═══ */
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
    <section className={`${s8.sec} ${s.contactSec}`} id="contact" aria-labelledby="v9-contact">
      <div className={s.grid}>
        <div className={s.contactHead}>
          <p className={s.enKicker} lang="en" dir="ltr">
            LET&rsquo;S TALK
          </p>
          <h2 id="v9-contact" className={s.contactTitle}>
            מה האתגר של המותג שלכם כרגע?
          </h2>
          <p className={s.contactSub}>גם אם אתם לא בטוחים מה בדיוק אתם צריכים, תכתבו בפריסטייל.</p>
        </div>
        <form className={`${s8.form} ${s.form}`} onSubmit={onSubmit} noValidate>
          <Field id="name" label="שם מלא *" autoComplete="name" required error={errors.name} />
          <Field id="phone" label="טלפון *" type="tel" autoComplete="tel" inputMode="tel" required error={errors.phone} ltr />
          <Field id="email" label="מייל" type="email" autoComplete="email" ltr />
          <Field id="about" label="ספרו לי קצת על העסק שלכם" textarea />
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
    className: s8.input,
    dir: ltr ? "ltr" : undefined,
  };
  return (
    <div className={`${s8.field} ${textarea ? s8.fieldWide : ""}`}>
      <label htmlFor={id} className={s8.label}>
        {label}
      </label>
      {textarea ? <textarea {...common} rows={3} /> : <input {...common} type={type} {...rest} />}
      {error && (
        <span id={`${id}-err`} className={s8.err}>
          {error}
        </span>
      )}
    </div>
  );
}
