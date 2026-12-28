"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import s from "./btv.module.css";

/* controlled acceleration, then a long confident settle — no bounce */
const SLIDE = "cubic-bezier(0.77, 0, 0.18, 1)";
const OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const LIFT = "cubic-bezier(0.7, 0, 0.84, 0)";

type Weight = "regular" | "bold";

export default function BehindTheVisible() {
  const root = useRef<HTMLDivElement>(null);
  const anims = useRef<Animation[]>([]);
  const timer = useRef<number | undefined>(undefined);
  const [weight, setWeight] = useState<Weight>("regular");
  const [slow, setSlow] = useState(false);
  const [hero, setHero] = useState<"a" | "b">("b");

  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("hero");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (v === "a" || v === "b") setHero(v);
  }, []);

  const pickHero = (v: "a" | "b") => {
    setHero(v);
    const u = new URL(window.location.href);
    u.searchParams.set("hero", v);
    window.history.replaceState(null, "", u);
  };

  const end = useCallback(() => {
    window.clearTimeout(timer.current);
    anims.current.forEach((a) => a.cancel());
    anims.current = [];
    document.documentElement.removeAttribute("data-intro");
    document.documentElement.style.overflow = "";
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

      const q = (sel: string) => Array.from(el.querySelectorAll<HTMLElement>(`[data-a="${sel}"]`));
      const t = (ms: number) => ms * k;
      const run = (els: HTMLElement[], frames: Keyframe[], o: KeyframeAnimationOptions, stagger = 0) =>
        els.forEach((n, i) =>
          anims.current.push(
            n.animate(frames, { fill: "both", ...o, delay: (o.delay as number) + t(stagger) * i, duration: o.duration }),
          ),
        );

      // FRAME 01 → 02: the cover is lifted off to the right, like a page turned in a Hebrew book
      const coverAt = t(1050);
      const coverDur = t(1150);
      run(q("cover"), [{ transform: "translateX(0)" }, { transform: "translateX(112%)" }], {
        delay: coverAt,
        duration: coverDur,
        easing: SLIDE,
      });
      // its print lags a little behind the sheet, so it reads as one physical layer
      run(q("coverInk"), [{ transform: "translateX(0)" }, { transform: "translateX(-14%)" }], {
        delay: coverAt,
        duration: coverDur,
        easing: SLIDE,
      });
      // the layer underneath was always there; it settles a few pixels as the weight comes off it
      run(q("under"), [{ transform: "translateX(-2.5%)" }, { transform: "translateX(0)" }], {
        delay: coverAt,
        duration: coverDur,
        easing: SLIDE,
      });

      // FRAME 03 → 04: the strategic terms lift out through their line masks …
      const swap = coverAt + coverDur + t(950);
      run(q("termLine"), [{ transform: "translateY(0)" }, { transform: "translateY(-108%)" }], {
        delay: swap,
        duration: t(520),
        easing: LIFT,
      }, 55);
      run(q("termLabel"), [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], {
        delay: swap,
        duration: t(380),
        easing: LIFT,
      });

      // … and the hero rises into the same lines
      const rise = swap + t(420);
      run(q("heroLine"), [{ transform: "translateY(108%)" }, { transform: "translateY(0)" }], {
        delay: rise,
        duration: t(900),
        easing: OUT,
      }, 70);
      run(q("heroChrome"), [{ opacity: 0 }, { opacity: 1 }], { delay: rise + t(420), duration: t(600), easing: OUT });

      // the lime circle never leaves: it grows into the primary action
      run(q("dot"), [{ transform: "scale(0.42)" }, { transform: "scale(1)" }], {
        delay: rise + t(260),
        duration: t(900),
        easing: OUT,
      });
      run(q("dotLabel"), [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], {
        delay: rise + t(760),
        duration: t(420),
        easing: OUT,
      });

      timer.current = window.setTimeout(end, rise + t(1300));
    },
    [end],
  );

  useEffect(() => {
    if (document.documentElement.hasAttribute("data-intro")) play(1);
    const onKey = (e: KeyboardEvent) => {
      if (document.documentElement.hasAttribute("data-intro") && (e.key === "Escape" || e.key === "Enter" || e.key === " ")) skip();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      end();
    };
  }, [play, skip, end]);

  return (
    <div ref={root} className={s.page} data-weight={weight} data-hero={hero}>
      <section className={s.stage} aria-labelledby="hero-title">
        {/* the structure: always there */}
        {hero === "a" ? (
          <div className={s.grid} aria-hidden="true">
            <div className={s.gridInner}>
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} />
              ))}
            </div>
          </div>
        ) : (
          <div className={s.gridB} aria-hidden="true" dir="ltr">
            <div className={s.gridBInner}>
              {[0, 1, 2, 3].map((i) => (
                <span key={i} />
              ))}
            </div>
          </div>
        )}

        <SiteHeader />

        {hero === "a" ? <HeroA /> : <HeroB />}

        {/* FRAME 03 — what you don't see (sits on the exposed grid, above the waiting hero) */}
        <div className={s.under} data-a="under" aria-hidden="true">
          <div className={`${s.wrap} ${s.layerGrid}`}>
            <p className={s.label} data-a="termLabel">
              WHAT YOU DON&rsquo;T SEE
            </p>
            <p className={s.terms} lang="en" dir="ltr">
              <span className={s.mask}>
                <span data-a="termLine">Research.</span>
              </span>
              <span className={s.mask}>
                <span data-a="termLine">Strategy.</span>
              </span>
              <span className={s.mask}>
                <span data-a="termLine">Language.</span>
              </span>
            </p>
          </div>
        </div>

        {/* FRAME 01 — what you see */}
        <div className={s.cover} data-a="cover" aria-hidden="true" onClick={skip}>
          <div className={`${s.wrap} ${s.layerGrid}`} data-a="coverInk">
            <p className={s.label}>WHAT YOU SEE</p>
            <p className={s.brand} lang="en" dir="ltr">
              <span className={s.the}>The</span> <span className={s.brandWord}>Brand.</span>
            </p>
          </div>
        </div>
      </section>

      <div id="work" className={s.after} />

      {/* review-only controls; not part of the design */}
      <div className={s.review} lang="en" dir="ltr" aria-label="Preview controls">
        <button type="button" onClick={() => pickHero(hero === "a" ? "b" : "a")}>
          Hero: {hero === "a" ? "A — centred" : "B — editorial"}
        </button>
        <button type="button" onClick={() => play(slow ? 1.7 : 1)}>
          Replay intro
        </button>
        <button type="button" onClick={() => setSlow((v) => !v)} aria-pressed={slow}>
          {slow ? "Slow review" : "Production pace"}
        </button>
        <button type="button" onClick={() => setWeight((w) => (w === "regular" ? "bold" : "regular"))}>
          Hebrew: {weight === "regular" ? "Regular" : "Bold"}
        </button>
      </div>
    </div>
  );
}

