import type { Metadata } from "next";
import Compare from "./Compare";

export const metadata: Metadata = {
  title: "Preview — v11 testimonials, two treatments",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return <Compare />;
}
