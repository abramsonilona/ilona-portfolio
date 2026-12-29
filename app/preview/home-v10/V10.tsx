"use client";

import { useEffect, useRef, useState } from "react";

import ProjectFooter from "@/components/layout/ProjectFooter";
import { SiteHeader } from "../home/BehindTheVisible";
import btv from "../home/btv.module.css";
import s8 from "../home-v8/v8.module.css";
import { ServicesA, ServicesB, ServicesC } from "./Services";
import s from "./v10.module.css";

const WHATSAPP = "https://wa.me/972532777569";

const PAINS: [string, string][] = [
  ["אתם מנסים להסביר מה אתם עושים,", "אבל כל פעם זה נשמע קצת אחרת?"],
  ["מישהו שואל אתכם במה אתם שונים,", "ואתם לא מצליחים להעביר את המסר?"],
  ["האתר, הסושיאל והמצגות שלכם נשמעים טוב,", "אבל לא נשמעים כמוכם?"],
  ["המעצב כבר בסבב סקיצות שלישי,", "ואתם עדיין לא מצליחים להסביר מה חסר לכם?"],
];

/* approved testimonials, verbatim */
const QUOTES = [
  { text: "״אילונה מאד מדויקת, מקצועית ופרקטית. היא יודעת להבין תכלס מה חשוב בעסק ולבנות אסטרטגיה יישימה שאפשר לרוץ איתה״", name: "יוחאי בן שושן", role: "CEO, תוצרת", logo: { src: "/preview-v8/logo-tozeret-mono.png", w: 150, h: 200, alt: "תוצרת" } },
  { text: "״הצלחתי לקבל מילים לדברים שהיו לי בראש אבל לא ידעתי לבטא אותם. לא הייתי מצליח לחדד ולזקק את הכיוון האסטרטגי לבד״", name: "רן קוריס", role: "Founder & CEO, SEA VALIANT", logo: null },
  { text: "״סופר מקצועית ומבינה בצורה רחבה את העסק״", name: "יהב שפינרד", role: "Founder & CEO, Captain Invest", logo: { src: "/preview-v8/logo-captain-invest-mono.png", w: 399, h: 160, alt: "Captain Invest" } },
];

