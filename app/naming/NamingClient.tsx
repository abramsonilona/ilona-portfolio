"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ProjectFooter from "@/components/layout/ProjectFooter";
import { useIsMobile } from "@/hooks/useIsMobile";

// ─── Design tokens (Naming v2) ─────────────────────────────────────
const C = {
  ink:    "#0a1a0d",
  forest: "#002607",
  body:   "#3d463f",
  muted:  "#5f675f", // ≥4.5:1 on cream
  cream:  "#fcf7f4",
  lilac:  "#e8d4ff",
  rule:   "#ddd6cd", // step rules
  caseRule: "#cfc7bd", // between cases
  media:  "#efe8e1",
  violet: "#a173ea",
  lime:   "#e0ff5c", // brand lime
  violetText: "#6b3fb8", // violet that passes 4.5:1 on cream, for small type
};

const HE = "var(--font-heading)";
const EN = "var(--font-body-en)";
// Editor's Note Light Italic: the cover title and the opening heading
const NAMING_SERIF = "'NamingEditorNote', Georgia, serif";
const EASE = [0.22, 1, 0.36, 1] as const;

// ─── Spacing ───────────────────────────────────────────────────────
const SIDE = "clamp(20px, 5.625vw, 108px)";
const CONTENT_W = 1180; // content column; gutters sit outside it
const galleryGap = (m: boolean) => (m ? 8 : 14);
const caseSpace = (m: boolean) => (m ? "48px" : "clamp(64px, 6vw, 112px)");
const sectionHeading = (m: boolean, en = false): React.CSSProperties => ({
  margin: 0,
  fontFamily: en ? EN : HE,
  fontWeight: en ? 300 : 400,
  fontSize: m ? (en ? 34 : 30) : "clamp(32px, 3vw, 52px)",
  lineHeight: 1.05,
  letterSpacing: en ? "-0.03em" : "-0.02em",
  color: C.ink,
  textAlign: "right",
});

function Wrap({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ maxWidth: `calc(${CONTENT_W}px + 2 * ${SIDE})`, margin: "0 auto", paddingInline: SIDE, boxSizing: "border-box", ...style }}>
      {children}
    </div>
  );
}

// ─── Media cells: equal-height rows, no cropping ───────────────────
// Each cell grows in proportion to its aspect ratio (w/h), so every
// cell in a row ends up the same height and keeps its native ratio.
type Media =
  | { kind: "img"; src: string; alt: string; w: number; h: number }
  | { kind: "video"; src: string; poster: string; label: string; w: number; h: number };

// ─── Lightbox ────────────────────────────────────────────────────────
const LightboxCtx = createContext<((items: Media[], i: number) => void) | null>(null);

function Lightbox({ items, startIndex, onClose }: { items: Media[]; startIndex: number; onClose: () => void }) {
  const [i, setI] = useState(startIndex);
  const item = items[i];

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setI(p => Math.min(items.length - 1, p + 1));
      if (e.key === "ArrowRight") setI(p => Math.max(0, p - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [items.length, onClose]);

  const navBtn = (dir: "prev" | "next"): React.CSSProperties => ({
    position: "absolute", top: "50%", transform: "translateY(-50%)",
    [dir === "prev" ? "right" : "left"]: -60,
    background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "50%",
    width: 44, height: 44, display: "grid", placeItems: "center",
    cursor: "pointer", color: "#fff", fontSize: 22, lineHeight: 1, zIndex: 2,
    backdropFilter: "blur(4px)",
  });

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9000, background: "rgba(5,5,5,0.93)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <button onClick={onClose} aria-label="סגור" style={{ position: "absolute", top: 20, right: 20, background: "none", border: "none", color: "#fff", fontSize: 26, cursor: "pointer", lineHeight: 1, padding: 10, zIndex: 3, opacity: 0.8 }}>✕</button>
      {items.length > 1 && (
        <span style={{ position: "absolute", top: 26, left: "50%", transform: "translateX(-50%)", color: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "var(--font-body-en)", letterSpacing: "0.06em", zIndex: 3 }}>
          {i + 1} / {items.length}
        </span>
      )}
      <div onClick={e => e.stopPropagation()} style={{ position: "relative", maxWidth: "92vw", maxHeight: "88vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {item.kind === "img" ? (
          <img key={item.src} src={item.src} alt={item.alt} style={{ maxWidth: "92vw", maxHeight: "88vh", objectFit: "contain", display: "block", borderRadius: 2 }} />
        ) : (
          <video key={item.src} src={item.src} poster={item.poster} controls autoPlay playsInline style={{ maxWidth: "92vw", maxHeight: "88vh", display: "block", borderRadius: 2 }} />
        )}
        {i > 0 && <button onClick={() => setI(p => p - 1)} aria-label="הקודמת" style={navBtn("prev")}>›</button>}
        {i < items.length - 1 && <button onClick={() => setI(p => p + 1)} aria-label="הבאה" style={navBtn("next")}>‹</button>}
      </div>
    </div>
  );
}

function Cell({ item, fixedWidth, onClick }: { item: Media; fixedWidth?: string; onClick?: () => void }) {
  const ratio = item.w / item.h;
  const sizing: React.CSSProperties = fixedWidth ? { width: fixedWidth, flex: "none" } : { flex: `${ratio} 1 0` };
  const clickStyle: React.CSSProperties = onClick ? { cursor: "zoom-in" } : {};
  if (item.kind === "img") {
    return (
      <div onClick={onClick} style={{ minWidth: 0, alignSelf: "flex-start", background: C.media, ...sizing, ...clickStyle }}>
        <img
          src={item.src}
          alt={item.alt}
          width={item.w}
          height={item.h}
          loading="lazy"
          decoding="async"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>
    );
  }
  return (
    <div onClick={onClick} style={{
      position: "relative",
      minWidth: 0,
      alignSelf: "flex-start",
      overflow: "hidden",
      background: C.media,
      aspectRatio: `${item.w} / ${item.h}`,
      ...sizing,
      ...clickStyle,
    }}>
      <PosterVideo src={item.src} poster={item.poster} label={item.label} />
    </div>
  );
}

function MediaRow({ items, isMobile, onItemClick }: { items: Media[]; isMobile: boolean; onItemClick?: (item: Media) => void }) {
  if (items.length === 1) return <Cell item={items[0]} fixedWidth="100%" onClick={onItemClick ? () => onItemClick(items[0]) : undefined} />;
  return <div style={{ display: "flex", gap: galleryGap(isMobile) }}>{items.map((it, i) => <Cell key={i} item={it} onClick={onItemClick ? () => onItemClick(it) : undefined} />)}</div>;
}

// Desktop and mobile get their own row plans, so rows stay a sensible
// height on both (RTL: the first item in a row sits on the right).
function Gallery({ isMobile, desktop, mobile, children }: {
  isMobile: boolean;
  desktop: Media[][];
  mobile: Media[][];
  children?: React.ReactNode;
}) {
  const openLightbox = useContext(LightboxCtx);
  const rows = isMobile ? mobile : desktop;
  const allItems = rows.flat();
  const onItemClick = openLightbox
    ? (item: Media) => { const idx = allItems.indexOf(item); openLightbox(allItems, idx >= 0 ? idx : 0); }
    : undefined;
  return (
    <div style={{
      marginTop: isMobile ? 40 : "clamp(48px, 4.4vw, 80px)",
      display: "flex",
      flexDirection: "column",
      gap: galleryGap(isMobile),
    }}>
      {children}
      {rows.map((row, i) => <MediaRow key={i} items={row} isMobile={isMobile} onItemClick={onItemClick} />)}
    </div>
  );
}

