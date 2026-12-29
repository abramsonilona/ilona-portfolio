"use client";

import btv from "../../home/btv.module.css";
import s8 from "../../home-v8/v8.module.css";
import { ServicesA, ServicesB, ServicesC } from "../Services";
import s from "../v10.module.css";

/* Review page only: the three service treatments one after another, each under the same heading as on the homepage. */
const ROWS = [
  { k: "a", t: "A — The Signature Quadrant", C: ServicesA },
  { k: "b", t: "B — The Territory Map (hover, tap or tab into a territory)", C: ServicesB },
  { k: "c", t: "C — The Editorial Composition", C: ServicesC },
];

export default function Compare() {
  return (
    <div className={`${btv.page} ${s8.page} ${s.page}`}>
      {ROWS.map(({ k, t, C }) => (
        <section key={k} className={s.svcSec} id={`svc-${k}`} aria-labelledby={`cmp-${k}`}>
          <div className={s.grid}>
            <p className={s.cmpLabel} lang="en" dir="ltr">
              {t}
            </p>
            <h2 id={`cmp-${k}`} className={s.svcHead} lang="en" dir="ltr">
              WHAT DO YOU NEED <span className={s.voice}>RIGHT NOW?</span>
            </h2>
            <div className={s.svcBody}>
              <C idPrefix={`cmp-${k}`} />
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