/* ── shared pieces ─────────────────────────────────────────── */

const SUPPORT = (
  <>
    אסטרטגיית מותג שתמקד אתכם, שפה שתבדל אתכם ומסרים שיהפכו את המורכב לפשוט{"\u00a0"}– כל מה שצריך כדי שלא יפספסו
    אתכם.
  </>
);

function Line({ children }: { children: React.ReactNode }) {
  return (
    <span className={s.mask}>
      <span data-a="heroLine">{children}</span>
    </span>
  );
}

function Talk() {
  return (
    <a href="#contact" className={s.dot} data-a="dot" lang="en" dir="ltr">
      <span className={s.dotLabel} data-a="dotLabel">
        Let&rsquo;s talk
      </span>
    </a>
  );
}

function Projects() {
  return (
    <a href="#work" className={s.projects} lang="en" dir="ltr" data-a="heroChrome">
      <span>My projects</span>
      <svg viewBox="0 0 12 16" aria-hidden="true" focusable="false">
        <path d="M6 1 V14 M1.5 9.5 L6 14 L10.5 9.5" />
      </svg>
    </a>
  );
}

/* ── hero A: the centred stack (kept for comparison) ───────── */

function HeroA() {
  return (
    <div className={s.hero} id="top">
      <div className={`${s.wrap} ${s.heroGrid}`}>
        <p className={s.positioning} lang="en" dir="ltr">
          <Line>The Other Side of Branding.</Line>
        </p>
        <h1 id="hero-title" className={s.headline}>
          <span className={s.premise}>
            <Line>אתם טובים במה שאתם עושים.</Line>
          </span>{" "}
          <span className={s.tension}>
            <Line>אבל האם הלקוחות</Line> <Line>שלכם מבינים את זה?</Line>
          </span>
        </h1>
        <p className={s.support}>
          <Line>{SUPPORT}</Line>
        </p>
        <div className={s.actions}>
          <Talk />
          <Projects />
        </div>
      </div>
    </div>
  );
}

/* ── hero B: centred headline, the two sides around it ─────── */