// ─── Video: poster + centred play button, plays with sound on click ─
function PosterVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    v.play().catch(() => {});
  };

  return (
    <>
      <video
        ref={ref}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        aria-label={label}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", display: "block" }}
      >
        <source src={src} type="video/mp4" />
      </video>
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={`נגן ${label}`}
          style={{
            position: "absolute", inset: 0, margin: "auto",
            width: 56, height: 56, borderRadius: "50%",
            border: "1.5px solid #fff", background: "rgba(10,26,13,0.28)", color: "#fff",
            display: "grid", placeItems: "center", cursor: "pointer", padding: 0,
            outline: "none",
          }}
          onFocus={e => (e.currentTarget.style.boxShadow = "0 0 0 3px rgba(255,255,255,0.7)")}
          onBlur={e => (e.currentTarget.style.boxShadow = "none")}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style={{ marginRight: -3 }}>
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </button>
      )}
    </>
  );
}

// ─── Before / after figure (label above, same row height) ───────────
function LabeledCell({ label, item, isMobile }: { label: string; item: Media; isMobile: boolean }) {
  return (
    <div role="group" aria-label={label} style={{
      margin: 0, minWidth: 0, display: "flex", flexDirection: "column", gap: 12,
      ...(isMobile ? { width: "100%" } : { flex: `${item.w / item.h} 1 0` }),
    }}>
      <p aria-hidden="true" style={{ fontFamily: HE, fontWeight: 700, fontSize: 15, lineHeight: 1, color: C.ink, textAlign: "right", margin: 0 }}>{label}</p>
      <Cell item={item} fixedWidth="100%" />
    </div>
  );
}

// ─── Text helpers ──────────────────────────────────────────────────
interface StorySection { title: string; paragraphs: string[] }

// Split a text into blocks, each new block starting at one of the phrases.
function splitAt(text: string, phrases: string[]): string[] {
  const cuts = phrases
    .map(ph => text.indexOf(ph))
    .filter(i => i > 0)
    .sort((a, b) => a - b);
  const out: string[] = [];
  let from = 0;
  for (const c of cuts) { out.push(text.slice(from, c).trim()); from = c; }
  out.push(text.slice(from).trim());
  return out.filter(Boolean);
}

