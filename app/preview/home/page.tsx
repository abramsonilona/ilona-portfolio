import type { Metadata } from "next";
import BehindTheVisible from "./BehindTheVisible";

export const metadata: Metadata = {
  title: "Preview — Behind the Visible | אילונה אברמסון",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

// Arms the intro before first paint, so the hero never flashes before the cover.
// Without JS, or with reduced motion, the hero simply shows.
const ARM = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.setAttribute('data-intro','')}}catch(e){}`;

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: ARM }} />
      <BehindTheVisible />
    </>
  );
}
