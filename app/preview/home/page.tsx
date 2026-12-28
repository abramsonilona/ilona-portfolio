import type { Metadata } from "next";
import HomePreview from "./HomePreview";

export const metadata: Metadata = {
  title: "Preview — Home | אילונה אברמסון",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function HomePreviewPage() {
  return <HomePreview />;
}
