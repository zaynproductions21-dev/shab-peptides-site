import type { Metadata } from "next";

// Second step of the /research-pathway flow. Its own canonical, so it does not
// inherit the parent layout's /research-pathway one.
export const metadata: Metadata = {
  // The parent layout sets a plain title, which clears the root template for this child, so name the brand here.
  title: { absolute: "Bulk & Bespoke Research Enquiry | Premio Peptides" },
  alternates: { canonical: "/research-pathway/custom" },
};

export default function CustomPathwayLayout({ children }: { children: React.ReactNode }) {
  return children;
}
