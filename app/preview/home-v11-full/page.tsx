import type { Metadata } from "next";
import Full from "./Full";

export const metadata: Metadata = {
  title: "Preview — Homepage v11, full | אילונה אברמסון",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

// The approved opening followed by the rest of V11. The opening animation is not part of this pass.
export default function Page() {
  return (
    <>
      <style>{`html,body{background:#fdfdfb}`}</style>
      <Full />
    </>
  );
}
