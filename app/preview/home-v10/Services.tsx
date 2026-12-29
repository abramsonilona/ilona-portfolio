"use client";

import s from "./v10.module.css";

/* approved service copy — unchanged */
export type Svc = { key: string; en: string; he: string; body: string; links: string[] };
export const SERVICES: Svc[] = [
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

/* Until the service pages exist, each service name opens the contact form with that service written in —
   a real action, never a link to a page that isn't there. */
export function pickService(name: string) {
  window.dispatchEvent(new CustomEvent("v10:service", { detail: name }));
}

function Links({ v }: { v: Svc }) {
  return (
    <ul className={s.sLinks} lang="en" dir="ltr">
      {v.links.map((l) => (
        <li key={l}>
          <a href="#contact" className={s.sLink} onClick={() => pickService(l)} aria-label={`${l} — open the contact form`}>
            <span>{l}</span>
            <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">
              <path d="M3.5 10.5 L10.5 3.5 M4.5 3.5 H10.5 V9.5" />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Need({ v, id }: { v: Svc; id: string }) {
  return (
    <div className={s.sNeed}>
      <h3 id={id} className={s.sHe}>
        <span className={s.srOnly} lang="en">
          {v.en}:{" "}
        </span>
        {v.he}
      </h3>
      <p className={s.sBody}>{v.body}</p>
    </div>
  );
}

/* ── A · The Signature Quadrant: the four names meet at one point, the lime dot ── */
export function ServicesA({ idPrefix = "a" }: { idPrefix?: string }) {
  return (
    <div className={s.qWrap}>
      <div className={s.quad}>
        {SERVICES.map((v, i) => (
          <article key={v.key} className={`${s.qCell} ${s["c_" + v.key]} ${i < 2 ? s.qTop : s.qBottom}`} aria-labelledby={`${idPrefix}-${v.key}`}>
            <p className={s.qEn} lang="en" dir="ltr" aria-hidden="true">
              {v.en}
            </p>
            <div className={s.qText}>
              <Need v={v} id={`${idPrefix}-${v.key}`} />
              <Links v={v} />
            </div>
          </article>
        ))}
        <span className={s.qDot} aria-hidden="true" />
      </div>
    </div>
  );
}

/* ── B · The Territory Map: four columns side by side; the one you reach for opens up ── */
export function ServicesB({ idPrefix = "b" }: { idPrefix?: string }) {
  return (
    <div className={s.mapWrap}>
      <div className={s.map}>
        {SERVICES.map((v) => (
          <article key={v.key} className={`${s.mCol} ${s["c_" + v.key]}`} aria-labelledby={`${idPrefix}-${v.key}`}>
            <p className={s.mEn} lang="en" dir="ltr" aria-hidden="true">
              {v.en}
            </p>
            <Need v={v} id={`${idPrefix}-${v.key}`} />
            <Links v={v} />
          </article>
        ))}
      </div>
    </div>
  );
}

/* ── C · The Editorial Composition: foundation, expression and enablement, guidance around it ── */
export function ServicesC({ idPrefix = "c" }: { idPrefix?: string }) {
  const [u, e, n, g] = SERVICES;
  const cell = (v: Svc, cls: string) => (
    <article key={v.key} className={`${s.eCell} ${s["c_" + v.key]} ${cls}`} aria-labelledby={`${idPrefix}-${v.key}`}>
      <p className={s.eEn} lang="en" dir="ltr" aria-hidden="true">
        {v.en}
      </p>
      <div className={s.eText}>
        <Need v={v} id={`${idPrefix}-${v.key}`} />
        <Links v={v} />
      </div>
    </article>
  );
  return (
    <div className={s.edWrap}>
      <div className={s.ed}>
        {cell(u, s.eU)}
        {cell(e, s.eE)}
        {cell(n, s.eN)}
        {cell(g, s.eG)}
      </div>
    </div>
  );
}