function HeroB() {
  return (
    <div className={s.heroB} id="top">
      <div className={`${s.wrap} ${s.bGrid}`}>
        {/* the Hebrew side opens from the right … */}
        <p className={s.bPremise} aria-hidden="true">
          <Line>אתם טובים במה שאתם עושים.</Line>
        </p>
        {/* … and the English side answers from the left */}
        <p className={s.bStatement} lang="en" dir="ltr">
          <Line>The Other Side</Line>
          <Line>of Branding.</Line>
        </p>

        <h1 id="hero-title" className={s.bHeadline}>
          <span className={s.srOnly}>אתם טובים במה שאתם עושים. </span>
          {/* two lines on wide screens, three on a phone — both break at natural pauses */}
          <span className={s.bWide}>
            <Line>אבל האם הלקוחות</Line> <Line>שלכם מבינים את זה?</Line>
          </span>
          <span className={s.bNarrow}>
            <Line>אבל האם</Line> <Line>הלקוחות שלכם</Line> <Line>מבינים את זה?</Line>
          </span>
        </h1>

        <p className={s.bSupport}>
          <Line>{SUPPORT}</Line>
        </p>
        <div className={s.bTalk}>
          <Talk />
        </div>
        <div className={s.bProjects}>
          <Projects />
        </div>

        {/* print crop marks: the trim of the visible page */}
        <span className={`${s.crop} ${s.cropTR}`} aria-hidden="true" data-a="heroChrome" />
        <span className={`${s.crop} ${s.cropTL}`} aria-hidden="true" data-a="heroChrome" />
        <span className={`${s.crop} ${s.cropBR}`} aria-hidden="true" data-a="heroChrome" />
        <span className={`${s.crop} ${s.cropBL}`} aria-hidden="true" data-a="heroChrome" />
      </div>
    </div>
  );
}

/* ── navigation ───────────────────────────────────────────── */

const NAV = [
  { label: "Services", href: undefined },
  { label: "Projects", href: undefined },
  { label: "About", href: undefined },
] as const;

export function SiteHeader({ hrefs }: { hrefs?: Partial<Record<string, string>> } = {}) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panel.current) {
        const f = Array.from(panel.current.querySelectorAll<HTMLElement>("a[href], button"));
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    const b = btn.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      b?.focus();
    };
  }, [open]);

  return (
    <header className={s.bar} data-a="heroChrome">
      <div className={s.wrap}>
        <a href="#top" className={s.logo} aria-label="אילונה אברמסון — דף הבית">
          <img src="/brand/logo-mark-name-green.svg" alt="" className={s.logoFull} width={623} height={50} />
          <img src="/brand/monogram-green.svg" alt="" className={s.logoMark} width={604} height={155} />
        </a>

        <nav className={s.nav} aria-label="ניווט ראשי" lang="en" dir="ltr">
          <ul>
            {NAV.map((n) => (
              <li key={n.label}>
                {hrefs?.[n.label] ? (
                  <a href={hrefs[n.label]} className={s.navItem}>
                    {n.label}
                  </a>
                ) : (
                  <span className={s.navItem} aria-disabled="true">
                    {n.label}
                  </span>
                )}
              </li>
            ))}
            <li>
              <a href="#contact" className={`${s.navItem} ${s.navTalk}`}>
                Let&rsquo;s talk
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={btn}
          type="button"
          className={s.menuBtn}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
          lang="en"
        >
          <span>Menu</span>
          <svg viewBox="0 0 20 10" aria-hidden="true" focusable="false">
            <path d="M0 1 H20 M0 9 H20" />
          </svg>
        </button>
      </div>

      <div
        id="site-menu"
        ref={panel}
        className={s.menu}
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="תפריט"
        hidden={!open}
      >
        <div className={s.menuTop}>
          <img src="/brand/monogram-green.svg" alt="" className={s.menuMark} width={604} height={155} />
          <button type="button" className={s.menuClose} onClick={() => setOpen(false)} lang="en">
            Close
          </button>
        </div>
        <ul className={s.menuList} lang="en" dir="ltr">
          {NAV.map((n) => (
            <li key={n.label}>
              {hrefs?.[n.label] ? (
                <a href={hrefs[n.label]} onClick={() => setOpen(false)} className={s.menuQuiet}>
                  {n.label}
                </a>
              ) : (
                <span aria-disabled="true">{n.label}</span>
              )}
            </li>
          ))}
          <li>
            <a href="#contact" onClick={() => setOpen(false)}>
              Let&rsquo;s talk
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
