import type { Metadata } from "next";

// Second step of the /research-pathway flow. Its own canonical, so it does not
// inherit the parent layout's /research-pathway one.
export const metadata: Metadata = {
  title: "Bulk & Bespoke Research Enquiry",
  alternates: { canonical: "/research-pathway/custom" },
};

export default function CustomPathwayLayout({ children }: { children: React.ReactNode }) {
  return children;
}
