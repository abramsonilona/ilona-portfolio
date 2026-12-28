import type { Metadata } from "next";
import V5 from "./V5";

export const metadata: Metadata = {
  title: "Preview — Homepage v5 | אילונה אברמסון",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

// Arms the intro before first paint — only on the first visit of the browser session,
// and never with reduced motion. Without JS the page simply shows.
const ARM = `try{document.documentElement.setAttribute('data-js','');if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('ia-intro-seen')){document.documentElement.setAttribute('data-intro','')}}catch(e){}`;

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: ARM }} />
      <V5 />
    </>
  );
}
