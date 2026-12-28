"use client";

import { useEffect, useRef, useState } from "react";
import btv from "../home/btv.module.css";
import s from "./v7.module.css";

// the emphasised phrase stays inside the approved sentence; only its weight changes
const PAINS: [string, string, string][] = [
  ["כשאתם צריכים להסביר מה מיוחד בכם, אתם עונים ״מקצועיות, ניסיון ואיכות״, ", "בדיוק כמו המתחרים", "."],
  ["כשמישהו שואל אתכם מה בדיוק אתם עושים, ואחרי 10 דקות של הסברים ", "הוא עדיין לא מבין", "."],
  ["האתר, הסושיאל והמצגות נשמעים כאילו כתבו אותם חמישה אנשים שונים, ", "ואף אחד מהם לא נשמע כמוכם", "."],
  ["כשהמעצב כבר בסבב סקיצות שלישי, ואתם עדיין לא מצליחים להסביר ", "מה חסר בלוגו", "."],
];

export const SERVICES = [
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

type Img = { src: string; w: number; h: number; alt: string; thumb?: string };
const PROJECTS: { key: string; name: string; meta: string; q: string; imgs: Img[]; href?: string; he?: boolean }[] = [
  {
    key: "myjool",
    name: "MYJOOL",
    meta: "FMCG / NAMING",
    q: "איך נותנים לתמר ישראלי שם שיעבוד גם על מדף באירופה?",
    imgs: [
      { src: "/preview-v7/myjool-product-3.jpg", w: 900, h: 900, alt: "שקית MYJOOL ירוקה עם תמרי מג׳הול" },
      { src: "/preview-v7/myjool-product-4.jpg", w: 900, h: 900, alt: "סדרת אריזות MYJOOL" },
      { src: "/naming/web/myjool-3.jpg", w: 1536, h: 2048, alt: "חנות MYJOOL בתערוכה" },
      { src: "/preview-v5/myjool-shelf.jpg", w: 1200, h: 1600, alt: "מארזי MYJOOL על המדף בהשקה" },
    ],
    href: "/projects/myjool",
  },
  {
    key: "shapira",
    name: "בירה שפירא",
    he: true,
    meta: "FOOD & BEVERAGE / TONE OF VOICE & WEBSITE COPY",
    q: "איך כותבים אתר שעושה חשק לבירה?",
    imgs: [
      { src: "/preview-v6/shapira-1.jpg", w: 1000, h: 1072, alt: "עמוד הבית של אתר בירה שפירא" },
      { src: "/preview-v6/shapira-2.jpg", w: 1000, h: 1121, alt: "עמוד בירה באתר בירה שפירא" },
      { src: "/preview-v6/shapira-3.jpg", w: 1000, h: 1121, alt: "עמוד בירה נוסף באתר בירה שפירא" },
    ],
    href: "/projects/bira-shapira",
  },
  {
    key: "sea",
    name: "SEA VALIANT",
    meta: "B2B TECHNOLOGY / BRAND STRATEGY",
    q: "איך הופכים מוצר טכנולוגי מורכב להבטחה אנושית פשוטה?",
    imgs: [],
  },
];

const STAGES = [
  ["01 / OBSERVATION", "שואלת הרבה שאלות", "מראיינת, חוקרת, חופרת ולומדת את העסק שלכם ואת הסביבה שבה הוא פועל."],
  ["02 / INSIGHT", "מחברת את הנקודות", "עושה סדר בכל המידע שאספתי, מזהה פערים, דפוסים והזדמנויות ומגיעה לתובנות שלא תמיד רואים במבט ראשון."],
  ["03 / STRATEGIC DECISION", "מקבלת החלטות", "מגדירה כיוון ברור למותג על בסיס מחקר, דאטה ותובנות שעלו מהשטח."],
  ["04 / CREATIVE EXPRESSION", "הופכת את הרעיון למציאות", "מתרגמת את ההחלטות האסטרטגיות לרעיונות, לשפה ולתוצרים שאפשר לעבוד איתם."],
] as const;

const QUOTES: { text: string; name: string; role: string; logo: { src: string; w: number; h: number; alt: string } | null }[] = [
  {
    text: "״אילונה מאד מדויקת, מקצועית ופרקטית. היא יודעת להבין תכלס מה חשוב בעסק ולבנות אסטרטגיה יישימה שאפשר לרוץ איתה״",
    name: "יוחאי בן שושן",
    role: "CEO, תוצרת",
    logo: { src: "/preview-v7/logo-tozeret.png", w: 427, h: 470, alt: "תוצרת" },
  },
  {
    text: "״הצלחתי לקבל מילים לדברים שהיו לי בראש אבל לא ידעתי לבטא אותם. לא הייתי מצליח לחדד ולזקק את הכיוון האסטרטגי לבד״",
    name: "רן קוריס",
    role: "Founder & CEO, SEA VALIANT",
    logo: null,
  },
  {
    text: "״סופר מקצועית ומבינה בצורה רחבה את העסק״",
    name: "יהב שפינרד",
    role: "Founder & CEO, Captain Invest",
    logo: { src: "/preview-v7/logo-captain-invest.jpg", w: 1171, h: 577, alt: "Captain Invest" },
  },
];

/* English section heading over a single rule — the Naming page's "Brands I named" */
export function EnHead({ id, children, light = false }: { id: string; children: React.ReactNode; light?: boolean }) {
  return (
    <div className={`${s.enHeadRow} ${light ? s.enHeadLight : ""}`}>
      <h2 id={id} className={s.enHead} lang="en" dir="ltr">
        {children}
      </h2>
    </div>
  );
}

/* reveal once when it reaches the reading line; nothing is hidden without JS or with reduced motion */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -22% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/* ═══ Sounds familiar? — one scene at a time, in natural scroll ═══ */
function Scene({ a, em, z }: { a: string; em: string; z: string }) {
  const [ref, seen] = useReveal<HTMLLIElement>();
  return (
    <li ref={ref} className={s.scene} data-seen={seen}>
      <p className={s.sceneText}>
        {a}
        <strong className={s.payoff}>
          {em}
          {z}
        </strong>
      </p>
    </li>
  );
}

export function Familiar() {
  return (
    <section className={s.sec} aria-labelledby="v7-familiar">
      <div className={btv.wrap}>
        <EnHead id="v7-familiar">Sounds familiar?</EnHead>
        <ol className={s.scenes}>
          {PAINS.map(([a, em, z], i) => (
            <Scene key={i} a={a} em={em} z={z} />
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ═══ THE GOOD NEWS IS — two candidates for the turning point ═══ */
export function GoodNews({ variant }: { variant: "a" | "b" }) {
  const body = (
    <>
      <p>
        קשה להסביר מה מבדל אתכם כשאתם לא בטוחים בזה בעצמכם, לייצר שפה עקבית כשלמותג אין אישיות מוגדרת, או לקבל החלטות
        עיצוביות כשאין כיוון אסטרטגי ברור.
      </p>
      <p>לפני שמחליטים איך המותג ייראה ואיך הוא יישמע, צריך להחליט מה הוא בכלל רוצה להגיד.</p>
    </>
  );
  const close = (
    <p className={s.newsClose}>
      וזה בדיוק ה־
      <span lang="en" dir="ltr" className={s.newsBrand}>
        The Other Side of Branding.
      </span>
    </p>
  );
  if (variant === "a")
    return (
      <section className={s.newsA} aria-labelledby="v7-good">
        <div className={`${btv.wrap} ${s.newsAInner}`}>
          <h2 id="v7-good" className={s.newsLabel} lang="en" dir="ltr">
            THE GOOD NEWS IS
          </h2>
          <p className={s.newsStatement}>
            הפתרון נמצא בצד השני של המיתוג.
            <br /> והגעתם אליו ממש עכשיו.
          </p>
          <div className={s.newsBody}>{body}</div>
          {close}
        </div>
      </section>
    );
  return (
    <section className={`${s.sec} ${s.newsB}`} aria-labelledby="v7-good">
      <div className={btv.wrap}>
        <EnHead id="v7-good">THE GOOD NEWS IS</EnHead>
        <div className={s.newsBGrid}>
          <p className={s.newsStatementB}>
            הפתרון נמצא בצד השני של המיתוג.
            <br /> והגעתם אליו ממש עכשיו
            <span className={s.srOnly}>.</span>
            <span className={s.limeStop} aria-hidden="true" />
          </p>
          <div className={s.newsBodyB}>
            {body}
            {close}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══ WHAT DO YOU NEED RIGHT NOW? — one object, four territories ═══ */
export function Services() {
  return (
    <section className={s.sec} id="services" aria-labelledby="v7-services">
      <div className={btv.wrap}>
        <EnHead id="v7-services">WHAT DO YOU NEED RIGHT NOW?</EnHead>
        <div className={s.territories}>
          {SERVICES.map((sv) => (
            <article key={sv.key} className={`${s.territory} ${s["t_" + sv.key]}`} aria-labelledby={`t-${sv.key}`} tabIndex={0}>
              <p className={s.tName} lang="en" dir="ltr">
                {sv.name}
              </p>
              <div className={s.tText}>
                <h3 id={`t-${sv.key}`} className={s.tTitle}>
                  {sv.title}
                </h3>
                <p className={s.tBody}>{sv.body}</p>
                <ul className={s.tLinks} lang="en" dir="ltr" aria-label={`${sv.name} services`}>
                  {sv.links.map((l) => (
                    <li key={l}>
                      <span className={s.tLink} aria-disabled="true">
                        {l}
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
  );
}

/* ═══ SELECTED WORK — three equal project areas ═══ */
function ProjectArea({ p }: { p: (typeof PROJECTS)[number] }) {
  const [i, setI] = useState(0);
  const img = p.imgs[i];
  return (
    <article className={s.proj} aria-labelledby={`p-${p.key}`}>
      <div className={s.projFrame}>
        {img ? (
          <img key={img.src} src={img.src} alt={img.alt} width={img.w} height={img.h} loading="lazy" className={s.projImg} />
        ) : (
          <div className={s.projPlaceholder} role="img" aria-label="Sea Valiant — project imagery pending">
            <span lang="en" dir="ltr">
              INCOMPLETE
              <br />
              Sea Valiant imagery pending
            </span>
          </div>
        )}
      </div>
      {p.imgs.length > 1 && (
        <div className={s.thumbs} role="group" aria-label={`${p.name} images`}>
          {p.imgs.map((t, k) => (
            <button
              key={t.src}
              type="button"
              className={s.thumb}
              aria-pressed={k === i}
              aria-label={`${p.name} — image ${k + 1} of ${p.imgs.length}`}
              onClick={() => setI(k)}
            >
              <img src={t.thumb ?? t.src} alt="" width={t.w} height={t.h} loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <p className={s.projMeta} lang="en" dir="ltr">
        {p.meta}
      </p>
      <h3 id={`p-${p.key}`} className={s.projName} lang={p.he ? "he" : "en"} dir={p.he ? "rtl" : "ltr"}>
        {p.name}
      </h3>
      <p className={s.projQ}>{p.q}</p>
      {p.href ? (
        <a href={p.href} className={s.work} lang="en" dir="ltr">
          <span className={s.workLabel}>View project</span>
        </a>
      ) : (
        <span className={s.projPending} lang="en" dir="ltr">
          Case study coming soon
        </span>
      )}
    </article>
  );
}

export function Work() {
  return (
    <section className={s.sec} id="work" aria-labelledby="v7-work">
      <div className={btv.wrap}>
        <div className={s.enHeadRow}>
          <p className={s.kicker} lang="en" dir="ltr">
            SELECTED WORK
          </p>
          <h2 id="v7-work" className={s.enHead} lang="en" dir="ltr">
            GOOD QUESTIONS MAKE BETTER BRANDS.
          </h2>
        </div>
        <div className={s.gallery}>
          {PROJECTS.map((p) => (
            <ProjectArea key={p.key} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══ HOW I THINK — one figure, four states ═══ */

// nine points; the same points move through every state
const SCATTER: [number, number][] = [
  [58, 64], [150, 40], [236, 92], [96, 152], [190, 170], [292, 150], [60, 238], [168, 250], [262, 226],
];
const NETWORK = SCATTER; // the points hold still while the relations appear
const LINKS: [number, number][] = [
  [0, 1], [1, 2], [0, 3], [3, 4], [4, 5], [2, 5], [3, 6], [6, 7], [7, 8], [4, 8], [1, 4],
];
// every point finds its place on one arrow: the shaft, then the head
// it points left: forward, in a page that reads from the right
const ARROW: [number, number][] = [
  [300, 150], [260, 150], [220, 150], [180, 150], [140, 150], [100, 150], [60, 150], [92, 118], [92, 182],
];
const SHAFT = "M300 150 H50";
const HEAD = "M92 108 L48 150 L92 192";

function Figure({ stage, reduce }: { stage: number; reduce: boolean }) {
  const pts = stage <= 1 ? NETWORK : ARROW;
  const t = reduce ? "none" : undefined;
  return (
    <div className={s.figure} data-stage={stage}>
      <svg viewBox="0 0 340 300" className={s.figSvg} aria-hidden="true" focusable="false">
        <g className={s.links}>
          {LINKS.map(([a, b], k) => (
            <line key={k} x1={NETWORK[a][0]} y1={NETWORK[a][1]} x2={NETWORK[b][0]} y2={NETWORK[b][1]} pathLength={1} style={{ transition: t }} />
          ))}
        </g>
        <path d={SHAFT} className={s.shaft} pathLength={1} style={{ transition: t }} />
        <path d={HEAD} className={s.head} pathLength={1} style={{ transition: t }} />
        {pts.map(([x, y], k) => (
          <circle
            key={k}
            r={k % 3 === 0 ? 5 : 4}
            className={s.pt}
            style={{ transform: `translate(${x}px, ${y}px)`, transitionDelay: reduce ? "0ms" : `${k * 40}ms`, transition: t }}
          />
        ))}
      </svg>
      {/* the final gesture is the brand's own hand-drawn doodle, not a redrawing */}
      <img src="/preview-v7/doodle-green.png" alt="" className={s.doodle} width={766} height={900} />
    </div>
  );
}

export function Thinking() {
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduce, setReduce] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduce(rm);
    if (rm) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          setPlaying(true);
        }
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // advance once through the four states, then rest on the last
  useEffect(() => {
    if (!playing) return;
    if (stage >= 3) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStage((v) => v + 1), stage === 0 ? 1700 : 2300);
    return () => window.clearTimeout(id);
  }, [playing, stage]);

  const pick = (k: number) => {
    setPlaying(false);
    setStage(k);
  };
  const replay = () => {
    setStage(0);
    setPlaying(true);
  };
  const st = STAGES[stage];

  return (
    <section ref={ref} className={s.sec} aria-labelledby="v7-think">
      <div className={btv.wrap}>
        <EnHead id="v7-think-en">HOW I THINK</EnHead>
        <div className={s.thinkGrid}>
          <div className={s.thinkText}>
            <h2 id="v7-think" className={s.thinkIntro}>
              לכל החלטה קריאטיבית טובה יש סיבה אסטרטגית. ככה אני מגיעה לשם:
            </h2>
            <div className={s.stepsRow} lang="en" dir="ltr">
            <div
              className={s.steps}
              role="tablist"
              aria-label="ארבעה שלבים"
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                const n = (stage + (e.key === "ArrowRight" ? 1 : 3)) % 4;
                pick(n);
                document.getElementById(`step-${n}`)?.focus();
              }}
            >
              {STAGES.map((x, k) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  id={`step-${k}`}
                  aria-selected={k === stage}
                  aria-controls="step-panel"
                  tabIndex={k === stage ? 0 : -1}
                  className={s.step}
                  onClick={() => pick(k)}
                >
                  {x[0].slice(0, 2)}
                </button>
              ))}
            </div>
              <button type="button" className={s.play} onClick={playing ? () => setPlaying(false) : replay} aria-label={playing ? "Pause" : "Replay"}>
                {playing ? "Pause" : "Replay"}
              </button>
            </div>
            <div id="step-panel" role="tabpanel" aria-labelledby={`step-${stage}`} className={s.panel} aria-live={playing ? "off" : "polite"}>
              <p className={s.panelLabel} lang="en" dir="ltr">
                {st[0]}
              </p>
              <h3 className={s.panelTitle}>{st[1]}</h3>
              <p className={s.panelBody}>{st[2]}</p>
            </div>
          </div>
          <Figure stage={stage} reduce={reduce} />
        </div>
      </div>
    </section>
  );
}

/* ═══ THEY SAY — a gallery you move yourself ═══ */
export function TheySay({ bg }: { bg: "soft" | "brand" | "neutral" }) {
  const track = useRef<HTMLDivElement>(null);
  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    // RTL: the next quote sits to the left
    el.scrollBy({ left: -dir * ((card?.offsetWidth ?? 400) + 40), behavior: "smooth" });
  };
  return (
    <section className={`${s.say} ${s["say_" + bg]}`} aria-labelledby="v7-say">
      <div className={btv.wrap}>
        <div className={s.sayHead}>
          <EnHead id="v7-say">THEY SAY</EnHead>
          <div className={s.sayNav}>
            <button type="button" onClick={() => move(-1)} aria-label="הקודם" className={s.arrowBtn}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 3 L11 8 L6 13" />
              </svg>
            </button>
            <button type="button" onClick={() => move(1)} aria-label="הבא" className={s.arrowBtn}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 3 L5 8 L10 13" />
              </svg>
            </button>
          </div>
        </div>
        <div ref={track} className={s.track} tabIndex={0} aria-label="המלצות">
          {QUOTES.map((q) => (
            <figure key={q.name} className={s.slide}>
              <blockquote>
                <p className={s.qText}>{q.text}</p>
              </blockquote>
              <figcaption className={s.qBy}>
                <span className={s.qName}>{q.name}</span>
                <span className={s.qRole}>{q.role}</span>
                {q.logo ? (
                  <img src={q.logo.src} alt={q.logo.alt} className={s.qLogo} width={q.logo.w} height={q.logo.h} loading="lazy" />
                ) : (
                  <span className={s.qLogoMissing} lang="en" dir="ltr">
                    LOGO PENDING
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
