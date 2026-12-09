// The hero figure: a certificate of analysis assembling against a vial.
//
// WHAT IT CLAIMS, AND WHY THAT IS ALL IT CLAIMS
// The sequence ends with one accent line drawn from the certificate's batch
// field to the label on the vial. That line is the entire argument: the
// paperwork belongs to THIS container, not to the product line. It is a claim
// Premio can stand behind — /quality and terms §7 both already make it in
// words — and the drawing makes it without a single figure.
//
// Deliberately absent, each for a reason:
//   · No batch code. src/data/batches.ts holds two sample records whose CoA
//     PDFs 404 in production; printing any code here would invent the thing
//     commit f99e5b4 removed. The batch FIELD is drawn, outlined in accent,
//     and left empty — the relationship is true, a value would not be.
//   · No purity number, and nothing counting up to one. The site says "99%+",
//     a floor; an animated decimal would be a measurement of a batch nobody
//     measured.
//   · No chromatogram. ChromatogramFigure survives on /quality only because
//     three disclaimers sit around it — an "illustrative" figcaption, an
//     annotation naming no compound or batch, and a paragraph saying it is a
//     drawing. A wordless trace above the fold, beside "99%+ Purity", reads as
//     this batch's trace at that purity. Reusing the code would not import the
//     disclaimers.
//   · No seal, rosette, shield or ISO roundel. Premio holds no accreditation;
//     /compliance says so outright. The lab's accreditation is the lab's.
//   · No needle, dose dial, graduations, plunger or droplet. A vial that
//     actuates is a vial being used, and these are research-use-only goods.
//
// The object is a VIAL because the catalogue says so: of the 30 products on
// the live PublishOS feed, 23 are "Lyophilised powder" and 7 are pens. The
// powder is drawn as a flat tinted cake in the base — not a liquid, not lit.
//
// Colour comes from Tailwind fill-*/stroke-* utilities, never from
// var(--color-editorial-*) in an attribute: globals.css declares the palette
// in `@theme inline`, which inlines values into utilities and does NOT emit
// most of them as :root variables. --color-editorial-surface, -green, -warm
// and -field do not exist as variables, so a var() fill resolves to nothing.
//
// Type is inherited, not set. <text> picks up Inter from body. Playfair is the
// brand's speaking voice and must never appear inside the figure — a document
// does not speak; a serif here turns it into a poster of a certificate.
//
// The staging lives in globals.css under "HERO FIGURE", including the waiver
// for animating in the hero at all.

const ROWS = [
  { label: "Purity (HPLC)", y: 120 },
  { label: "Identity (MS)", y: 156 },
  { label: "Appearance", y: 192 },
] as const;

