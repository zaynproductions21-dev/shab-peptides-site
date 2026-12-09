import type { Metadata } from "next";

// The page is a client component, so it cannot export metadata itself; without
// this it inherited the homepage's title and had no canonical.
export const metadata: Metadata = {
  title: "Build Your Research Protocol",
  description:
    "Answer a few questions about your research area and get matched to the peptides Premio Peptides stocks for it. For laboratory research use only.",
  alternates: { canonical: "/research-pathway" },
};

export default function ResearchPathwayLayout({ children }: { children: React.ReactNode }) {
  return children;
}
