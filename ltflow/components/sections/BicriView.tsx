"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionRenderer from "@/components/SectionRenderer";
import { SOLUTION_THEME } from "@/utils/solutionTheme";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  Layers,
  Database,
  Store,
  Scale,
  FileCheck,
  Activity,
  Coins,
  AlertTriangle,
  ChevronDown,
  Search,
  Network,
  Truck,
  Tractor,
  BarChart3,
  Workflow,
  Globe,
  Check,
  Share2,
  LucideIcon,
} from "lucide-react";

interface BicriViewProps {
  solution: any;
}

type ReportTabKey = "retailer" | "distributor" | "summary";

const BASE_IMG_URL = process.env.NEXT_PUBLIC_STRAPI_IMG_URL || "https://cms.ltflow.com";

function toUrl(url: string | null | undefined): string {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${BASE_IMG_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

function sanitize(str: string | null | undefined): string {
  if (!str) return "";
  return str
    .replace(/\ufffd/g, "–")
    .replace(/â€“/g, "–")
    .replace(/â€”/g, "—")
    .replace(/â€™/g, "'")
    .replace(/â€œ/g, '"')
    .replace(/â€/g, '"')
    .replace(/48 weeks/g, "4–8 weeks")
    .replace(/vsDirect/g, "vs Direct")
    .trim();
}

/**
 * Renders inline markdown bold formatting (e.g. "**BICRI Score?**") with brand secondary highlight
 */
function renderMarkdownTitle(title: string) {
  if (!title) return null;
  const parts = title.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      const text = part.slice(2, -2);
      return <span key={index}>{text}</span>;
    }
    return <span key={index}>{part}</span>;
  });
}

/**
 * Parses markdown overview content from Strapi (e.g., image + evaluation headings)
 */
function parseOverviewContent(rawContent: string | null | undefined) {
  if (!rawContent || !rawContent.trim()) return null;

  const imgRegex = /!\[([^\]]*)\]\(([^)]+)\)/;
  const imgMatch = rawContent.match(imgRegex);
  const imageUrl = imgMatch ? toUrl(imgMatch[2]) : null;
  const imageAlt = imgMatch ? imgMatch[1] : "BICRI Credit Evaluation Overview";

  const textWithoutImg = rawContent.replace(imgRegex, "").trim();
  const points: { title: string; desc: string }[] = [];

  const blocks = textWithoutImg.split(/####\s+/);
  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;
    const colonIdx = trimmed.indexOf(":");
    if (colonIdx !== -1) {
      const title = sanitize(trimmed.slice(0, colonIdx));
      const desc = sanitize(trimmed.slice(colonIdx + 1).replace(/^[\s\n:]+/, ""));
      if (title && desc) {
        points.push({ title, desc });
      }
    } else {
      const lines = trimmed.split("\n").map((l) => l.trim()).filter(Boolean);
      if (lines.length > 0) {
        const title = sanitize(lines[0]);
        const desc = sanitize(lines.slice(1).join(" "));
        if (title) points.push({ title, desc });
      }
    }
  }

  return { imageUrl, imageAlt, points };
}

/**
 * Contextual icon mapper for Strapi collection cards
 */
function getCollectionCardIcon(title: string): LucideIcon {
  const t = (title || "").toLowerCase();
  if (t.includes("retailer")) return Store;
  if (t.includes("distributor")) return Truck;
  if (t.includes("supply-chain") || t.includes("supply chain")) return Layers;
  if (t.includes("embedded")) return Zap;
  if (t.includes("agri")) return Tractor;
  if (t.includes("working capital") || t.includes("trade credit")) return Coins;
  if (t.includes("broader") || t.includes("assessment")) return Activity;
  if (t.includes("msme")) return BarChart3;
  if (t.includes("recommendation") || t.includes("limit")) return CheckCircle2;
  if (t.includes("report") || t.includes("structured")) return FileCheck;
  if (t.includes("configurable") || t.includes("journey")) return Workflow;
  if (t.includes("ecosystem")) return Network;
  return Globe;
}

const INTELLIGENCE_LAYERS: {
  num: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}[] = [
  {
    num: "01",
    title: "Financial intelligence",
    desc: "GST analysis, banking trends, cash-flow behaviour, revenue consistency and working-capital cycles.",
    icon: BarChart3,
    position: "top-left",
  },
  {
    num: "02",
    title: "Trade intelligence",
    desc: "Distributor relationships, purchases, invoice cycles, repayment behaviour and business continuity.",
    icon: Share2,
    position: "top-right",
  },
  {
    num: "03",
    title: "Alternate data intelligence",
    desc: "Eligible POS, commerce, location, utility and payment signals—where authorised.",
    icon: Database,
    position: "bottom-left",
  },
  {
    num: "04",
    title: "AI risk prediction",
    desc: "Risk segmentation, sustainability indicators, potential delinquency signals and early warnings.",
    icon: ShieldCheck,
    position: "bottom-right",
  },
];

const SIGNATURE_REPORTS: Record<
  ReportTabKey,
  {
    tabLabel: string;
    eyebrow: string;
    heading: string;
    entity: string;
    status: string;
    scoreLabel: string;
    scoreValue: string;
    scoreSegments: number;
    scoreCaption: string;
    scoreTag: string;
    metricOneLabel: string;
    metricOneValue: string;
    metricOneSub: string;
    metricTwoLabel: string;
    metricTwoValue: string;
    metricTwoSub: string;
    trendLabel: string;
    trendValue: string;
    sparklinePoints: string;
    signals: { text: string; ok: boolean }[];
    limitLabel: string;
    limitValue: string;
    limitNote: string;
    highlightsTitle: string;
    highlights: string[];
  }
