import type { Metadata } from "next";
import V9 from "./V9";

export const metadata: Metadata = {
  title: "Preview — Homepage v9 | אילונה אברמסון",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

// The Behind the Visible intro is intentionally off until the new static hero is approved.
export default function Page() {
  return <V9 />;
}
