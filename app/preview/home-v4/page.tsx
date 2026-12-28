import type { Metadata } from "next";
import V4 from "./V4";

export const metadata: Metadata = {
  title: "Preview — Behind the Visible v4 | אילונה אברמסון",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

// Arms the intro before first paint — only on the first visit of the browser session,
// and never with reduced motion. Without JS the page simply shows.
const ARM = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('ia-intro-seen')){document.documentElement.setAttribute('data-intro','')}}catch(e){}`;

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: ARM }} />
      <V4 />
    </>
  );
}
