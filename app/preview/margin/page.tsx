import type { Metadata } from "next";
import HomePreview from "./HomePreview";

export const metadata: Metadata = {
  title: "Preview — The Margin (archived) | אילונה אברמסון",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function MarginPreviewPage() {
  return <HomePreview />;
}
