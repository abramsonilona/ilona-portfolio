import type { Metadata } from "next";
import V10 from "./V10";

export const metadata: Metadata = {
  title: "Preview — Homepage v10 | אילונה אברמסון",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

// The Behind the Visible intro stays off until the static hero is approved.
export default function Page() {
  return <V10 />;
}
