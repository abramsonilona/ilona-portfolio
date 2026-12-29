import type { Metadata } from "next";
import V11 from "./V11";

export const metadata: Metadata = {
  title: "Preview — Homepage v11 | אילונה אברמסון",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

// Behind the Visible plays once per browser session, never with reduced motion; without JS the page simply shows.
const ARM = `try{document.documentElement.setAttribute('data-js','');if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('ia-intro-seen')){document.documentElement.setAttribute('data-intro','')}}catch(e){}`;

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: ARM }} />
      {/* the hidden-work words use a face nothing above the fold loads; fetch it early so the line never blanks */}
      <link rel="preload" href="/fonts/HelveticaNeueMedium.otf" as="font" type="font/otf" crossOrigin="anonymous" />
      <V11 />
    </>
  );
}