> = {
  retailer: {
    tabLabel: "Retailer Report",
    eyebrow: "RETAILER REPORT",
    heading: "Retailer credit intelligence",
    entity: "Shree Ganesh General Store • BCR-240816",
    status: "Assessment complete",
    scoreLabel: "ILLUSTRATIVE SCORE",
    scoreValue: "Strong",
    scoreSegments: 4,
    scoreCaption: "Assessment category",
    scoreTag: "Lower observed risk",
    metricOneLabel: "BUSINESS VINTAGE",
    metricOneValue: "8 years",
    metricOneSub: "Established retailer",
    metricTwoLabel: "TRADE RELATIONSHIPS",
    metricTwoValue: "6 active",
    metricTwoSub: "Consistent purchases",
    trendLabel: "REVENUE CONSISTENCY",
    trendValue: "Stable trend",
    sparklinePoints: "4,32 34,27 64,23 94,18 124,20 154,12 184,7",
    signals: [
      { text: "Consistent purchase cycle", ok: true },
      { text: "Stable banking activity", ok: true },
      { text: "GST history requires review", ok: false },
    ],
    limitLabel: "ILLUSTRATIVE RECOMMENDED LIMIT",
    limitValue: "₹ 4,50,000",
    limitNote: "Demonstration only. Actual output depends on the configured model and assessment policy.",
    highlightsTitle: "Structured for review—not just display.",
    highlights: [
      "Business profile and vintage",
      "Financial and cash-flow patterns",
      "Trade relationship indicators",
      "Sample insights and review flags",
      "Configured limit recommendation",
    ],
  },
  distributor: {
    tabLabel: "Distributor Report",
    eyebrow: "DISTRIBUTOR REPORT",
    heading: "Channel partner trade intelligence",
    entity: "Mahalaxmi Agro & FMCG Distributors • BCR-241104",
    status: "Assessment complete",
    scoreLabel: "ILLUSTRATIVE SCORE",
    scoreValue: "High Stability",
    scoreSegments: 5,
    scoreCaption: "Trade-credit tier",
    scoreTag: "Strong distributor discipline",
    metricOneLabel: "RETAILER NETWORK",
    metricOneValue: "142 outlets",
    metricOneSub: "Active regional coverage",
    metricTwoLabel: "INVOICE SETTLEMENT",
    metricTwoValue: "96.4% on-time",
    metricTwoSub: "Rolling 12-month cycle",
    trendLabel: "ORDER VELOCITY",
    trendValue: "Growing volume",
    sparklinePoints: "4,34 34,30 64,25 94,21 124,14 154,11 184,5",
    signals: [
      { text: "Zero cheque return events in 6M", ok: true },
      { text: "Verified supplier ledger match", ok: true },
      { text: "Seasonal Q3 working-capital spike", ok: false },
    ],
    limitLabel: "ILLUSTRATIVE RECOMMENDED LIMIT",
    limitValue: "₹ 18,00,000",
    limitNote: "Demonstration only. Actual output depends on the configured model and assessment policy.",
    highlightsTitle: "Distributor exposure, quantified clearly.",
    highlights: [
      "Downstream retailer ledger depth",
      "Invoice turnaround & DPD tracking",
      "Anchor supplier dependency ratio",
      "Early-warning liquidity triggers",
      "Policy-aligned exposure ceiling",
    ],
  },
  summary: {
    tabLabel: "Assessment Summary",
    eyebrow: "ASSESSMENT SUMMARY",
    heading: "Consolidated underwriting dossier",
    entity: "Portfolio Entity Overview • BCR-240992",
    status: "Ready for underwriting",
    scoreLabel: "ILLUSTRATIVE SCORE",
    scoreValue: "Moderate+",
    scoreSegments: 4,
    scoreCaption: "Composite index",
    scoreTag: "Policy check passed",
    metricOneLabel: "DATA SOURCES VERIFIED",
    metricOneValue: "4 / 4 layers",
    metricOneSub: "AA • GST • Trade • Bureau",
    metricTwoLabel: "AVG. MONTHLY INFLOW",
    metricTwoValue: "₹ 6.8 L",
    metricTwoSub: "Bank & POS verified",
    trendLabel: "CASH-FLOW COVERAGE",
    trendValue: "1.8x healthy",
    sparklinePoints: "4,28 34,26 64,21 94,22 124,15 154,13 184,9",
    signals: [
      { text: "Income & GST filings reconciled", ok: true },
      { text: "No adverse bureau flags found", ok: true },
      { text: "Secondary guarantor optional", ok: false },
    ],
    limitLabel: "ILLUSTRATIVE RECOMMENDED LIMIT",
    limitValue: "₹ 7,25,000",
    limitNote: "Demonstration only. Actual output depends on the configured model and assessment policy.",
    highlightsTitle: "Audit-ready clarity for credit committees.",
    highlights: [
      "Cross-source signal reconciliation",
      "Thin-file & bureau blended verdict",
      "Configurable policy rule outcomes",
      "Exception & review reason codes",
      "Exportable underwriting summary",
    ],
  },
};

