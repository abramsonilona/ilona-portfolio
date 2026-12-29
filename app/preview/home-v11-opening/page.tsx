import type { Metadata } from "next";
import Opening from "./Opening";

export const metadata: Metadata = {
  title: "Preview — Homepage v11, opening only | אילונה אברמסון",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

// Composition review only: the opening animation is not part of this pass.
export default function Page() {
  return (
    <>
      {/* F8: the page base matches the canvas, so no warm strip shows past the last section */}
      <style>{`html,body{background:#fdfdfb}`}</style>
      <Opening />
    </>
  );
}
