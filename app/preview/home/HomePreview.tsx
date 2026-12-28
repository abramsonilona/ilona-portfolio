"use client";

import { useRef } from "react";
import { motionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import ThinkingLine from "./ThinkingLine";
import s from "./home.module.css";

const STAGES = [
  {
    label: "01 / OBSERVATION",
    title: "שואלת הרבה שאלות",
    body: "מראיינת, חוקרת, חופרת ולומדת את העסק שלכם ואת הסביבה שבה הוא פועל.",
  },
  {
    label: "02 / INSIGHT",
    title: "מחברת את הנקודות",
    body: "עושה סדר בכל המידע שאספתי, מזהה פערים, דפוסים והזדמנויות ומגיעה לתובנות שלא תמיד רואים במבט ראשון.",
  },
  {
    label: "03 / STRATEGIC DECISION",
    title: "מקבלת החלטות",
    body: "מגדירה כיוון ברור למותג על בסיס מחקר, דאטה ותובנות שעלו מהשטח.",
  },
  {
    label: "04 / CREATIVE EXPRESSION",
    title: "הופכת את הרעיון למציאות",
    body: "מתרגמת את ההחלטות האסטרטגיות לרעיונות, לשפה ולתוצרים שאפשר לעבוד איתם.",
  },
] as const;

const FULL = motionValue(1);

/* the brand loop, as a single drawable stroke */
function Flourish({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 680" className={className} aria-hidden="true" focusable="false">
      <path
        pathLength={1}
        d="M100 640 C170 604 236 540 246 420 C256 300 232 122 160 46 C120 6 50 12 30 112 C14 222 110 384 246 410 C320 424 382 400 420 350 C450 300 470 162 402 150 C350 144 350 262 420 346 C452 376 492 386 536 380"
      />
    </svg>
  );
}

function Stage({ i, reduce }: { i: number; reduce: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "start 0.45"] });
  const local = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  // this stage's own scroll progress, placed on its quarter of the shared timeline
  const mapped = useTransform(local, (v) => (i + v) / 4);
  const stage = STAGES[i];
  return (
    <li ref={ref} className={s.stage}>
      <ThinkingLine
        className={s.stageLine}
        quarter={i as 0 | 1 | 2 | 3}
        progress={reduce ? FULL : mapped}
      />
      <p className={s.stageLabel} lang="en" dir="ltr">
        {stage.label}
      </p>
      <h3 className={s.stageTitle}>{stage.title}</h3>
      <p className={s.stageBody}>{stage.body}</p>
    </li>
  );
}

export default function HomePreview() {
  const reduce = useReducedMotion() ?? false;
  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ["start 0.9", "end 0.6"] });
  const band = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.5 });

  return (
    <div className={s.page}>
      <header className={s.bar}>
        <div className={s.wrap}>
          <a href="#top" className={s.logo} aria-label="אילונה אברמסון — דף הבית">
            <img src="/brand/logo-mark-name-green.svg" alt="" className={s.logoFull} width={623} height={50} />
            <img src="/brand/monogram-green.svg" alt="" className={s.logoMark} width={604} height={155} />
          </a>
          <a href="#contact" className={s.barLink} lang="en" dir="ltr">
            Let&rsquo;s talk
          </a>
        </div>
      </header>

      <div id="top">
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={`${s.wrap} ${s.heroGrid}`}>
            <p className={s.signature} lang="en" dir="ltr">
              <span>The Other Side of Branding.</span>
              <Flourish className={s.flourish} />
            </p>

            <h1 id="hero-title" className={s.headline}>
              <span className={s.hLine}>אתם טובים במה שאתם עושים.</span>{" "}
              <span className={s.hLine}>אבל האם הלקוחות שלכם</span>{" "}
              <span className={s.hLine}>
                <mark className={s.mark}>מבינים את זה</mark>?
              </span>
            </h1>

            <p className={s.lede}>
              אסטרטגיית מותג שתמקד אתכם, שפה שתבדל אתכם ומסרים שיהפכו את המורכב לפשוט – כל מה שצריך כדי שלא
              יפספסו אתכם.
            </p>

            <div className={s.actions}>
              <a href="#contact" className={s.btn} lang="en" dir="ltr">
                Let&rsquo;s talk
              </a>
              <a href="#work" className={s.textLink} lang="en" dir="ltr">
                My projects
              </a>
            </div>
          </div>
        </section>

        <section className={s.think} aria-labelledby="think-title">
          <div className={s.wrap}>
            <div className={s.thinkHead}>
              <p className={s.thinkLabel} lang="en" dir="ltr">
                HOW I THINK
              </p>
              <h2 id="think-title" className={s.thinkTitle}>
                לכל החלטה קריאטיבית טובה יש סיבה אסטרטגית. ככה אני מגיעה לשם:
              </h2>
            </div>

            <div ref={bandRef} className={s.band}>
              <ThinkingLine className={s.bandLine} progress={reduce ? FULL : band} />
            </div>

            <ol className={s.stages}>
              {STAGES.map((_, i) => (
                <Stage key={i} i={i} reduce={reduce} />
              ))}
            </ol>
          </div>
        </section>

        <div id="work" className={s.after} />
      </div>
    </div>
  );
}