export default function BicriView({ solution }: BicriViewProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState<string>("");
  const [activeReportTab, setActiveReportTab] = useState<ReportTabKey>("retailer");

  const sections: any[] = (solution?.sections || []).filter(
    (s: any) => s?.display_location !== "only_main"
  );
  const faqData = solution?.faq_section || {};

  // 1. Parsed Strapi Overview Content
  const overviewData = parseOverviewContent(solution?.full_content || solution?.content);

  // 2. All Strapi "solution.bicri-features" sections
  const bicriFeatureSections = sections.filter(
    (s: any) =>
      s.__component === "solution.bicri-features" ||
      String(s.title || "").toLowerCase().includes("bicri score") ||
      String(s.title || "").toLowerCase().includes("key features")
  );

  // 3. Three Perspectives Sections
  const perspectiveSections = sections.filter(
    (s: any) =>
      s.__component === "solution.feature-section" &&
      (String(s.badge || "").toLowerCase().includes("perspective") ||
        (s.features && String(s.features).toLowerCase().includes("assess more of the msme")) ||
        (s.features && String(s.features).toLowerCase().includes("trade-credit decisions")) ||
        (s.features && String(s.features).toLowerCase().includes("complete business profile")))
  );

  // 4. Collection-Cards Sections (APPLICATIONS & WHY iFLOW BICRI)
  const collectionCardSections = sections.filter(
    (s: any) => s.__component === "solution.collection-cards"
  );

  // 5. Data Ecosystem / Assessment Architecture Section
  const dataEcosystemSection = sections.find(
    (s: any) =>
      s.__component === "solution.data-ecosystem" ||
      s.__component === "solution.integrations-ecosystem" ||
      s.__component === "solution.bnpl-workflow-section" ||
      String(s.title || "").toLowerCase().includes("assessment workflow") ||
      String(s.title || "").toLowerCase().includes("business data")
  );

  // 6. Remaining custom sections from Strapi
  const otherSections = sections.filter(
    (s: any) =>
      !bicriFeatureSections.includes(s) &&
      !perspectiveSections.includes(s) &&
      !collectionCardSections.includes(s) &&
      s !== dataEcosystemSection
  );

  // Strapi FAQs
  const faqTitle = sanitize(faqData.title) || "You Ask. We Answer!";
  const dynamicFaqs: any[] = faqData.faqs || [];

  const filteredFaqs = dynamicFaqs.filter((f: any) => {
    if (!faqSearch.trim()) return true;
    const q = (f.question || "").toLowerCase();
    const a = (f.answer || "").toLowerCase();
    const query = faqSearch.toLowerCase();
    return q.includes(query) || a.includes(query);
  });

  const activeReport = SIGNATURE_REPORTS[activeReportTab];
  const leftLayers = INTELLIGENCE_LAYERS.filter((l) => l.position.endsWith("left"));
  const rightLayers = INTELLIGENCE_LAYERS.filter((l) => l.position.endsWith("right"));

  // Dynamic SEO Structured Data Schema (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "iFLOW BICRI - Business Indicator for Credit Rating",
        "applicationCategory": "FinanceApplication",
        "operatingSystem": "Cloud-Native (AWS, Azure, Sovereign Indian Cloud)",
        "description":
          solution?.meta_description ||
          solution?.description ||
          "AI-driven commercial credit intelligence platform evaluating MSMEs and retailers through Account Aggregator cash-flow telemetry, GST triangulation, trade credit velocity, and multi-bureau synthesis.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "INR",
        },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://iflow.co.in",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Solutions",
            "item": "https://iflow.co.in/solutions",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "BICRI Credit Rating",
            "item": "https://iflow.co.in/solutions/bicri",
          },
        ],
      },
      ...(dynamicFaqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "mainEntity": dynamicFaqs.map((faq: any) => ({
                "@type": "Question",
                "name": sanitize(faq.question),
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": sanitize(faq.answer),
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div
      className="relative w-full bg-white text-[#0a1f44] antialiased selection:bg-purple-100 selection:text-[#3B1259]"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      {/* Dynamic Google Rich Results Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: THE ASSESSMENT GAP (Bureau Score vs Broader Context)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="assessment-gap"
        aria-labelledby="assessment-gap-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-12 lg:mb-14">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              THE ASSESSMENT GAP
            </span>
            <h2
              id="assessment-gap-heading"
              className={`${SOLUTION_THEME.typography.h2Light} mb-4`}
            >
              A Retailer&apos;s Business Potential Is More Than a Bureau Score
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleLight}>
              Traditional indicators remain important. BICRI adds relevant financial, trade and
              business context—especially for thin-file MSMEs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
            {/* Traditional View Card */}
            <div className="rounded-3xl border border-purple-100 bg-white p-8 sm:p-10 shadow-sm hover:shadow-md hover:border-purple-200 transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#623f99] mb-4">
                  TRADITIONAL VIEW
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0a1f44] leading-snug mb-6">
                  Important signals. Sometimes limited context.
                </h3>
                <ul className="space-y-4">
                  {[
                    "Reliance on traditional credit indicators",
                    "Limited visibility into trade relationships",
                    "Incomplete thin-file information",
                    "Manual business assessment",
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-600 leading-relaxed"
                    >
                      <span className="mt-2.5 w-3.5 h-[2px] rounded-full bg-slate-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Broader BICRI Assessment Card (Website Dark Purple Gradient Theme) */}
            <div
              className={`relative rounded-3xl ${SOLUTION_THEME.colors.surfaceDarkGradient} text-white p-8 sm:p-10 shadow-xl shadow-purple-950/20 border border-purple-400/20 overflow-hidden flex flex-col justify-between`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#e51ede]/15 blur-3xl"
              />
              <div className="relative z-10">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-fuchsia-300 mb-4">
                  BROADER BICRI ASSESSMENT
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug mb-6">
                  More dimensions. One structured view.
                </h3>
                <ul className="space-y-4">
                  {[
                    "Financial and income intelligence",
                    "Credit history and indicators",
                    "Trade and supplier insights",
                    "AI-assisted risk recommendations",
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-base text-purple-100 leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-fuchsia-300 mt-1 shrink-0 stroke-[2.6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 2: DYNAMIC STRAPI OVERVIEW / EVALUATION PILLARS
          ═══════════════════════════════════════════════════════════════════════ */}
      {overviewData && (
        <section
          id="bicri-overview"
          aria-labelledby="overview-heading"
          className={SOLUTION_THEME.layout.sectionTint}
        >
          <div className={SOLUTION_THEME.layout.container}>
            <div className={SOLUTION_THEME.layout.headerWrapper}>
              <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
                <ShieldCheck className="w-3.5 h-3.5 text-[#9a3f91]" />
                HOLISTIC CREDIT EVALUATION
              </span>
              <h2
                id="overview-heading"
                className={SOLUTION_THEME.typography.h2Light}
              >
                Comprehensive Credit Assessment for Retailers &amp; MSMEs
              </h2>
              <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
                Combining financial telemetry, credit history, real-time POS sales data, and trade
                relationships to support informed lending decisions.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 relative flex items-center justify-center">
                {overviewData.imageUrl ? (
                  <div className="relative w-full max-w-[460px] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(59,18,89,0.12)] border border-purple-100/90 bg-white p-4 group">
                    <div className="relative aspect-square w-full rounded-2xl overflow-hidden flex items-center justify-center bg-purple-50/30">
                      <Image
                        src={overviewData.imageUrl}
                        alt={overviewData.imageAlt}
                        fill
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-500 select-none"
                      />
                    </div>
                    <div className="mt-4 pt-3 border-t border-purple-100/70 flex items-center justify-between text-xs font-semibold text-slate-600 px-2">
                      <span className="text-[#3B1259]">BICRI Intelligence Model</span>
                      <span className="text-[#9a3f91] text-[11px] font-mono">Multi-source Sync</span>
                    </div>
                  </div>
                ) : (
                  <div
                    className={`relative w-full max-w-[440px] p-8 rounded-3xl ${SOLUTION_THEME.colors.surfaceDarkGradient} text-white shadow-2xl flex flex-col justify-between`}
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-fuchsia-300">
                        CREDIT RISK INTELLIGENCE
                      </span>
                      <h3 className="text-2xl font-black mt-2 mb-3">
                        Beyond the Traditional Credit Bureau
                      </h3>
                      <p className="text-xs sm:text-sm text-purple-200 leading-relaxed font-normal">
                        Brings together multi-source banking streams, GST validation, and trade credit
                        ledgers to empower risk underwriting for thin-file borrowers.
                      </p>
                    </div>
                    <div className="mt-8 pt-4 border-t border-purple-400/30 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                        <Sparkles className="w-5 h-5 text-fuchsia-300" />
                      </div>
                      <div>
                        <span className="text-xs font-bold block">360° MSME Scoring</span>
                        <span className="text-[11px] text-purple-200">
                          Financial • POS • Trade • Alternate
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 space-y-4">
                {overviewData.points.map((pt, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 rounded-2xl bg-white border border-purple-100/90 shadow-2xs hover:shadow-md hover:border-purple-300 transition-all duration-300 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-purple-100/80 border border-purple-200/60 flex items-center justify-center text-[#623f99] shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-[#623f99]" />
                    </div>
                    <div className="flex-1">
                      <h3 className={`${SOLUTION_THEME.typography.h3Card} mb-1`}>{pt.title}</h3>
                      <p className={SOLUTION_THEME.typography.bodySmall}>{pt.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 3: MULTIDIMENSIONAL INTELLIGENCE (4 Layers Hub & Spoke)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="multidimensional-intelligence"
        aria-labelledby="multidimensional-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              MULTIDIMENSIONAL INTELLIGENCE
            </span>
            <h2
              id="multidimensional-heading"
              className={SOLUTION_THEME.typography.h2Light}
            >
              Four Intelligence Layers. A Broader View of the Business
            </h2>
            <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
              Multiple dimensions help assess creditworthiness, business stability and trade-credit
              potential.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Layers (01 & 03) */}
            <div className="lg:col-span-4 space-y-6">
              {leftLayers.map((layer) => {
                const LayerIcon = layer.icon;
                return (
                  <div
                    key={layer.num}
                    className="group relative p-6 sm:p-7 rounded-2xl bg-white border border-purple-100 shadow-xs hover:shadow-xl hover:shadow-purple-950/10 hover:border-purple-300 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-purple-50 border border-purple-200/70 flex items-center justify-center text-[#623f99] group-hover:scale-105 transition-transform">
                        <LayerIcon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold font-mono text-slate-400">
                        {layer.num}
                      </span>
                    </div>
                    <h3 className={`${SOLUTION_THEME.typography.h3Card} mb-2`}>
                      {layer.title}
                    </h3>
                    <p className={SOLUTION_THEME.typography.bodySmall}>{layer.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Center Hub: BICRI Business Intelligence */}
            <div className="lg:col-span-4 flex items-center justify-center py-4 lg:py-0">
              <div className="relative flex items-center justify-center">
                {/* Outer subtle pulse ring */}
                <div className="w-[260px] h-[260px] sm:w-[290px] sm:h-[290px] rounded-full border border-purple-200/80 bg-gradient-to-br from-[#faf8fd] via-white to-purple-50/70 flex items-center justify-center p-4 shadow-[0_18px_50px_rgba(98,63,153,0.10)]">
                  <div className="w-full h-full rounded-full border-2 border-purple-200/90 bg-gradient-to-b from-white via-[#faf6ff] to-purple-100/60 flex flex-col items-center justify-center text-center px-6 shadow-inner">
                    <div className="w-10 h-10 rounded-full bg-purple-100/80 border border-purple-200 flex items-center justify-center mb-3 text-[#623f99]">
                      <Sparkles className="w-4 h-4 text-[#9a3f91]" />
                    </div>
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#623f99] mb-1">
                      BICRI
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0a1f44] leading-tight">
                      Business
                      <br />
                      Intelligence
                    </h3>
                    <span className="mt-2 text-xs text-slate-500 font-medium">
                      Decision support layer
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Layers (02 & 04) */}
            <div className="lg:col-span-4 space-y-6">
              {rightLayers.map((layer) => {
                const LayerIcon = layer.icon;
                return (
                  <div
                    key={layer.num}
                    className="group relative p-6 sm:p-7 rounded-2xl bg-white border border-purple-100 shadow-xs hover:shadow-xl hover:shadow-purple-950/10 hover:border-purple-300 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-purple-50 border border-purple-200/70 flex items-center justify-center text-[#623f99] group-hover:scale-105 transition-transform">
                        <LayerIcon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold font-mono text-slate-400">
                        {layer.num}
                      </span>
                    </div>
                    <h3 className={`${SOLUTION_THEME.typography.h3Card} mb-2`}>
                      {layer.title}
                    </h3>
                    <p className={SOLUTION_THEME.typography.bodySmall}>{layer.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 4: DYNAMIC STRAPI BICRI-FEATURES SECTIONS
          ═══════════════════════════════════════════════════════════════════════ */}
      {bicriFeatureSections.map((section: any, secIdx: number) => {
        const isAlternate = secIdx % 2 !== 0;
        const cards: any[] = section.cards || [];
        const rawMedia =
          section.image?.url ||
          cards.find((c: any) => c.image?.url)?.image?.url ||
          null;
        const mainMediaUrl = rawMedia ? toUrl(rawMedia) : null;

        return (
          <section
            key={section.id || secIdx}
            id={`bicri-features-${secIdx}`}
            aria-labelledby={`features-heading-${secIdx}`}
            className={isAlternate ? SOLUTION_THEME.layout.sectionLight : SOLUTION_THEME.layout.sectionTint}
          >
            <div className={SOLUTION_THEME.layout.container}>
              <div className={SOLUTION_THEME.layout.headerWrapper}>
                <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
                  <Sparkles className="w-3.5 h-3.5 text-[#9a3f91]" />
                  {section.badge || (secIdx === 0 ? "WHY CHOOSE BICRI" : "PRODUCT CAPABILITIES")}
                </span>
                <h2
                  id={`features-heading-${secIdx}`}
                  className={SOLUTION_THEME.typography.h2Light}
                >
                  {renderMarkdownTitle(section.title || "BICRI Score Features")}
                </h2>
                {section.description && (
                  <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
                    {sanitize(section.description)}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div
                  className={`lg:col-span-5 relative flex items-center justify-center ${
                    isAlternate ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {mainMediaUrl ? (
                    <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(59,18,89,0.12)] border border-purple-100 bg-white p-4 flex items-center justify-center group">
                      <Image
                        src={mainMediaUrl}
                        alt={section.title || "BICRI Feature"}
                        width={420}
                        height={520}
                        className="object-contain w-full h-full drop-shadow-md group-hover:scale-105 transition-transform duration-500 select-none"
                      />
                    </div>
                  ) : (
                    <div
                      className={`relative w-full max-w-[420px] p-8 rounded-3xl ${SOLUTION_THEME.colors.surfaceDarkGradient} text-white shadow-2xl flex flex-col justify-between`}
                    >
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-fuchsia-300">
                          ENTERPRISE INTELLIGENCE
                        </span>
                        <h3 className="text-2xl font-black mt-2 mb-3">
                          Data-Driven Credit Certainty
                        </h3>
                        <p className="text-xs sm:text-sm text-purple-200 leading-relaxed font-normal">
                          Configured for commercial banks, NBFCs, and fintech platforms to streamline
                          risk categorization and loan sanctions.
                        </p>
                      </div>
                      <div className="mt-8 pt-4 border-t border-purple-400/30 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div>
                          <span className="text-xs font-bold block">Instant Decision Engine</span>
                          <span className="text-[11px] text-purple-200">
                            Continuous Risk Monitoring
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div
                  className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 ${
                    isAlternate ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {cards.map((card: any, idx: number) => {
                    const cardIconUrl = card.icon?.url ? toUrl(card.icon.url) : null;
                    return (
                      <div
                        key={card.id || idx}
                        className="group p-6 rounded-2xl bg-white border border-purple-100/90 shadow-sm hover:shadow-xl hover:shadow-purple-950/10 hover:border-purple-300 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                      >
                        <div>
                          <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-200/60 flex items-center justify-center text-[#623f99] mb-4 group-hover:scale-110 transition-transform">
                            {cardIconUrl ? (
                              <Image
                                src={cardIconUrl}
                                alt={card.title}
                                width={28}
                                height={28}
                                className="object-contain"
                              />
                            ) : (
                              <CheckCircle2 className="w-6 h-6 text-[#9a3f91]" />
                            )}
                          </div>
                          <h3 className={`${SOLUTION_THEME.typography.h3Card} mb-2 group-hover:text-[#623f99] transition-colors`}>
                            {card.title}
                          </h3>
                          {card.description && (
                            <p className={SOLUTION_THEME.typography.bodySmall}>
                              {sanitize(card.description)}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 5: THE SIGNATURE BICRI REPORT (Interactive Tabs & Mockup)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="signature-bicri-report"
        aria-labelledby="signature-report-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              THE SIGNATURE BICRI REPORT
            </span>
            <h2
              id="signature-report-heading"
              className={SOLUTION_THEME.typography.h2Light}
            >
              A Credit Intelligence Report That Goes Beyond a Single Number
            </h2>
            <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
              Bring key retailer information, risk indicators, business insights and recommendations
              into a structured report.
            </p>
          </div>

          {/* Interactive Report Perspective Tabs */}
          <div
            role="tablist"
            aria-label="Signature BICRI Report views"
            className="flex flex-wrap items-center justify-center gap-3 mb-10"
          >
            {(Object.keys(SIGNATURE_REPORTS) as ReportTabKey[]).map((key) => {
              const isSelected = activeReportTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveReportTab(key)}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#3B1259] text-white shadow-md shadow-purple-950/20"
                      : "bg-[#f4f0fa] text-slate-600 hover:bg-purple-100/80 hover:text-[#3B1259]"
                  }`}
                >
                  {SIGNATURE_REPORTS[key].tabLabel}
                </button>
              );
            })}
          </div>

          {/* Main Interactive Showcase Panel */}
          <div className="rounded-3xl bg-[#f5f2fa] border border-purple-200/70 p-5 sm:p-8 lg:p-10 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left 8 Cols: Signature Report Sheet */}
              <div className="lg:col-span-8 bg-white rounded-2xl border border-purple-100/90 shadow-lg overflow-hidden">
                {/* Report Top Bar */}
                <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-purple-100/80 bg-[#fcfaff]">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-100/80 border border-purple-200/70 text-[#3B1259] text-xs font-bold tracking-wide">
                    <span>iFLOW</span>
                    <span className="text-purple-300">|</span>
                    <span className="text-[#623f99]">BICRI</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-purple-50 border border-purple-200/70 text-[10px] font-bold tracking-widest uppercase text-[#623f99]">
                    ILLUSTRATIVE DATA
                  </span>
                </div>

                {/* Report Body */}
                <div className="p-5 sm:p-7 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 block mb-1">
                        {activeReport.eyebrow}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#0a1f44]">
                        {activeReport.heading}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">{activeReport.entity}</p>
                    </div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                      {activeReport.status}
                    </span>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    {/* Score Summary Card */}
                    <div className="sm:col-span-5 rounded-xl border border-purple-100 bg-white p-4 sm:p-5 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                          {activeReport.scoreLabel}
                        </span>
                        <div className="text-2xl sm:text-3xl font-extrabold text-[#0a1f44] mb-3">
                          {activeReport.scoreValue}
                        </div>
                        <div className="grid grid-cols-5 gap-1.5 mb-2">
                          {[0, 1, 2, 3, 4].map((segIdx) => (
                            <span
                              key={segIdx}
                              className={`h-2 rounded-full ${
                                segIdx < activeReport.scoreSegments
                                  ? "bg-[#623f99]"
                                  : "bg-slate-200"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="mt-3">
                        <span className="text-[11px] text-slate-500 block">
                          {activeReport.scoreCaption}
                        </span>
                        <span className="text-xs font-semibold text-emerald-600 mt-0.5 block">
                          {activeReport.scoreTag}
                        </span>
                      </div>
                    </div>

                    {/* Right KPI Subgrid */}
                    <div className="sm:col-span-7 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-xl border border-purple-100 bg-white p-4">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                            {activeReport.metricOneLabel}
                          </span>
                          <div className="text-lg sm:text-xl font-bold text-[#0a1f44]">
                            {activeReport.metricOneValue}
                          </div>
                          <span className="text-[11px] text-slate-500 block mt-0.5">
                            {activeReport.metricOneSub}
                          </span>
                        </div>
                        <div className="rounded-xl border border-purple-100 bg-white p-4">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                            {activeReport.metricTwoLabel}
                          </span>
                          <div className="text-lg sm:text-xl font-bold text-[#0a1f44]">
                            {activeReport.metricTwoValue}
                          </div>
                          <span className="text-[11px] text-slate-500 block mt-0.5">
                            {activeReport.metricTwoSub}
                          </span>
                        </div>
                      </div>

                      {/* Trend Sparkline Card */}
                      <div className="rounded-xl border border-purple-100 bg-white p-4 flex items-center justify-between gap-4">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                            {activeReport.trendLabel}
                          </span>
                          <div className="text-base sm:text-lg font-bold text-[#0a1f44]">
                            {activeReport.trendValue}
                          </div>
                        </div>
                        <svg
                          viewBox="0 0 190 40"
                          className="w-36 sm:w-44 h-10 shrink-0 overflow-visible"
                          aria-hidden="true"
                        >
                          <polyline
                            fill="none"
                            stroke="#623f99"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points={activeReport.sparklinePoints}
                          />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Signals & Recommended Limit */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-7 rounded-xl border border-purple-100 bg-white p-4 sm:p-5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-3">
                        KEY SIGNALS
                      </span>
                      <ul className="space-y-2.5">
                        {activeReport.signals.map((sig, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700"
                          >
                            {sig.ok ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 stroke-[2.6]" />
                            ) : (
                              <span className="w-3.5 text-center font-bold text-[#9a3f91] shrink-0">
                                •
                              </span>
                            )}
                            <span>{sig.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`sm:col-span-5 rounded-xl ${SOLUTION_THEME.colors.surfaceDarkGradient} text-white p-5 flex flex-col justify-between shadow-md`}
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-200 block mb-1.5">
                          {activeReport.limitLabel}
                        </span>
                        <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                          {activeReport.limitValue}
                        </div>
                      </div>
                      <p className="mt-3 text-[11px] text-purple-200 leading-relaxed">
                        {activeReport.limitNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 4 Cols: Report Highlights & Decision Support Note */}
              <div className="lg:col-span-4 space-y-6">
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#623f99] mb-2">
                    REPORT HIGHLIGHTS
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0a1f44] leading-snug mb-5">
                    {activeReport.highlightsTitle}
                  </h3>
                  <ul className="space-y-3">
                    {activeReport.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#623f99] mt-0.5 shrink-0 stroke-[2.5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-white border border-purple-100 p-5 shadow-xs">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-purple-50 border border-purple-200/70 flex items-center justify-center text-[#623f99] shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-[#0a1f44] mb-1">
                        Decision support, not approval
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Final authority remains with the lender or trade partner.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 6: THREE PERSPECTIVES (Strapi Dynamic Trade Ecosystem Cards)
          ═══════════════════════════════════════════════════════════════════════ */}
      {perspectiveSections.length > 0 && (
        <section
          id="three-perspectives"
          aria-labelledby="perspectives-heading"
          className={SOLUTION_THEME.layout.sectionTint}
        >
          <div className={SOLUTION_THEME.layout.container}>
            <div className={SOLUTION_THEME.layout.headerWrapper}>
              <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
                <Sparkles className="w-3.5 h-3.5 text-[#9a3f91]" />
                {perspectiveSections[0]?.badge || "THREE PERSPECTIVES"}
              </span>
              <h2
                id="perspectives-heading"
                className={SOLUTION_THEME.typography.h2Light}
              >
                {perspectiveSections[0]?.title ||
                  "Credit Intelligence That Supports the Entire Trade Ecosystem"}
              </h2>
              <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
                Designed to bridge communication between lenders, distributors, and MSME retailers
                through structured risk indicators.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {perspectiveSections.map((sec: any, idx: number) => {
                const imgUrl = sec.image?.url ? toUrl(sec.image.url) : null;
                const rawFeatures = sec.features || "";
                const titleMatch = rawFeatures.match(/\*\*(.*?)\*\*/);
                const title = titleMatch ? titleMatch[1] : sec.title || `Perspective 0${idx + 1}`;
                const desc = rawFeatures.replace(/\*\*.*?\*\*/, "").trim();

                return (
                  <div
                    key={sec.id || idx}
                    className="group relative flex flex-col justify-between rounded-3xl bg-white border border-purple-100/90 shadow-sm hover:shadow-xl hover:shadow-purple-950/10 hover:border-purple-300 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
                  >
                    {imgUrl && (
                      <div className="relative w-full aspect-[16/9] overflow-hidden bg-purple-50/40">
                        <Image
                          src={imgUrl}
                          alt={title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500 select-none"
                        />
                      </div>
                    )}

                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className={`${SOLUTION_THEME.typography.h3Card} text-lg mb-2.5 group-hover:text-[#623f99] transition-colors`}>
                          {title}
                        </h3>
                        <p className={SOLUTION_THEME.typography.bodySmall}>{desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 7: STRAPI COLLECTION-CARDS (Applications & Why iFLOW BICRI)
          ═══════════════════════════════════════════════════════════════════════ */}
      {collectionCardSections.map((sec: any, secIdx: number) => {
        const isAlternate = secIdx % 2 !== 0;
        const cards: any[] = sec.cards || [];

        return (
          <section
            key={sec.id || secIdx}
            id={`collection-${sec.id || secIdx}`}
            aria-labelledby={`collection-heading-${secIdx}`}
            className={isAlternate ? SOLUTION_THEME.layout.sectionTint : SOLUTION_THEME.layout.sectionLight}
          >
            <div className={SOLUTION_THEME.layout.container}>
              <div className={SOLUTION_THEME.layout.headerWrapper}>
                {sec.badge && (
                  <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
                    <Sparkles className="w-3.5 h-3.5 text-[#9a3f91]" />
                    {sec.badge}
                  </span>
                )}
                <h2
                  id={`collection-heading-${secIdx}`}
                  className={SOLUTION_THEME.typography.h2Light}
                >
                  {renderMarkdownTitle(sec.title || "Credit Intelligence Use Cases")}
                </h2>
                {sec.description && (
                  <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
                    {sanitize(sec.description)}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {cards.map((card: any, idx: number) => {
                  const Icon = getCollectionCardIcon(card.title);
                  const iconUrl = card.icon?.url ? toUrl(card.icon.url) : null;

                  return (
                    <div
                      key={card.id || idx}
                      className="group p-6 sm:p-7 rounded-2xl bg-white border border-purple-100/90 shadow-2xs hover:shadow-xl hover:shadow-purple-950/10 hover:border-purple-300 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-200/60 flex items-center justify-center text-[#623f99] mb-4 group-hover:scale-110 transition-transform shadow-2xs">
                          {iconUrl ? (
                            <Image
                              src={iconUrl}
                              alt={card.title}
                              width={26}
                              height={26}
                              className="object-contain"
                            />
                          ) : (
                            <Icon className="w-6 h-6 stroke-[2]" />
                          )}
                        </div>
                        <h3 className={`${SOLUTION_THEME.typography.h3Card} mb-2 group-hover:text-[#623f99] transition-colors`}>
                          {card.title}
                        </h3>
                        {card.description && (
                          <p className={SOLUTION_THEME.typography.bodySmall}>
                            {sanitize(card.description)}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 8: DYNAMIC STRAPI DATA ECOSYSTEM ARCHITECTURE
          ═══════════════════════════════════════════════════════════════════════ */}
      {dataEcosystemSection && (
        <section
          id="ecosystem"
          aria-labelledby="ecosystem-heading"
          className={SOLUTION_THEME.layout.sectionLight}
        >
          <div className={SOLUTION_THEME.layout.container}>
            <div className={SOLUTION_THEME.layout.headerWrapper}>
              <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
                <Network className="w-3.5 h-3.5 text-[#9a3f91]" />
                {sanitize(dataEcosystemSection.badge) || "INTEGRATIONS & DATA ECOSYSTEM"}
              </span>
              <h2
                id="ecosystem-heading"
                className={SOLUTION_THEME.typography.h2Light}
              >
                {dataEcosystemSection.title ||
                  "Connect Relevant Business Data to the Assessment Workflow"}
              </h2>
              {dataEcosystemSection.description && (
                <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
                  {sanitize(dataEcosystemSection.description)}
                </p>
              )}
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#faf7ff] via-white to-purple-50/40 border border-purple-200/80 shadow-[0_20px_50px_rgba(59,18,89,0.06)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Column: Authorized Ingestion Sources */}
                <div className="lg:col-span-4 space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                    01 / AUTHORIZED DATA FEEDS
                  </span>
                  {(
                    dataEcosystemSection.left_items ||
                    dataEcosystemSection.left_features || [
                      { label: "Banking & cash flow" },
                      { label: "Credit information" },
                      { label: "Trade & commerce" },
                      { label: "Business context" },
                    ]
                  ).map((item: any, i: number) => {
                    const label = item.label || item.title || "";
                    return (
                      <div
                        key={item.id || i}
                        className="p-4 rounded-xl bg-white border border-purple-100 shadow-2xs flex items-center gap-3.5 hover:border-purple-300 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-purple-50 border border-purple-200/60 flex items-center justify-center text-[#623f99] shrink-0">
                          {i === 0 ? (
                            <Database className="w-4 h-4" />
                          ) : i === 1 ? (
                            <Scale className="w-4 h-4" />
                          ) : i === 2 ? (
                            <Store className="w-4 h-4" />
                          ) : (
                            <FileCheck className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-[#0a1f44]">{label}</h4>
                          <span className="text-[10px] text-slate-400">Consent-Driven Input</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Middle Column: Central Intelligence Layer */}
                <div
                  className={`lg:col-span-4 flex flex-col items-center justify-center text-center p-6 rounded-2xl ${SOLUTION_THEME.colors.surfaceDarkGradient} text-white shadow-xl relative overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-radial from-fuchsia-500/20 to-transparent pointer-events-none" />
                  <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white mb-4 shadow relative z-10">
                    <ShieldCheck className="w-8 h-8 text-fuchsia-300" />
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-fuchsia-300 uppercase relative z-10">
                    {dataEcosystemSection.center_brand || "iFLOW"}
                  </span>
                  <h3 className="text-xl font-black text-white mt-1 mb-2 relative z-10">
                    {dataEcosystemSection.center_title || "BICRI Intelligence Layer"}
                  </h3>
                  <p className="text-xs text-purple-200 leading-relaxed font-normal mb-4 max-w-xs relative z-10">
                    {dataEcosystemSection.center_subtitle || "Processing • Validation • Assessment"}
                  </p>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-[10px] font-bold text-white border border-white/20 relative z-10">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>100% Consent-Driven &amp; DPDP Compliant</span>
                  </div>
                </div>

                {/* Right Column: Decision Outputs */}
                <div className="lg:col-span-4 space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                    02 / ACTIONABLE DECISION OUTPUTS
                  </span>
                  {(
                    dataEcosystemSection.right_items ||
                    dataEcosystemSection.right_features || [
                      { label: "Risk segmentation" },
                      { label: "Business insights" },
                      { label: "Limit recommendations" },
                      { label: "Structured reports" },
                    ]
                  ).map((item: any, i: number) => {
                    const label = item.label || item.title || "";
                    return (
                      <div
                        key={item.id || i}
                        className="p-4 rounded-xl bg-white border border-purple-100 shadow-2xs flex items-center gap-3.5 hover:border-purple-300 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200/60 flex items-center justify-center text-emerald-700 shrink-0">
                          {i === 0 ? (
                            <Activity className="w-4 h-4" />
                          ) : i === 1 ? (
                            <Layers className="w-4 h-4" />
                          ) : i === 2 ? (
                            <Coins className="w-4 h-4" />
                          ) : (
                            <AlertTriangle className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-[#0a1f44]">{label}</h4>
                          <span className="text-[10px] text-slate-400">Automated Intelligence</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {dataEcosystemSection.footer_note && (
                <p className="text-[11px] text-center text-slate-400 italic mt-8 pt-4 border-t border-purple-100/60">
                  {sanitize(dataEcosystemSection.footer_note)}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 9: OTHER DYNAMIC SECTIONS CONFIGURED IN STRAPI
          ═══════════════════════════════════════════════════════════════════════ */}
      {otherSections.map((sec, idx) => {
        if (sec.__component === "solution.feature-section") {
          const imgUrl = sec.image?.url ? toUrl(sec.image.url) : null;
          return (
            <section
              key={sec.id || idx}
              className={SOLUTION_THEME.layout.sectionLight}
            >
              <div className={SOLUTION_THEME.layout.container}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-6 space-y-4">
                    {sec.badge && (
                      <span className={SOLUTION_THEME.typography.eyebrowLight}>
                        {sec.badge}
                      </span>
                    )}
                    <h2 className={SOLUTION_THEME.typography.h2Light}>
                      {renderMarkdownTitle(sec.title || "Enterprise Platform Capabilities")}
                    </h2>
                    {sec.description && (
                      <p className={SOLUTION_THEME.typography.bodyText}>
                        {sanitize(sec.description)}
                      </p>
                    )}
                    {sec.features && (
                      <div className={`pt-2 ${SOLUTION_THEME.typography.bodySmall}`}>
                        {sanitize(sec.features)}
                      </div>
                    )}
                  </div>

                  {imgUrl && (
                    <div className="lg:col-span-6 flex items-center justify-center">
                      <div className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden shadow-2xl border border-purple-100 bg-white p-3 group">
                        <Image
                          src={imgUrl}
                          alt={sec.image?.alt || sec.title || "Solution Feature"}
                          fill
                          className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        }

        return (
          <div key={sec.id || idx}>
            <SectionRenderer section={sec} index={idx} solutionSlug="bicri" />
          </div>
        );
      })}

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 11: DYNAMIC STRAPI FREQUENTLY ASKED QUESTIONS (Accordion)
          ═══════════════════════════════════════════════════════════════════════ */}
      {dynamicFaqs.length > 0 && (
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className={SOLUTION_THEME.layout.sectionLight}
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
                <FileCheck className="w-3.5 h-3.5 text-[#9a3f91]" />
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h2
                id="faq-heading"
                className={SOLUTION_THEME.typography.h2Light}
              >
                {faqTitle}
              </h2>
            </div>

            {dynamicFaqs.length > 3 && (
              <div className="relative max-w-md mx-auto mb-8">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={faqSearch}
                  onChange={(e) => setFaqSearch(e.target.value)}
                  placeholder="Search BICRI questions..."
                  aria-label="Search BICRI frequently asked questions"
                  className="w-full pl-11 pr-4 py-3 rounded-full border border-purple-200/80 bg-[#faf8fd] text-sm text-[#0a1f44] placeholder:text-slate-400 focus:outline-none focus:border-[#623f99] focus:bg-white transition-colors"
                />
              </div>
            )}

            <div className="space-y-4">
              {filteredFaqs.map((faq: any, idx: number) => {
                const isOpen = openFaqIdx === idx;
                const question = sanitize(faq.question);
                const answer = sanitize(faq.answer);

                return (
                  <div
                    key={faq.id || idx}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "border-purple-300 bg-purple-50/20 shadow-md shadow-purple-950/5"
                        : "border-slate-200/80 bg-white hover:border-purple-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full py-5 px-6 sm:px-7 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                    >
                      <span className="font-semibold text-sm sm:text-base text-[#0a1f44]">
                        {question}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? "bg-[#623f99] text-white rotate-180"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 sm:px-7 pb-6 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-purple-100/60">
                        <p className="whitespace-pre-line">{answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredFaqs.length === 0 && (
                <p className="text-center text-sm text-slate-500 py-6">
                  No questions matched &ldquo;{faqSearch}&rdquo;.
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 12: ENTERPRISE CALL TO ACTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="contact"
        aria-label="Deploy BICRI Platform"
        className={SOLUTION_THEME.layout.sectionDark}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#7c3aed]/20 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-10 w-96 h-96 rounded-full bg-[#e51ede]/15 blur-[140px]"
        />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <span className={`${SOLUTION_THEME.typography.eyebrowDark} mb-4`}>
            <Zap className="w-3.5 h-3.5 text-fuchsia-300" />
            ENTERPRISE DEPLOYMENT
          </span>
          <h2 className={`${SOLUTION_THEME.typography.h2Dark} mb-4`}>
            Transform Your MSME Credit Portfolio with{" "}
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-transparent">
              BICRI Intelligence
            </span>
          </h2>
          <p className={`${SOLUTION_THEME.typography.subtitleDark} mb-8`}>
            Deploy automated alternate data credit underwriting for Banks, NBFCs, and Digital
            Fintechs in 4–8 weeks. Full DPDP Act 2023 &amp; RBI compliance built-in.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/book-a-demo" className={SOLUTION_THEME.buttons.primary}>
              <span>Schedule a Platform Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/solutions" className={SOLUTION_THEME.buttons.darkGhost}>
              <span>Explore All Solutions</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
