import type { Metadata } from "next";
import Compare from "./Compare";

export const metadata: Metadata = {
  title: "Preview — v10 services, three explorations",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return <Compare />;
}