// Set the given phrases in bold (case-insensitive match, original casing kept).
function withEmphasis(text: string, phrases: string[]): React.ReactNode {
  if (!phrases.length) return text;
  const esc = phrases.map(ph => ph.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${esc.join("|")})`, "i"));
  return parts.map((part, i) =>
    phrases.some(ph => ph.toLowerCase() === part.toLowerCase())
      ? <b key={i} style={{ fontWeight: 700, color: C.ink }}>{part}</b>
      : part
  );
}

// ─── Shared case layout ────────────────────────────────────────────
interface CaseProps {
  id: string;
  number: string;
  title: string;
  lang: string;
  descriptor: string;
  descriptorLang: "he" | "en";
  category: string;
  heading: string;
  sections: StorySection[]; // האתגר / הכיוון הקריאייטיבי / השם הנבחר
  credits?: { label: string; name: string; lang?: "he" | "en" }[];
  mobileBreaks: string[]; // mobile: start a new line at each of these phrases
  emphasis?: string[];    // phrases set in bold (taglines)
  lead: Media; // mobile only: one image right under the brand name
  isMobile: boolean;
  children: React.ReactNode; // gallery
}

function CaseSection({ id, number, title, lang, descriptor, descriptorLang, category, heading, sections, credits, mobileBreaks, emphasis = [], lead, isMobile, children }: CaseProps) {
  const [expanded, setExpanded] = useState(false);
  const sectionTitle: React.CSSProperties = {
    fontFamily: HE, fontWeight: 700, fontSize: 15, lineHeight: 1.4, color: C.violetText, margin: "0 0 10px",
  };
  const p: React.CSSProperties = {
    fontFamily: HE, fontWeight: 400, fontSize: isMobile ? 15 : 15.5, lineHeight: 1.75,
    color: C.body, margin: "0 0 1em",
  };
  return (
    <article aria-labelledby={id} style={{ paddingTop: isMobile ? 36 : "clamp(40px, 3.6vw, 64px)", paddingBottom: isMobile ? 8 : 16, textAlign: "right" }}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <p style={{ fontFamily: EN, fontWeight: 300, fontSize: 14, lineHeight: 1, letterSpacing: "0.04em", color: C.muted, margin: "0 0 8px" }}>
          <span dir="ltr">{number}</span>
        </p>
        <h3 id={id} lang={lang} style={{
          fontFamily: EN, fontWeight: 300,
          fontSize: isMobile ? 40 : "clamp(40px, 3.4vw, 60px)",
          lineHeight: 1.02, letterSpacing: "-0.02em", color: C.ink, margin: 0,
        }}>
          {title}
        </h3>
        {/* Brand descriptor: same size/spacing in all cases */}
        <p
          lang={descriptorLang}
          dir={descriptorLang === "en" ? "ltr" : "rtl"}
          style={{
            fontFamily: descriptorLang === "en" ? EN : HE,
            fontWeight: descriptorLang === "en" ? 300 : 400,
            fontSize: 16, lineHeight: 1.4, color: C.ink, margin: "8px 0 0", textAlign: "right",
          }}
        >
          {descriptor}
        </p>
        <p style={{ fontFamily: HE, fontWeight: 400, fontSize: 14, lineHeight: 1.4, color: C.muted, margin: "4px 0 0" }}>
          {category}
        </p>
      </motion.div>

      {isMobile && (
        <div style={{ marginTop: 24 }}>
          <Cell item={lead} fixedWidth="100%" />
        </div>
      )}

      <div style={{ marginTop: isMobile ? 28 : "clamp(28px, 2.4vw, 40px)" }}>
        <h4 style={{ fontFamily: HE, fontWeight: 700, fontSize: isMobile ? 17 : 18, lineHeight: 1.4, color: C.ink, margin: "0 0 16px" }}>
          {heading}
        </h4>
        {isMobile ? (
          // Mobile: first section visible, the rest behind "קראו עוד".
          // Inside a section the text is one block, breaking only at the chosen phrases.
          <>
            {sections.map((sec, si) => (si === 0 || expanded) && (
              <section key={sec.title} id={si === 1 ? `${id}-more` : undefined} style={{ marginTop: si === 0 ? 0 : 24 }}>
                <h5 style={sectionTitle}>{sec.title}</h5>
                {splitAt(sec.paragraphs.join(" "), mobileBreaks).map((t, i) => (
                  <p key={i} style={{ ...p, margin: i === 0 ? 0 : "0.75em 0 0" }}>{withEmphasis(t, emphasis)}</p>
                ))}
              </section>
            ))}
            {!expanded && sections.length > 1 && (
              <button
                type="button"
                onClick={() => setExpanded(true)}
                aria-expanded={false}
                aria-controls={`${id}-more`}
                style={{
                  marginTop: 16, padding: "10px 0", background: "none", border: 0, cursor: "pointer",
                  fontFamily: HE, fontWeight: 700, fontSize: 15, color: C.ink,
                  // Lime brand bar under the label
                  textDecoration: "underline", textDecorationColor: C.lime,
                  textDecorationThickness: 5, textUnderlineOffset: 4, textDecorationSkipInk: "none",
                }}
              >
                קראו עוד
              </button>
            )}
          </>
        ) : (
          // Desktop: one column per section, side by side
          <div style={{ display: "grid", gridTemplateColumns: sections.length === 3 ? "minmax(0, 1fr) minmax(0, 1fr) minmax(0, 0.8fr)" : `repeat(${sections.length}, minmax(0, 1fr))`, columnGap: "clamp(32px, 3.4vw, 56px)", alignItems: "start" }}>
            {sections.map(sec => (
              <section key={sec.title}>
                <h5 style={sectionTitle}>{sec.title}</h5>
                {sec.paragraphs.map((t, i) => <p key={i} style={p}>{withEmphasis(t, emphasis)}</p>)}
              </section>
            ))}
          </div>
        )}
        {credits && credits.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 40px", marginTop: isMobile ? 24 : 20 }}>
            {credits.map(c => (
              <p key={c.label} style={{ ...p, fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                <b style={{ display: "block", color: C.ink, fontWeight: 700 }}>{c.label}</b>
                <span lang={c.lang ?? "he"}>{c.name}</span>
              </p>
            ))}
          </div>
        )}
      </div>

      {children}
    </article>
  );
}

function CaseRule({ isMobile }: { isMobile: boolean }) {
  return <div aria-hidden="true" style={{ margin: `${caseSpace(isMobile)} 0 0`, height: 1, background: C.caseRule }} />;
}

// ═══════════════════════════════════════════════════════════════════
// CONTENT (unchanged copy)
// ═══════════════════════════════════════════════════════════════════
const PROCESS_STEPS = [
  {
    num: "01",
    title: "מגדירים את ה-DNA של המותג",
    body: "מתחילים בשאלון אפיון ולאחריו נפגשים לשיחת עומק, בה אני לומדת להכיר את המותג, את קהל היעד והרגשות שנרצה לעורר אצלו. יחד בוחרים שלושה ערכים מרכזיים שיכולים להוביל את השם החדש.",
  },
  {
    num: "02",
    title: "חוקרים את השוק והקטגוריה",
    body: "בוחנים שמות של מותגים בקטגוריה, מזהים מגמות, טרנדים וכיוונים מובילים בשוק המקומי והבינלאומי.",
  },
  {
    num: "03",
    title: "קריאייטיב טיים",
    body: "מתרגמים את ערכי המותג לרעיונות, אסוציאציות ושמות אפשריים.",
  },
  {
    num: "04",
    title: "פרזנטציית השמות",
    body: [
      "חמשת השמות הטובים ביותר עולים לגמר, כשמאחורי כל אחד עומד רציונל אסטרטגי המבוסס על אחד מערכי המותג. בשלב זה מתבצעת גם בדיקה ראשונית של זמינות השמות בקטגוריה.",
      "מכאן אתם לוקחים כמה ימים לחשוב וחוזרים אליי עם הבחירה שלכם.",
    ],
  },
  {
    num: "05",
    title: "בודקים היתכנות לדומיין",
    body: "בודקים אילו כתובות דומיין זמינות עבור השם הנבחר.",
  },
  {
    num: "06",
    title: "טאגליין",
    body: "מפתחים שלוש הצעות לשורת מיצוב שתבטא את ההבטחה השיווקית והמסר המרכזי של המותג.",
  },
  {
    num: "07",
    title: "יש לנו שם",
    body: "מסיימים את התהליך עם שם וטאגליין שמבטאים את הזהות, האישיות וההבטחה של המותג.",
  },
];

const MYJOOL_SECTIONS: StorySection[] = [
  {
    title: "האתגר",
    paragraphs: [
      "בשיחה הראשונה שלי עם ״הדקלאים״, קואופרטיב תמרים ישראלי שעושה חיל בעולם, חשבתי לעצמי: למה תמרים צריכים ניימינג?!",
      "אבל ככל שהשיחה התקדמה, הבנתי שהשאיפה שלהם גדולה הרבה יותר מבחירת שם. הם רצו להיכנס לשוק האירופי עם מותג חדש של תמרי מג'הול מובחרים, ולשנות את האופן שבו אנשים תופסים את הפרי הזה.",
      "עם כל הכבוד לתמר, הוא לא בדיוק הפרי הכי טרנדי בסופר. בישראל הוא עדיין מזוהה לא מעט עם המזווה של סבתא, ובאירופה הוא בכלל לא היה חלק טבעי מתפריט החטיפים היומיומי.",
      "האתגר היה להפוך מוצר מסורתי למשהו צעיר, עכשווי ונחשק, כזה שיכול לתפוס מקום על המדף לצד חטיפי הבריאות המוכרים.",
    ],
  },
  {
    title: "הכיוון הקריאייטיבי",
    paragraphs: [
      "הבנתי שכדי לגרום לקהל חדש להתאהב בתמרים, צריך קודם כול לשנות את הסיפור שלהם.",
      "במקום להציג את התמר כעוד פרי יבש, בחרנו להבליט את מה שיש בו: מתיקות טבעית, אנרגיה זמינה ויכולת להשתלב כמעט בכל רגע ביום.",
      "חיפשתי שם שיצליח לקחת את המג'הול המוכר לעולם חדש, עם אישיות צעירה, בינלאומית ובעיקר כזאת שקל להתחבר אליה.",
    ],
  },
  {
    title: "השם הנבחר: MYJOOL",
    paragraphs: [
      "משחק מילים קטן שהפך לשינוי גדול בתפיסה.",
      "החיבור בין MY ל-Medjool הפך את התמר למשהו אישי, משהו שהוא חלק מהיום שלי, מההרגלים שלי ומהרגעים הקטנים שבהם אני צריכה קצת אנרגיה.",
      "ה-MY הפך גם לעיקרון שמוביל את השפה החזותית: דמויות מאוירות שמחבקות את התמר, מתאמנות איתו, נשענות עליו ופשוט משלבות אותו בטבעיות ביומיום שלהן.",
      "את הסיפור השלים הטאגליין Brings out your best, שמחבר בין האנרגיה הטבעית של התמר לבין התחושה שהוא מאפשר לנו להביא לידי ביטוי את הגרסה הטובה ביותר של עצמנו.",
      "וככה, מהפרי של סבתא נולד מותג צעיר וצבעוני, שהגיע גם למדפי Waitrose בלונדון.",
    ],
  },
];

const DEESSE_SECTIONS: StorySection[] = [
  {
    title: "האתגר",
    paragraphs: [
      "מורן יהב גדלה לתוך עולם היהלומים. כנכדה לסב יהלומן, האהבה לתכשיטים מלווה אותה עוד מילדות, והיום היא מעצבת תכשיטי יוקרה מזהב, יהלומים ואבני חן, עם סגנון אישי שלא מנסה לרדוף אחרי טרנדים.",
      "כשהיא פנתה אליי, מותג התכשיטים שלה, Ne Pas Toucher, עמד בפני ריברנדינג. המטרה הייתה ליצור זהות חדשה שתשדר יוקרה בינלאומית, תפנה לנשים שמעריכות קלאסיקות שנשארות לנצח, ותוכל ללוות את המותג גם בהתרחבות שלו לקטגוריות נוספות, בהן בישום.",
    ],
  },
  {
    title: "הכיוון הקריאייטיבי",
    paragraphs: [
      "נשי, עוצמתי וארטיזנלי. אלה שלושת המאפיינים שהובילו אותי בחיפוש אחר השם החדש.",
      "מהשיחות עם מורן למדתי כמה היא מחוברת לאסתטיקה ולתרבות הצרפתית, והתת מודע שלי כנראה כבר ידע לאן הוא רוצה לקחת אותי.",
      "היה לי ברור שהשם צריך לשדר נשיות, אלגנטיות ועוצמה, בו זמנית. לא משהו מתוק או עדין מדי, אלא שם עם נוכחות, כזה שנשמע כאילו הוא שייך לבית תכשיטים בינלאומי.",
      "למרות שאני לא דוברת צרפתית, התחלתי לחקור מילים וביטויים בשפה, לשחק עם צלילים ומשמעויות ולחפש את החיבור המדויק בין הסאונד לסיפור של המותג.",
      "ואז נתקלתי במילה שהרגישה כאילו היא חיכתה לי שם כל הזמן.",
    ],
  },
  {
    title: "השם הנבחר: Déesse",
    paragraphs: [
      "בצרפתית, Déesse פירושו ״אלה״.",
      "שם שמצליח להחזיק בדיוק את הניגוד שחיפשתי: הוא נשי ורך, אבל גם מלא עוצמה ונוכחות. יש בו משהו אלגנטי וכמעט מלכותי, ואפילו האופן שבו האותיות שלו נראות יחד הרגיש לי נכון.",
      "אחרי שהשם התיישב במקומו, נולד גם הטאגליין: Timeless Fine Jewelry.",
      "כי התכשיטים של מורן לא נועדו להיות הטרנד הבא. הם נועדו להישאר. תכשיטי זהב ויהלומים שילוו אותך שנים, ואולי אפילו יעברו לדור הבא.",
    ],
  },
];

const REVERIE_SECTIONS: StorySection[] = [
  {
    title: "האתגר",
    paragraphs: [
      "ריקי דדיה היא לא עוד שוקולטיירית. הפרלינים שלה נראים כמו יצירות אמנות קטנות, עם צבעוניות נועזת, צורות וטקסטורות מיוחדות, והכול בעבודת יד מחומרי גלם מובחרים.",
      "אבל בזמן שהשוקולד שלה כבר שידר פרימיום בינלאומי, השם שליווה את המותג, ״ריקולטה״, כבר לא הרגיש לה נכון. ריקי רצתה שם חדש, כזה שיצליח לבטא את היצירתיות, האיכות והאישיות שלה, וגם יוכל לגדול יחד עם המותג.",
    ],
  },
  {
    title: "הכיוון הקריאייטיבי",
    paragraphs: [
      "בשיחות עם ריקי גיליתי עד כמה תרבות השוקולד האירופית נוכחת בעשייה שלה. את המקצוע היא למדה בצרפת ובבלגיה, וההשפעות האלה מורגשות בכל פרלין שהיא יוצרת.",
      "היה לי ברור שהשם צריך לשדר משהו מהעולם הזה. להיות אלגנטי, בינלאומי, עם ניחוח צרפתי. אבל לא רציתי להסתפק בשם שפשוט נשמע יוקרתי.",
      "כי בסופו של דבר, מה אנחנו באמת מחפשים כשאנחנו מתפנקים בשוקולד טוב? את הרגע הקטן הזה שבו הכול נעצר, ואפשר להתנתק לכמה שניות מהיומיום ולהתמסר להנאה.",
    ],
  },
  {
    title: "השם הנבחר: Rêverie",
    paragraphs: [
      "בצרפתית, Rêverie פירושו חלום בהקיץ.",
      "וככה נולד שם שמחבר בין ההשראה האירופית של ריקי לבין החוויה שהיא יוצרת. כזה שלא מתאר את השוקולד עצמו, אלא את התחושה שהוא משאיר אחריו.",
      "כי לפעמים כל מה שצריך כדי לברוח קצת מהמציאות זה פרלין אחד טוב.",
    ],
  },
];

const ABOUT_PARAGRAPHS = [
  "את הדרך המקצועית שלי התחלתי בעיתונות. שם למדתי לקרוא ערימה של חומר ולזהות את הפרט הקטן ששווה להתעכב עליו, לשאול עוד שאלה ולפעמים לגלות שהתשובה משנה את כל הסיפור. גם היום, לפני שאני חושבת איך לנסח משהו, אני רוצה להבין מה באמת יש פה להגיד.",
  "מאז 2017 אני מלווה מותגים בתהליכי מחקר, בידול, מיצוב ובניית זהות מילולית. אני אוהבת להכיר את האנשים שמאחורי המותג, להבין למה הם בחרו לעשות דברים בדרך שלהם ולגלות מה מכל זה יגרום למישהו לבחור דווקא בהם.",
  "תהליכי ניימינג הם הדובדבן שבטופ. אחרי כל השיחות, המחקר וההחלטות על מה המותג הזה רוצה להיות, מגיע הרגע שבו צריך לתת לו שם. מילה אחת או שתיים, שאנשים יראו על האריזה, יחפשו בגוגל ויגידו בקול כשהם יספרו עליו למישהו אחר.",
];

const ABOUT_CLOSING = "שם הוא הכותרת של סיפור המותג שלכם. תוודאו שהיא מחזיקה אותו כמו שצריך.";

// ─── Fixed top bar: the full logo pinned to the top-left corner ─────────────
// (the site navigation is hidden on /naming; same height as the nav)
const BAR_H = { mobile: 58, desktop: 68 }; // tall enough for the tagline to read

function TopBar({ isMobile }: { isMobile: boolean }) {
  return (
    <header style={{
      position: "fixed", top: 0, right: 0, left: 0, zIndex: 100,
      height: isMobile ? BAR_H.mobile : BAR_H.desktop, boxSizing: "border-box",
      padding: isMobile ? "0 1.25rem" : "0 2.5rem",
      display: "flex", alignItems: "center", justifyContent: "flex-end", // RTL: end = left
      // Lilac on every screen, so the bar and the cover read as one surface
      background: C.lilac,
      borderBottom: "1px solid rgba(10,26,13,0.08)",
    }}>
      {/* Full logo (name + tagline), top-left */}
      <img src="/naming/logo-wordmark.png" alt="Ilona Abramson, Brand & Verbal Strategist" width={2363} height={419}
        style={{ height: isMobile ? 32 : 40, width: "auto", display: "block", objectFit: "contain" }} />
    </header>
  );
}

// ═══════════════════════════════════════════════════════════════════
// SECTION 1 — Lilac cover · Direction B: typography + lime
// The sentence set large, the wordmark small above it, and a hand-drawn
// lime stroke that draws itself under "worth naming."
// ═══════════════════════════════════════════════════════════════════
function LimeStroke({ delay, reduce }: { delay: number; reduce: boolean | null }) {
  // A loose, hand-drawn underline: thick lime body + a thin forest line riding on it
  const d = "M4 18 C 60 8, 120 22, 190 13 S 300 6, 356 15";
  const draw = reduce ? undefined : { pathLength: 0 };
  return (
    <svg viewBox="0 0 360 28" preserveAspectRatio="none" aria-hidden="true"
      style={{ position: "absolute", left: "-3%", right: "-3%", width: "106%", bottom: "-0.26em", height: "0.42em", overflow: "visible", pointerEvents: "none" }}>
      <motion.path d={d} fill="none" stroke={C.lime} strokeWidth={11} strokeLinecap="round"
        initial={draw} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: EASE, delay }} />
      <motion.path d={d} fill="none" stroke={C.forest} strokeWidth={1.4} strokeLinecap="round" transform="translate(0 -4)"
        initial={draw} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: EASE, delay: delay + 0.12 }} />
    </svg>
  );
}

function HeroSection({ isMobile }: { isMobile: boolean }) {
  const reduce = useReducedMotion();
  const barH = isMobile ? BAR_H.mobile : BAR_H.desktop;
  const rise = (k: number) => ({
    initial: reduce ? false : { y: "110%" },
    animate: { y: 0 },
    transition: { duration: 0.75, ease: EASE, delay: 0.15 + k * 0.1 },
  }) as const;

  return (
    <section aria-labelledby="naming-title" style={{
      background: C.lilac, marginTop: barH,
      minHeight: `calc(85svh - ${barH}px)`,
      display: "flex", flexDirection: "column", justifyContent: "center", position: "relative",
    }}>
      <div style={{
        width: "100%", maxWidth: `calc(${CONTENT_W}px + 2 * ${SIDE})`, margin: "0 auto", boxSizing: "border-box",
        padding: isMobile ? "44px 24px 72px" : `clamp(56px, 5vw, 88px) ${SIDE} clamp(80px, 7vw, 112px)`,
        display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
      }}>
        <h1 id="naming-title" lang="en" dir="ltr" style={{
          margin: 0, maxWidth: "15em",
          fontFamily: NAMING_SERIF, fontStyle: "italic", fontWeight: 300,
          fontSize: isMobile ? "clamp(34px, 9.4vw, 40px)" : "clamp(44px, 5vw, 84px)",
          lineHeight: 1.08, letterSpacing: "-0.015em", color: C.forest,
        }}>
          <span style={{ display: "block", overflow: "hidden", padding: "0 0.1em 0.04em" }}>
            <motion.span style={{ display: "block" }} {...rise(0)}>Before I look for a name,</motion.span>
          </span>
          <span style={{ display: "block", overflow: "hidden", padding: "0 0.1em 0.04em" }}>
            <motion.span style={{ display: "block", textWrap: "balance" }} {...rise(1)}>I look for what makes the brand</motion.span>
          </span>
          <span style={{ display: "block", paddingBottom: "0.3em" }}>
            <motion.span style={{ display: "inline-block", position: "relative", whiteSpace: "nowrap" }}
              initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE, delay: 0.35 }}>
              <span style={{ position: "relative", zIndex: 1 }}>worth naming.</span>
              <LimeStroke delay={1.0} reduce={reduce} />
            </motion.span>
          </span>
        </h1>

        <motion.a href="#naming-cases"
          initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, ease: EASE, delay: 1.2 }}
          style={{
            display: "inline-block", marginTop: isMobile ? 28 : "clamp(28px, 2.6vw, 44px)",
            fontFamily: HE, fontWeight: 500, fontSize: 14, color: C.lilac,
            background: C.forest, textDecoration: "none",
            borderRadius: 2, padding: "11px 28px", letterSpacing: "0.02em",
          }}>לצפייה בפרויקטים</motion.a>
      </div>

      {/* Scroll cue */}
      <motion.a href="#naming-intro" aria-label="גללו למטה"
        initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.6 }}
        style={{ position: "absolute", bottom: isMobile ? 18 : 28, left: "50%", transform: "translateX(-50%)", color: C.forest, lineHeight: 0, padding: 8 }}>
        <motion.svg width="18" height="26" viewBox="0 0 18 26" fill="none" aria-hidden="true"
          animate={reduce ? undefined : { y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <path d="M9 2v20M2 15l7 7 7-7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </motion.a>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// SECTION 1b — Opening
// ═══════════════════════════════════════════════════════════════════
const OPENING_PARAGRAPHS = [
  "לבחור שם למותג זה קצת כמו לבחור שם לילד. זה מרגש, קצת מלחיץ ובעיקר מרגיש כמו אחריות גדולה. אתם כבר מכירים את המותג שלכם, אבל מי שישמע את השם שלו בפעם הראשונה עוד לא יודע עליו כלום.",
  "מה הייתם רוצים שהשם יספר לו?",
  "זאת השאלה שאיתה אני מתחילה כל תהליך ניימינג.",
  "בתהליך הניימינג נבין מה מיוחד דווקא במותג או בשירות שלכם, למי הוא מיועד, ומה מתוך הסיפור שלו כדאי להביא לידי ביטוי בשם. לפעמים זו התועלת של המוצר, לפעמים זו תחושה שנרצה לעורר, ולפעמים זה דווקא פרט קטן בסיפור שלכם שאף אחד עוד לא חשב עליו.",
];
const OPENING_QUESTION = 1; // the paragraph set in bold

const OPENING_SLIDES = [
  { src: "/naming/web/deesse-01.jpg",                alt: "Déesse",     pos: "center center" },
  { src: "/naming/web/reverie-02.jpg",               alt: "Rêverie",    pos: "center center" },
  { src: "/naming/LIV-assets/visual-billboard-grill.jpeg", alt: "LIV",   pos: "40% center" },
  { src: "/naming/Myjool/myjool-product.webp",       alt: "MyJool",     pos: "center center" },
  { src: "/naming/urbanwise-sign.webp",              alt: "Urban Wise", pos: "center center" },
];

function OpeningSlideshow() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || paused) return; // still image for reduced motion; hold on hover
    const id = setInterval(() => {
      setCurrent(c => {
        setPrev(c);
        return (c + 1) % OPENING_SLIDES.length;
      });
    }, 4000);
    return () => clearInterval(id);
  }, [reduce, paused]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      style={{ position: "relative", width: "100%", aspectRatio: "3/4", borderRadius: 4, overflow: "hidden", background: C.lilac }}>
      {OPENING_SLIDES.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%", objectFit: "cover",
            objectPosition: slide.pos,
            opacity: i === current ? 1 : 0,
            transition: i === current ? "opacity 1.4s ease" : (i === prev ? "opacity 1.4s ease" : "none"),
          }}
        />
      ))}
    </div>
  );
}

function OpeningSection({ isMobile }: { isMobile: boolean }) {
  return (
    <Wrap>
      <section id="naming-intro" style={{
        padding: isMobile ? "56px 0 0" : "clamp(72px, 6.4vw, 120px) 0 0",
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 300px",
          gap: isMobile ? 32 : "clamp(40px, 5vw, 72px)",
          alignItems: "center",
        }}>
          <div style={{ textAlign: "right", order: isMobile ? 2 : 1 }}>
            {OPENING_PARAGRAPHS.map((t, i) => (
              <p key={i} style={{
                margin: i === 0 ? 0 : "1em 0 0",
                fontFamily: HE, fontWeight: i === OPENING_QUESTION ? 700 : 400,
                fontSize: isMobile ? 16 : 17, lineHeight: 1.75,
                color: i === OPENING_QUESTION ? C.ink : C.body,
                whiteSpace: "pre-line",
              }}>
                {t}
              </p>
            ))}
          </div>
          <div style={{ order: isMobile ? 1 : 2 }}>
            <OpeningSlideshow />
          </div>
        </div>
      </section>
    </Wrap>
  );
}

// ═══════════════════════════════════════════════════════════════════
// SECTION 2 — Process
// ═══════════════════════════════════════════════════════════════════
function ProcessSection({ isMobile }: { isMobile: boolean }) {
  return (
    <Wrap>
      <section aria-labelledby="naming-process" style={{
        // after the cases: same break as the About section
        marginTop: isMobile ? 80 : "clamp(96px, 8.4vw, 160px)",
        paddingTop: isMobile ? 36 : "clamp(40px, 3.6vw, 64px)",
        borderTop: `1px solid ${C.caseRule}`,
      }}>
        <h2 id="naming-process" style={sectionHeading(isMobile)}>7 שלבים בדרך לשם</h2>
        <ol style={{
          listStyle: "none", padding: 0,
          margin: isMobile ? "24px 0 0" : "clamp(24px, 2.2vw, 36px) 0 0",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(4, minmax(0, 1fr))",
          columnGap: "clamp(24px, 2.6vw, 44px)",
          rowGap: isMobile ? 0 : "clamp(28px, 2.4vw, 40px)",
          ...(isMobile ? { borderBottom: `1px solid ${C.rule}` } : {}),
        }}>
          {PROCESS_STEPS.map(({ num, title, body }) => (
            <li key={num} style={{
              borderTop: `1px solid ${C.rule}`,
              padding: isMobile ? "14px 0" : "16px 0 0",
              textAlign: "right",
            }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 6 }}>
                <span style={{ fontFamily: EN, fontWeight: 300, fontSize: 13, lineHeight: 1, letterSpacing: "0.04em", color: C.muted }}>{num}</span>
                <h3 style={{ margin: 0, fontFamily: HE, fontWeight: 700, fontSize: isMobile ? 16 : 16.5, lineHeight: 1.3, color: C.ink }}>{title}</h3>
              </div>
              {(Array.isArray(body) ? body : [body]).map((line, j) => (
                <p key={j} style={{ margin: j === 0 ? 0 : "0.5em 0 0", fontFamily: HE, fontWeight: 400, fontSize: 14.5, lineHeight: 1.6, color: C.body }}>{line}</p>
              ))}
            </li>
          ))}
        </ol>
      </section>
    </Wrap>
  );
}

// ═══════════════════════════════════════════════════════════════════
// GALLERIES
// ═══════════════════════════════════════════════════════════════════
const MY = "/naming/Myjool/";
const myjool = {
  m1: { kind: "img", src: MY + "511197033_10163047046733485_4456798310964133825_n.jpg", alt: "MYJOOL 1", w: 1080, h: 1080 },
  m2: { kind: "img", src: "/naming/web/myjool-2.jpg", alt: "MYJOOL 2", w: 2048, h: 1536 },
  m3: { kind: "img", src: "/naming/web/myjool-3.jpg", alt: "MYJOOL 3", w: 1536, h: 2048 },
  m4: { kind: "img", src: "/naming/web/myjool-4.jpg", alt: "MYJOOL 4", w: 1536, h: 2048 },
  m5: { kind: "img", src: MY + "WhatsApp Image 2023-02-24 at 09.27.57 (1).jpeg", alt: "MYJOOL 5", w: 1080, h: 1080 },
  m6: { kind: "img", src: MY + "WhatsApp Image 2023-02-24 at 09.27.57 (3).jpeg", alt: "MYJOOL 6", w: 1080, h: 1080 },
  m7: { kind: "img", src: MY + "WhatsApp Image 2023-02-24 at 09.27.57 (4).jpeg", alt: "MYJOOL 7", w: 1080, h: 1080 },
  v1: { kind: "video", src: MY + "myjool-daily-charger.mp4", poster: MY + "myjool-daily-charger-poster.jpg", label: "סרטון MYJOOL", w: 360, h: 640 },
} satisfies Record<string, Media>;

function MyjoolGallery({ isMobile }: { isMobile: boolean }) {
  const m = myjool;
  return (
    <Gallery
      isMobile={isMobile}
      desktop={[[m.v1, m.m2, m.m3, m.m4], [m.m1, m.m5, m.m6, m.m7]]}
      mobile={[[m.v1, m.m2], [m.m3, m.m4], [m.m5, m.m6]]} // m1 leads under the name
    />
  );
}

const DE = "/naming/deesse/";
const deesse = {
  i1: { kind: "img", src: "/naming/web/deesse-01.jpg", alt: "Déesse necklace", w: 1222, h: 1317 },
  v2: { kind: "video", src: DE + "Deesse-02.mp4", poster: DE + "Deesse-02-poster.jpg", label: "סרטון Déesse", w: 576, h: 1024 },
  i3: { kind: "img", src: "/naming/web/deesse-03.jpg", alt: "Déesse ring with ribbon", w: 2000, h: 1239 },
  v4: { kind: "video", src: DE + "Deesse-04.mp4", poster: DE + "Deesse-04-poster.jpg", label: "סרטון Déesse", w: 480, h: 848 },
  i5: { kind: "img", src: "/naming/web/deesse-05.jpg", alt: "Déesse ring on pattern", w: 1222, h: 1317 },
} satisfies Record<string, Media>;

function DeesseGallery({ isMobile }: { isMobile: boolean }) {
  const d = deesse;
  return (
    <Gallery
      isMobile={isMobile}
      desktop={[[d.v2, d.i1], [d.i3, d.i5, d.v4]]}
      mobile={[[d.v2, d.i5], [d.i3, d.v4]]} // i1 leads under the name
    />
  );
}

const reverie = {
  before: { kind: "img", src: "/naming/web/reverie-before.jpg", alt: "לפני: ריקולטה", w: 7594, h: 5063 },
  r1: { kind: "img", src: "/naming/web/reverie-01.jpg", alt: "Rêverie 1", w: 1222, h: 1523 },
  r2: { kind: "img", src: "/naming/web/reverie-02.jpg", alt: "אחרי: Rêverie", w: 1222, h: 1523 },
  r3: { kind: "img", src: "/naming/web/reverie-03.jpg", alt: "Rêverie 3", w: 1222, h: 1523 },
  r4: { kind: "img", src: "/naming/web/reverie-04.jpg", alt: "Rêverie 4", w: 1222, h: 1523 },
  r5: { kind: "img", src: "/naming/web/reverie-05.jpg", alt: "Rêverie 5", w: 1222, h: 1523 },
  r6: { kind: "img", src: "/naming/web/reverie-06.jpg", alt: "Rêverie 6", w: 1222, h: 1523 },
} satisfies Record<string, Media>;

function ReverieGallery({ isMobile }: { isMobile: boolean }) {
  const gap = galleryGap(isMobile);
  const r = reverie;
  return (
    <Gallery
      isMobile={isMobile}
      desktop={[[r.r1, r.r3, r.r4, r.r5, r.r6]]}
      mobile={[[r.r3, r.r4], [r.r5, r.r6]]} // r1 leads under the name
    >
      {/* Before (old box) next to the new packaging trio:
          לפני right / אחרי left on desktop; לפני above אחרי on mobile */}
      <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap }}>
        <LabeledCell label="לפני" item={r.before} isMobile={isMobile} />
        <LabeledCell label="אחרי" item={r.r2} isMobile={isMobile} />
      </div>
    </Gallery>
  );
}

const UW = "/projects/urban-wise/";
const urbanwise = {
  u1: { kind: "img", src: UW + "URBAN-1.jpg", alt: "Urban Wise 1", w: 1224, h: 1632 },
  u2: { kind: "img", src: UW + "URBAN-2.jpg", alt: "Urban Wise 2", w: 1224, h: 1632 },
  u3: { kind: "img", src: UW + "URBAN-3.jpg", alt: "Urban Wise 3", w: 1224, h: 1632 },
  u4: { kind: "img", src: UW + "URBAN-4.jpg", alt: "Urban Wise 4", w: 1224, h: 1632 },
} satisfies Record<string, Media>;

function UrbanWiseGallery({ isMobile }: { isMobile: boolean }) {
  const u = urbanwise;
  return (
    <Gallery
      isMobile={isMobile}
      desktop={[[u.u1, u.u2, u.u3, u.u4]]}
      mobile={[[u.u1, u.u2], [u.u3, u.u4]]}
    />
  );
}

const LV = "/naming/LIV-assets/";
const liv = {
  building:   { kind: "img", src: LV + "visual-building.png",          alt: "LIV building",          w: 1562, h: 881  },
  billboard:  { kind: "img", src: LV + "visual-billboard-kitchen.jpeg", alt: "LIV billboard kitchen", w: 3800, h: 2143 },
  logoTag:    { kind: "img", src: LV + "LIV-logo-with-tagline.png",     alt: "LIV logo with tagline", w: 1624, h: 1068 },
  magazine:   { kind: "img", src: LV + "visual-magazine.png",           alt: "LIV magazine",          w: 2792, h: 2081 },
  bagFront:   { kind: "img", src: LV + "visual-bag-front.png",          alt: "LIV bag front",         w: 2112, h: 2137 },
  bagBack:    { kind: "img", src: LV + "visual-bag-back.png",           alt: "LIV bag back",          w: 1854, h: 1933 },
  adComplete:    { kind: "img", src: LV + "visual-ad-complete.png",        alt: "LIV ad",                w: 870,  h: 1160 },
  billboardGrill:{ kind: "img", src: LV + "visual-billboard-grill.jpeg",  alt: "LIV billboard grill",   w: 3800, h: 2143 },
} satisfies Record<string, Media>;

function LivGallery({ isMobile }: { isMobile: boolean }) {
  const l = liv;
  return (
    <Gallery
      isMobile={isMobile}
      desktop={[[l.adComplete, l.billboard, l.logoTag], [l.billboardGrill, l.magazine, l.bagFront, l.bagBack]]}
      mobile={[[l.billboard, l.logoTag], [l.billboardGrill, l.bagFront, l.bagBack]]}
    />
  );
}

const LIV_SECTIONS: StorySection[] = [
  {
    title: "האתגר",
    paragraphs: [
      "אמגזית, שמזוהים בעיקר עם מוצרי גריל ומטבחי חוץ, הקימו מותג שמרכז את כל מה שצריך לאירוח מושלם במרפסת או בגינה - מריהוט חוץ, דרך פתרונות חימום ותאורה ועד ג'קוזי וסאונה.",
      "האתגר היה להתאים לכל המגוון הזה שם שיידבר גם למעצבי פנים שמחפשים One stop shop וגם ללקוחות קצה שמחפשים מותג אמין ויוקרתי, מבלי שהוא ירגיש להם מרוחק או לא נגיש.",
    ],
  },
  {
    title: "הכיוון הקריאייטיבי",
    paragraphs: [
      "כשבחנתי את המגמות של השמות בקטגוריה, ראיתי כיוון ברור - רוב המותגים נצמדו בשם למוצר (ריהוט גן) או למקום שאליו הוא מיועד, והתעלמו מהחוויה שהמוצרים האלה נועדו להעניק.",
      "הבנתי שמה שמשותף לגריל גז, ג'קוזי ופטריית חימום הם שכולם שם כדי שנבלה יותר זמן בחוץ, נקח פסק זמן מהשגרה, נצא למרפסת ופשוט נהנה מכמה רגעים של החיים הטובים.",
    ],
  },
  {
    title: "השם הנבחר: LIV",
    paragraphs: [
      "LIV הוא קיצור של LIVE (במובן של לחיות). שלוש אותיות שקל להגיד ולזכור, ויכולות ללוות את המותג גם כשהוא יתרחב לקטגוריות נוספות.",
      "את הקונטקסט לשם סוגר הטאגליין - Outdoor living lifestyle, שמצהיר שלא מדובר במותג פונקציונלי של ריהוט חוץ, אלא מותג שמציב את חוויית הלייף סטייל בפרונט.",
    ],
  },
];

const URBANWISE_SECTIONS: StorySection[] = [
  {
    title: "האתגר",
    paragraphs: [
      "אחד האתגרים שאני הכי אוהבת לקחת, זה להפוך חברות עם DNA שמרני ומקצועי למותגים מסקרנים עם אפיל בינלאומי.",
      "Urban Wise הגיעו אליי בלי שם, אבל עם מוניטין מקצועי מוצק של בעל החברה, שמוביל ומפקח כבר 30 שנה על פרויקטים של התחדשות עירונית.",
    ],
  },
  {
    title: "הכיוון הקריאייטיבי",
    paragraphs: [
      "מכאן נולד השם Urban Wise - משחק על \"street smart\", חוכמת רחוב, ודאבל מינינג על wise (מהבחינה העירונית). הידע והניסיון שהם מביאים זה משהו שאפשר ללמוד רק מניסיון של שנים בנוף העירוני.",
      "לשם הצמדתי את הטאגליין \"פיקוח הנדסי מוביל\" - כי בשונה ממוצר מדף, כאן חשוב שיבינו ישר במה מדובר, תוך הדגשת הערך המבדל שלהם: הובלה בתהליך, ולא רק פיקוח פאסיבי.",
    ],
  },
  {
    title: "קופי ואפיון אתר",
    paragraphs: [
      "אפיון האתר הובל על ידי התוכן. בשונה מאתרים אחרים בתחום שעמוסים במידע טכני שקשה להתמצא בו, כאן העיקרון היה פשוט: לבנות אוטוריטה, לתרגם ז'רגון למשהו מובן, ולתת ערך ללקוחות פוטנציאליים עוד לפני שהם מרימים טלפון.",
    ],
  },
];

// ═══════════════════════════════════════════════════════════════════
// SECTION 3 — Case Studies
// ═══════════════════════════════════════════════════════════════════
function CaseStudies({ isMobile }: { isMobile: boolean }) {
  return (
    <Wrap>
      <section aria-labelledby="naming-cases">
        <div style={{ marginTop: isMobile ? 80 : "clamp(96px, 8.4vw, 160px)" }}>
          <h2 id="naming-cases" lang="en" style={{
            ...sectionHeading(isMobile, true),
            paddingBottom: isMobile ? 16 : "clamp(16px, 1.4vw, 24px)",
            borderBottom: `2px solid ${C.ink}`,
          }}>
            Brands I named
          </h2>
        </div>

        <CaseSection
          id="case-deesse" number="#1" title="Déesse" lang="fr"
          descriptor="Fine Jewelry" descriptorLang="en"
          category="ניימינג | טאגליין"
          heading="השם שברא את עצמו"
          lead={deesse.i1}
          mobileBreaks={["כשהיא פנתה אליי", "נשי, עוצמתי", "למרות שאני"]}
          emphasis={["Timeless Fine Jewelry"]}
          sections={DEESSE_SECTIONS}
          credits={[{ label: "מיתוג ועיצוב", name: "Hadar Mizrahi", lang: "en" }]}
          isMobile={isMobile}
        >
          <DeesseGallery isMobile={isMobile} />
        </CaseSection>

        <CaseRule isMobile={isMobile} />

        <CaseSection
          id="case-reverie" number="#2" title="Rêverie" lang="fr"
          descriptor="Chocolatier" descriptorLang="en"
          category="ניימינג | טאגליין"
          heading="לגרום לכם לחלום על השוקולד הזה"
          lead={reverie.r1}
          mobileBreaks={["את המקצוע"]}
          sections={REVERIE_SECTIONS}
          credits={[{ label: "מיתוג ועיצוב", name: "Hadar Mizrahi", lang: "en" }]}
          isMobile={isMobile}
        >
          <ReverieGallery isMobile={isMobile} />
        </CaseSection>

        <CaseRule isMobile={isMobile} />

        <CaseSection
          id="case-myjool" number="#3" title="MYJOOL" lang="en"
          descriptor="מותג תמרים בינלאומי" descriptorLang="he"
          category="ניימינג | טאגליין"
          heading="מהמזווה של סבתא למדפי Waitrose בלונדון"
          lead={myjool.m1}
          mobileBreaks={["הם רצו", "האתגר", "משחק מילים"]}
          emphasis={["Brings out your best"]}
          sections={MYJOOL_SECTIONS}
          credits={[
            { label: "מיתוג וקריאייטיב", name: "סטודיו ברוך נאה" },
            { label: "איור", name: "אלונה מילגרם" },
          ]}
          isMobile={isMobile}
        >
          <MyjoolGallery isMobile={isMobile} />
        </CaseSection>

        <CaseRule isMobile={isMobile} />

        <CaseSection
          id="case-urbanwise" number="#4" title="Urban Wise" lang="en"
          descriptor="פיקוח הנדסי בהתחדשות עירונית" descriptorLang="he"
          category="ניימינג | טאגליין | אפיון תוכן | קופי לאתר"
          heading="אמנות הנדסת המותג: משירות הנדסי למותג עם אפיל"
          lead={urbanwise.u1}
          mobileBreaks={["התחלתי לחשוב", "Urban ממקמת"]}
          emphasis={["street smart", "פיקוח הנדסי מוביל"]}
          sections={URBANWISE_SECTIONS}
          credits={[{ label: "מיתוג ועיצוב", name: "Hadar Mizrahi", lang: "en" }]}
          isMobile={isMobile}
        >
          <UrbanWiseGallery isMobile={isMobile} />
        </CaseSection>

        <CaseRule isMobile={isMobile} />

        <CaseSection
          id="case-liv" number="#5" title="LIV" lang="en"
          descriptor="מותג לייף סטייל לאירוח חוץ" descriptorLang="he"
          category="ניימינג | טאגליין"
          heading="לתת שם לחיים בחוץ"
          lead={liv.building}
          mobileBreaks={[]}
          emphasis={["Outdoor living lifestyle"]}
          sections={LIV_SECTIONS}
          credits={[{ label: "מיתוג ועיצוב", name: "סטודיו יותם בצלאל" }]}
          isMobile={isMobile}
        >
          <LivGallery isMobile={isMobile} />
        </CaseSection>
      </section>
    </Wrap>
  );
}

// ═══════════════════════════════════════════════════════════════════
// SECTION 4 — About
// ═══════════════════════════════════════════════════════════════════
function AboutSection({ isMobile }: { isMobile: boolean }) {
  return (
    <Wrap>
      <section aria-labelledby="naming-about" style={{
        marginTop: isMobile ? 80 : "clamp(96px, 8.4vw, 160px)",
        paddingTop: isMobile ? 36 : "clamp(40px, 3.6vw, 64px)",
        borderTop: `1px solid ${C.caseRule}`,
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 7fr) minmax(0, 4fr)",
        gap: isMobile ? 32 : "clamp(40px, 5vw, 96px)",
        alignItems: "start",
      }}>
        <div style={{ maxWidth: 640, textAlign: "right" }}>
          <h2 id="naming-about" style={sectionHeading(isMobile)}>נעים מאוד</h2>
          <p style={{ fontFamily: HE, fontWeight: 400, fontSize: 15, lineHeight: 1.5, color: C.muted, margin: "10px 0 28px" }}>
            אילונה אברמסון, אסטרטגית מותג וזהות מילולית
          </p>
          {ABOUT_PARAGRAPHS.map((t, i) => (
            <p key={i} style={{ fontFamily: HE, fontWeight: 400, fontSize: isMobile ? 15 : 15.5, lineHeight: 1.75, color: C.body, margin: "0 0 1em" }}>{t}</p>
          ))}
          <p style={{ fontFamily: HE, fontWeight: 700, fontSize: isMobile ? 17 : 18, lineHeight: 1.5, color: C.ink, margin: "24px 0 0" }}>
            {ABOUT_CLOSING}
          </p>
        </div>
        <figure style={{
          margin: 0, justifySelf: "start", width: "100%", maxWidth: isMobile ? 360 : 400,
          aspectRatio: "848 / 1131", position: "relative", background: C.media,
        }}>
          <img src="/naming/about-photo.jpg" alt="אילונה אברמסון" width={848} height={1131} loading="lazy"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </figure>
      </section>
    </Wrap>
  );
}

// ═══════════════════════════════════════════════════════════════════
// SECTION 5 — Closing invitation
// ═══════════════════════════════════════════════════════════════════

function ThankYouSection({ isMobile }: { isMobile: boolean }) {
  return (
    <section aria-labelledby="naming-thanks" style={{ background: C.lilac, marginTop: isMobile ? 80 : "clamp(96px, 8vw, 152px)" }}>
      <Wrap>
        <div style={{
          padding: isMobile ? "56px 0 64px" : "clamp(64px, 6vw, 112px) 0",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 1.2fr) minmax(0, 0.8fr)",
          gap: isMobile ? 28 : "clamp(40px, 5vw, 96px)",
          alignItems: "center",
        }}>
          {/* Text + CTA (RTL: right) */}
          <div style={{ textAlign: "right", order: isMobile ? 2 : 1 }}>
            <h2 id="naming-thanks" style={{
              margin: 0, fontFamily: HE, fontWeight: 400,
              fontSize: isMobile ? 24 : "clamp(28px, 3vw, 48px)",
              lineHeight: 1.3, letterSpacing: "-0.015em", color: C.forest, textWrap: "balance",
            }}>
              <span style={{ display: "block" }}>עובדים על מותג חדש או ריברנדינג?</span>
              <span style={{ display: "block" }}>דברו איתי כדי להתחיל נכון</span>
            </h2>
            <a href="mailto:abramsonilona@gmail.com" style={{
              display: "inline-block", marginTop: isMobile ? 24 : 36,
              fontFamily: HE, fontWeight: 500, fontSize: 15, color: C.lilac,
              background: C.forest, textDecoration: "none",
              borderRadius: 2, padding: "12px 30px", letterSpacing: "0.02em",
            }}>שלחו לי הודעה</a>
          </div>

          {/* The heart, cut out: sits straight on the lilac (RTL: left) */}
          <motion.img
            src="/naming/web/reverie-heart.webp"
            alt="Rêverie, ניימינג ומיתוג"
            width={880} height={806}
            initial={{ opacity: 0, scale: 0.94, rotate: -4 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE }}
            style={{
              order: isMobile ? 1 : 2, display: "block", height: "auto",
              width: isMobile ? "min(260px, 70%)" : "min(100%, 380px)",
              justifySelf: isMobile ? "center" : "end",
              filter: "drop-shadow(0 18px 28px rgba(60, 10, 40, 0.18))",
            }}
          />
        </div>
      </Wrap>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════════════════════════════
export default function NamingClient() {
  const isMobile = useIsMobile(761);
  const [lightbox, setLightbox] = useState<{ items: Media[]; index: number } | null>(null);
  const openLightbox = useCallback((items: Media[], index: number) => setLightbox({ items, index }), []);

  return (
    <LightboxCtx.Provider value={openLightbox}>
    <div style={{ background: C.cream, color: C.ink, direction: "rtl", overflowX: "clip" }}>
      <style>{`@font-face{font-family:"NamingEditorNote";src:url("/fonts/Editor_sNote-LightItalic.otf") format("opentype");font-weight:300;font-style:italic;font-display:swap}`}</style>
      <TopBar isMobile={isMobile} />
      <HeroSection isMobile={isMobile} />
      <OpeningSection isMobile={isMobile} />
      <CaseStudies isMobile={isMobile} />
      <ProcessSection isMobile={isMobile} />
      <AboutSection isMobile={isMobile} />
      <ThankYouSection isMobile={isMobile} />
      <ProjectFooter contactLinks />
      {lightbox && <Lightbox items={lightbox.items} startIndex={lightbox.index} onClose={() => setLightbox(null)} />}
    </div>
    </LightboxCtx.Provider>
  );
}
