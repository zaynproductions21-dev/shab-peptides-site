import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import Script from "next/script";
import RevealController from "@/components/RevealController";
import { Analytics } from "@vercel/analytics/next";
import CartProvider from "@/components/CartProvider";
import Analytics2 from "@/components/Analytics";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://premiopeptides.co.uk"),
  title: {
    default: "Best Peptide Supplier UK | Research Grade | Premio Peptides",
    template: "%s | Premio Peptides",
  },
  description:
    "UK's fastest research peptide supplier. Order by 2pm, ships today. Third-party tested compounds with certificates of analysis. 99%+ purity verified.",
  keywords: [
    "research peptides UK",
    "peptide supplier",
    "buy peptides UK",
    "BPC-157 UK",
    "TB-500 UK",
    "GHK-Cu UK",
    "metabolic research compounds",
    "high purity peptides",
    "Premio Peptides",
  ],
  openGraph: {
    title: "Best Peptide Supplier UK | Research Grade | Premio Peptides",
    description:
      "UK's fastest research peptide supplier. Third-party tested compounds with certificates of analysis and same-day dispatch.",
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: "Premio Peptides",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Peptide Supplier UK | Research Grade | Premio Peptides",
    description: "UK's fastest research peptide supplier. 99%+ purity. Same-day dispatch.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
            {/* Reveal gate. Adds the class that the hidden-state CSS keys on,
            but only after confirming IntersectionObserver exists and reduced
            motion is not requested — if this never runs, nothing is ever
            hidden. It must execute before first paint, hence an inline script
            rather than anything deferred. The observer itself lives in
            <RevealController /> so it re-arms on client-side navigation. */}
      <Script
        id="pm-reveal"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(){try{
if(!('IntersectionObserver' in window))return;
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.documentElement.classList.add('pm-reveal');
}catch(e){}})();`,
        }}
      />
      {/* First-touch attribution — captures referrer + UTMs + AI-engine on the
          very first page view of a session (sessionStorage, no cookie, no PECR
          consent needed) so the order record can later say where it came from.
          Matches src/lib/attribution.ts; kept as its own inline script so it
          runs before any React hydration can navigate away. */}
      <Script
        id="pp-attribution"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `!function(){try{var K="pp_attribution_v1";if(sessionStorage.getItem(K))return;var p=new URLSearchParams(location.search),r=document.referrer||"",H=[[/(^|\\.)chatgpt\\.com$/i,"ChatGPT"],[/(^|\\.)chat\\.openai\\.com$/i,"ChatGPT"],[/(^|\\.)openai\\.com$/i,"ChatGPT"],[/(^|\\.)perplexity\\.ai$/i,"Perplexity"],[/(^|\\.)gemini\\.google\\.com$/i,"Gemini"],[/(^|\\.)copilot\\.microsoft\\.com$/i,"Copilot"],[/(^|\\.)claude\\.ai$/i,"Claude"],[/(^|\\.)meta\\.ai$/i,"Meta AI"],[/(^|\\.)you\\.com$/i,"You.com"],[/(^|\\.)grok\\.com$/i,"Grok"]],P=[[/chatgpt|openai/i,"ChatGPT"],[/perplexity/i,"Perplexity"],[/gemini|bard/i,"Gemini"],[/copilot/i,"Copilot"],[/claude|anthropic/i,"Claude"],[/grok/i,"Grok"]],e=null,i;for(i=0;i<3&&!e;i++){var k=["utm_source","ref","source"][i],v=p.get(k);if(v){for(var j=0;j<P.length;j++)if(P[j][0].test(v)){e=P[j][1];break}}}if(!e&&r){try{var h=new URL(r).hostname;for(var n=0;n<H.length;n++)if(H[n][0].test(h)){e=H[n][1];break}}catch(x){}}sessionStorage.setItem(K,JSON.stringify({referrer:r||void 0,utmSource:p.get("utm_source")||void 0,utmMedium:p.get("utm_medium")||void 0,utmCampaign:p.get("utm_campaign")||void 0,utmTerm:p.get("utm_term")||void 0,utmContent:p.get("utm_content")||void 0,landingPath:location.pathname+(location.search||""),landingAt:new Date().toISOString(),aiEngine:e}));}catch(x){}}();`,
        }}
      />
      <RevealController />
        {/* Google Consent Mode v2 defaults — DENIED, before anything else runs.
            The GTM container itself is no longer injected here: it is loaded by
            components/Analytics.tsx only after an explicit accept. This script
            is the second layer, so that any tag which does reach the page is
            already forbidden from writing storage, and so that a tag firing in
            the gap before our 'update' lands is denied rather than granted.

            wait_for_update holds tags briefly so a returning visitor's stored
            'accepted' can be applied before anything decides to drop out.

            functionality_storage and security_storage stay granted: they are
            strictly necessary and consent is not required for them.

            The <noscript> iframe that used to sit here has been removed. With
            JavaScript off there is no way to ask for or record consent, so an
            unconditional tracking iframe could never be justified — it was the
            one path that fired for every visitor regardless of choice. */}
        <Script
          id="consent-defaults"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',personalization_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Premio Peptides",
              url: "https://premiopeptides.co.uk",
              description: "UK research-grade peptide supplier. 99%+ purity, same-day dispatch, third-party CoA.",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://premiopeptides.co.uk/compounds?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <CartProvider>
          {children}
        </CartProvider>
        <Analytics />
        <Analytics2 />
        {/*
            AI-engine referral beacon. Reports which assistant sent a visit to
            publishos /api/ai-referral. Stores NOTHING on the device - no cookie, no
            localStorage, no sessionStorage - so it carries no PECR consent duty. The
            reload guard reads Navigation Timing rather than writing a flag.
            Source of truth: publishos public/ai-referral.js. */}
        <script
          id="ai-referral"
          dangerouslySetInnerHTML={{ __html: `!function(){var C="cl_mo71hxje",E="https://www.publishos.co.uk/api/ai-referral",H=[[/(^|\.)chatgpt\.com$/i,"ChatGPT"],[/(^|\.)chat\.openai\.com$/i,"ChatGPT"],[/(^|\.)openai\.com$/i,"ChatGPT"],[/(^|\.)perplexity\.ai$/i,"Perplexity"],[/(^|\.)gemini\.google\.com$/i,"Gemini"],[/(^|\.)copilot\.microsoft\.com$/i,"Copilot"],[/(^|\.)claude\.ai$/i,"Claude"],[/(^|\.)meta\.ai$/i,"Meta AI"],[/(^|\.)you\.com$/i,"You.com"],[/(^|\.)grok\.com$/i,"Grok"]],P=[[/chatgpt|openai/i,"ChatGPT"],[/perplexity/i,"Perplexity"],[/gemini|bard/i,"Gemini"],[/copilot/i,"Copilot"],[/claude|anthropic/i,"Claude"],[/grok/i,"Grok"]];function d(){try{var p=new URLSearchParams(location.search),k=["utm_source","ref","source"];for(var i=0;i<k.length;i++){var v=p.get(k[i]);if(v)for(var j=0;j<P.length;j++)if(P[j][0].test(v))return P[j][1]}}catch(e){}if(document.referrer)try{var h=new URL(document.referrer).hostname;for(var n=0;n<H.length;n++)if(H[n][0].test(h))return H[n][1]}catch(e){}return null}function f(){try{var n=performance.getEntriesByType("navigation")[0];if(n&&n.type)return n.type==="navigate"}catch(e){}return true}function s(g){try{fetch(E,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({clientId:C,url:location.origin+location.pathname+location.search,referrer:document.referrer||""}),keepalive:!0,mode:"cors"})["catch"](function(){})}catch(e){}}var g=d();if(!g)return;window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:"ai_referral",ai_engine:g,ai_landing_path:location.pathname});if(f())s(g);}();` }}
        />
      </body>
    </html>
  );
}
