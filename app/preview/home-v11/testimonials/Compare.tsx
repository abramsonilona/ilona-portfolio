"use client";

import btv from "../../home/btv.module.css";
import s8 from "../../home-v8/v8.module.css";
import { SayA, SayB } from "../Testimonials";
import s from "../v11.module.css";

/* Review page only: the two testimonial treatments, and the two headings, one after another. */
export default function Compare() {
  const rows = [
    { k: "a", t: "A — Editorial quote · heading: Don’t take my word for it.", C: <SayA head="dont" idp="ca" /> },
    { k: "b", t: "B — Client index · heading: Don’t take my word for it.", C: <SayB head="dont" idp="cb" /> },
    { k: "a2", t: "A — Editorial quote · heading: THEY SAY (current)", C: <SayA head="they" idp="ca2" /> },
  ];
  return (
    <div className={`${btv.page} ${s8.page} ${s.page}`}>
      <h1 className={s.srOnly}>Testimonial treatments for review</h1>
      {rows.map((r) => (
        <div key={r.k} id={`say-${r.k}`} className={s.cmpRow}>
          <div className={s.grid}>
            <p className={s.cmpLabel} lang="en" dir="ltr">
              {r.t}
            </p>
          </div>
          {r.C}
        </div>
      ))}
    </div>
  );
}