export default function CertificateFigure() {
  return (
    <svg
      viewBox="0 0 560 420"
      className="w-full h-auto"
      role="img"
      aria-labelledby="pm-fig-title pm-fig-desc"
    >
      <title id="pm-fig-title">
        A certificate of analysis beside a vial of lyophilised peptide
      </title>
      <desc id="pm-fig-desc">
        A drawn certificate listing purity, identity and appearance as tested,
        with a line linking its batch field to the label on the vial it was
        issued for.
      </desc>

      {/* ── the certificate ─────────────────────────────────────────── */}
      <g className="pm-fig-sheet">
        <rect
          x="84" y="30" width="262" height="348" rx="2"
          className="fill-white stroke-editorial-border"
          strokeWidth="1.5"
        />
        <text
          x="110" y="64"
          className="fill-editorial-text"
          fontSize="11" fontWeight="600" letterSpacing="1.1"
        >
          CERTIFICATE OF ANALYSIS
        </text>
        <line
          x1="110" y1="78" x2="320" y2="78"
          className="stroke-editorial-text" strokeWidth="2"
        />

        {/* the three tests, ticked. No values — TEST_BATTERY in
            verification.ts says these are run on every batch, which is a
            claim about process, not about a result. */}
        {ROWS.map((row, i) => (
          <g key={row.label} className={`pm-fig-row pm-fig-row-${i + 1}`}>
            <text
              x="110" y={row.y}
              className="fill-editorial-muted"
              fontSize="10"
            >
              {row.label}
            </text>
            <path
              d={`M298 ${row.y - 4} l4 4 l7 -8`}
              className="stroke-editorial-accent"
              fill="none" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"
            />
            <line
              x1="110" y1={row.y + 12} x2="320" y2={row.y + 12}
              className="stroke-editorial-border" strokeWidth="1"
            />
          </g>
        ))}

        {/* the batch field, outlined and empty — see the header comment */}
        <text x="110" y="238" className="fill-editorial-muted" fontSize="10">
          Batch
        </text>
        <rect
          x="238" y="227" width="82" height="16" rx="3"
          className="pm-fig-field stroke-editorial-accent"
          fill="none" strokeWidth="1.5"
        />
        <line
          x1="110" y1="250" x2="320" y2="250"
          className="stroke-editorial-border" strokeWidth="1"
        />

        {/* the rest of the document, as rule lines only */}
        <g className="stroke-editorial-text" strokeWidth="1" opacity="0.18">
          <line x1="110" y1="278" x2="320" y2="278" />
          <line x1="110" y1="298" x2="286" y2="298" />
          <line x1="110" y1="318" x2="320" y2="318" />
          <line x1="110" y1="338" x2="254" y2="338" />
        </g>
      </g>

      {/* ── the vial ────────────────────────────────────────────────── */}
      <g className="pm-fig-vial">
        {/* Crimp cap, narrow neck, then body. Proportioned ~1:2.2 so it reads
            as a vial rather than a jar: the first draft was 1:1.87 with a cap
            nearly as wide as the body, and read as a squat bottle. */}
        <rect
          x="412" y="170" width="44" height="16" rx="2"
          className="fill-white stroke-editorial-border" strokeWidth="1.5"
        />
        <rect
          x="424" y="184" width="20" height="24"
          className="fill-white stroke-editorial-border" strokeWidth="1.5"
        />
        <rect
          x="396" y="206" width="76" height="166" rx="6"
          className="fill-white stroke-editorial-border" strokeWidth="1.5"
        />

        {/* The lyophilised cake: a solid plug sitting ON the base, inset from
            the walls, with a flat defined top edge. Drawn this way on purpose
            — filled to the walls it reads as a liquid fill line, and these are
            powders. Not lit, no meniscus, no droplet. */}
        <rect
          x="406" y="344" width="56" height="22" rx="1"
          className="fill-editorial-accent" opacity="0.14"
        />
        <line
          x1="406" y1="344" x2="462" y2="344"
          className="stroke-editorial-accent" strokeWidth="1.25"
        />

        {/* the label. Compound deliberately unnamed — one figure should not
            favour one of thirty products. */}
        <rect
          x="404" y="240" width="60" height="52" rx="2"
          className="fill-white stroke-editorial-border" strokeWidth="1.5"
        />
        <g className="stroke-editorial-text" strokeWidth="1" opacity="0.28">
          <line x1="412" y1="260" x2="452" y2="260" />
          <line x1="412" y1="274" x2="442" y2="274" />
        </g>
      </g>

      {/* ── the link: the whole point of the figure ─────────────────── */}
      {/* pathLength normalises the dash length to 100 so the draw needs no
          JavaScript measurement — the same trick .pm-trace uses. */}
      <path
        d="M320 235 H362 V266 H404"
        pathLength={100}
        className="pm-fig-link stroke-editorial-accent"
        fill="none" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round"
      />
      <g className="pm-fig-dot fill-editorial-accent">
        <circle cx="320" cy="235" r="3" />
        <circle cx="404" cy="266" r="3" />
      </g>
    </svg>
  );
}