export default function V10() {
  const [svc, setSvc] = useState<"a" | "b" | "c">("a");
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("svc");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (v === "a" || v === "b" || v === "c") setSvc(v);
  }, []);

  return (
    <div className={`${btv.page} ${s8.page} ${s.page}`}>
      {/* ═══ 1 · HERO — the Hebrew proposition, then the name it has: one sentence, two scripts ═══ */}
      <section className={s.hero} aria-labelledby="v10-hero">
        <SiteHeader hrefs={{ Services: "#services", Projects: "#work" }} />
        <div className={`${s.grid} ${s.heroGrid}`}>
          <h1 id="v10-hero" className={s.heroHead}>
            <span>אתם טובים במה שאתם עושים.</span>
            <span className={s.heroL2}>עכשיו צריך גם שהעולם יבין את זה.</span>
          </h1>
          <div className={s.heroSide}>
            <p className={s.heroSup}>
              לפני שמתחילים במיתוג ויזואלי, צריך לבנות יסודות חזקים. להבין מי הקהל שלכם, מה מיוחד דווקא בכם, לפשט מסרים
              וליצור שפה עקבית שנשמעת כמוכם.
            </p>
            <p className={s.callIt}>
              אני קוראת לזה
              <svg viewBox="0 0 60 14" aria-hidden="true" focusable="false">
                <path d="M58 7 H4 M10 1.5 L3 7 L10 12.5" />
              </svg>
            </p>
            <div className={s.heroCtas}>
              <TalkCta href="#contact" label="Let’s talk" />
              <a href="#work" className={s8.work} lang="en" dir="ltr">
                <span className={s8.workLabel}>My projects</span>
                <DownArrow />
              </a>
            </div>
          </div>
          <p className={s.heroBrand} lang="en" dir="ltr">
            <span className={s.voice}>The Other Side</span>
            <span className={s.brandL2}>
              <span className={s.voice}>of</span> <span className={s.serifB}>Branding</span>
              <span className={s.stop} aria-hidden="true" />
            </span>
          </p>
        </div>
      </section>

      {/* ═══ 2 · מכירים את זה ש... — a back-and-forth, each question landing on its second half ═══ */}
      <section className={s.pains} aria-labelledby="v10-pain">
        <div className={s.grid}>
          <h2 id="v10-pain" className={s.painLead}>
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

      {/* ═══ 3+4 · the realization and the person — the page's strongest moment, kept and tuned ═══ */}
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
      <section className={s.introSec} aria-labelledby="v10-intro">
        <div className={s.grid}>
          <div className={s.introField}>
            <h2 id="v10-intro" className={s.introLead}>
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
          <img src="/naming/about-photo.jpg" alt="אילונה אברמסון" width={848} height={1131} loading="lazy" className={s.portrait} />
        </div>
      </section>

      {/* ═══ 5 · SELECTED WORK ═══ */}
      <section className={s.work} id="work" aria-labelledby="v10-work">
        <div className={s.grid}>
          <h2 id="v10-work" className={s.workHead} lang="en" dir="ltr">
            <span className={s.wh1}>
              GOOD <span className={s.voice}>QUESTIONS</span>
            </span>
            <span className={s.wh2}>
              MAKE BETTER BRANDS<span className={s.stop} aria-hidden="true" />
              <span className={s.srOnly}>.</span>
            </span>
          </h2>

          {/* MyJool — the product leads, the range and the shop in the world as evidence */}
          <article className={s.wMy} aria-labelledby="w-my">
            <figure className={s.myBox}>
              <img src="/preview-v10/myjool-box.jpg" alt="אריזת MYJOOL עם תמרים" width={1080} height={1080} loading="lazy" />
            </figure>
            <figure className={s.myRange}>
              <img src="/preview-v10/myjool-range.jpg" alt="סדרת חזיתות האריזה של MYJOOL" width={900} height={900} loading="lazy" />
            </figure>
            <figure className={s.myShop}>
              <img src="/preview-v10/myjool-shop.jpg" alt="ביתן MYJOOL בתערוכה" width={900} height={1200} loading="lazy" />
            </figure>
            <Cap
              cls={s.myCap}
              id="w-my"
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

          {/* Shapira — the website at a size you can read, its microcopy as the detail */}
          <article className={s.wSh} aria-labelledby="w-sh">
            <figure className={s.shHome}>
              <img src="/preview-v10/shapira-home.jpg" alt="עמוד הבית באתר בירה שפירא: ״הבירה של הבירה״" width={1222} height={1310} loading="lazy" />
            </figure>
            <figure className={s.shGate}>
              <img src="/preview-v10/shapira-agegate.jpg" alt="מסך אימות הגיל באתר בירה שפירא" width={900} height={1084} loading="lazy" />
            </figure>
            <Cap
              cls={s.shCap}
              id="w-sh"
              meta="FOOD & BEVERAGE / TONE OF VOICE & WEBSITE COPY"
              name="בירה שפירא"
              nameHe
              q="איך כותבים אתר שעושה חשק לבירה?"
              credits={[]}
              creditPending
              href="/projects/bira-shapira"
            />
          </article>

          {/* Sea Valiant — the strategic question and the client's own words; visuals wait for approval */}
          <article className={s.wSea} aria-labelledby="w-sea">
            <div className={s.seaField}>
              <p className={s.seaMeta} lang="en" dir="ltr">
                B2B TECHNOLOGY / BRAND STRATEGY
              </p>
              <h3 id="w-sea" className={s.seaName} lang="en" dir="ltr">
                SEA VALIANT
              </h3>
              <p className={s.seaQ}>איך הופכים מוצר טכנולוגי מורכב להבטחה אנושית פשוטה?</p>
              <figure className={s.seaQuote}>
                <blockquote>
                  <p>{QUOTES[1].text}</p>
                </blockquote>
                <figcaption>
                  <b>{QUOTES[1].name}</b>{" "}
                  <span lang="en" dir="ltr">
                    {QUOTES[1].role}
                  </span>
                </figcaption>
              </figure>
              <span className={s.seaSoon} lang="en" dir="ltr">
                Case study coming soon
              </span>
            </div>
          </article>

          <p className={s.allProjects} lang="en" dir="ltr">
            <span className={s.pendingLink} aria-disabled="true">
              View all projects
            </span>
          </p>
        </div>
      </section>

      {/* ═══ 6 · WHAT DO YOU NEED RIGHT NOW? ═══ */}
      <section className={s.svcSec} id="services" aria-labelledby="v10-svc">
        <div className={s.grid}>
          <h2 id="v10-svc" className={s.svcHead} lang="en" dir="ltr">
            WHAT DO YOU NEED <span className={s.voice}>RIGHT NOW?</span>
          </h2>
          <div className={s.svcBody}>{svc === "a" ? <ServicesA /> : svc === "b" ? <ServicesB /> : <ServicesC />}</div>
        </div>
      </section>

      {/* ═══ 7 · THEY SAY — three voices, set like quotations in a feature ═══ */}
      <section className={s.say} aria-labelledby="v10-say">
        <div className={s.grid}>
          <h2 id="v10-say" className={s.sayHead} lang="en" dir="ltr">
            THEY <span className={s.voice}>SAY</span>
          </h2>
          {QUOTES.map((q, i) => (
            <figure key={q.name} className={`${s.quote} ${s["qt" + i]}`}>
              <blockquote>
                <p>{q.text}</p>
              </blockquote>
              <figcaption>
                <span className={s.qWho}>
                  <b>{q.name}</b>
                  <span lang="en" dir="ltr">
                    {q.role}
                  </span>
                </span>
                {q.logo ? (
                  <img src={q.logo.src} alt={q.logo.alt} width={q.logo.w} height={q.logo.h} className={s.qLogo} loading="lazy" />
                ) : (
                  <span className={s8.qLogoMissing} lang="en" dir="ltr">
                    LOGO PENDING
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Contact />
      <ProjectFooter contactLinks />

      <div className={btv.review} lang="en" dir="ltr" aria-label="Preview controls">
        {(["a", "b", "c"] as const).map((k) => (
          <button key={k} type="button" aria-pressed={svc === k} onClick={() => setSvc(k)}>
            Services {k.toUpperCase()}
          </button>
        ))}
        <a href="/preview/home-v10/services" className={s.reviewLink}>Compare all three</a>
      </div>
    </div>
  );
}

function Cap({
  cls,
  id,
  meta,
  name,
  nameHe,
  q,
  credits,
  creditPending,
  href,
}: {
  cls: string;
  id: string;
  meta: string;
  name: string;
  nameHe?: boolean;
  q: string;
  credits: [string, string][];
  creditPending?: boolean;
  href: string;
}) {
  return (
    <div className={`${s.cap} ${cls}`}>
      <p className={s.capMeta} lang="en" dir="ltr">
        {meta}
      </p>
      <h3 id={id} className={s.capName} lang={nameHe ? "he" : "en"} dir={nameHe ? "rtl" : "ltr"}>
        {name}
      </h3>
      <p className={s.capQ}>{q}</p>
      <p className={s.capCredits}>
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
      <a href={href} className={s8.work} lang="en" dir="ltr" aria-describedby={id}>
        <span className={s8.workLabel}>View project</span>
      </a>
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
      setTimeout(() => el.focus({ preventScroll: true }), 400);
    };
    window.addEventListener("v10:service", on);
    return () => window.removeEventListener("v10:service", on);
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
    <section className={s.contact} id="contact" aria-labelledby="v10-contact">
      <div className={s.grid}>
        <div className={s.contactHead}>
          <p className={s.kicker} lang="en" dir="ltr">
            LET&rsquo;S TALK<span className={s.stop} aria-hidden="true" />
          </p>
          <h2 id="v10-contact" className={s.contactTitle}>
            מה האתגר של המותג שלכם כרגע?
          </h2>
          <p className={s.contactSub}>גם אם אתם לא בטוחים מה בדיוק אתם צריכים, תכתבו בפריסטייל.</p>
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
