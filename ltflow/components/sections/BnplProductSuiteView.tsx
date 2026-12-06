"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionRenderer from "@/components/SectionRenderer";
import BNPLIndustryCardsSection from "@/components/sections/BNPLIndustryCardsSection";
import ApiSecurityGovernanceSection from "@/components/sections/ApiSecurityGovernanceSection";
import { SOLUTION_THEME } from "@/utils/solutionTheme";
import {
  FileText,
  Store,
  ShoppingCart,
  CreditCard,
  Building2,
  Check,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Layers,
  ShieldCheck,
  Zap,
  Sparkles,
  Smartphone,
  CalendarCheck,
  Target,
  Code2,
  Workflow,
  Database,
  Activity,
  BarChart3,
  FileCheck,
  Landmark,
  Users,
  TrendingUp,
  Lock,
  Globe,
  Coins,
  UserCheck,
  RefreshCw,
  LucideIcon,
} from "lucide-react";

interface BnplProductSuiteViewProps {
  solution: any;
}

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
    .trim();
}

// ────────────────────────────────────────────────────────────────────────────
// DATA: SECTION 1 — FIVE FINANCING MODELS ("One Suite. Built for Every Credit Journey.")
// ────────────────────────────────────────────────────────────────────────────
interface FinancingModel {
  id: string;
  index: string;
  tabLabel: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  consoleTag: string;
  consoleTitle: string;
  metrics: { label: string; value: string; sub: string; progress?: number }[];
  tableTitle: string;
  rows: { ref: string; client: string; amount: string; status: string; statusColor: string }[];
  journeySteps: string[];
  lifecycleNote: string;
  defaultActiveStage: number;
}

const FINANCING_MODELS: FinancingModel[] = [
  {
    id: "invoice-finance",
    index: "01",
    tabLabel: "Invoice Finance",
    icon: FileText,
    title: "Invoice Finance – Unlock Working Capital Through Invoices",
    description: "",
    features: [
      "Retailer onboarding and KYC",
      "Invoice upload and verification",
      "Anchor-wise invoice management",
      "Supplier payout initiation",
      "eNACH and repayment collection",
      "Lender-side transaction monitoring",
    ],
    consoleTag: "INVOICE FINANCE",
    consoleTitle: "Funding operations",
    metrics: [
      { label: "Approved limit", value: "₹2.40 Cr", sub: "Active" },
      { label: "Available", value: "₹1.62 Cr", sub: "67% limit free", progress: 68 },
      { label: "Outstanding", value: "₹78.4 L", sub: "Next due: 12 days" },
    ],
    tableTitle: "Invoice pipeline",
    rows: [
      { ref: "INV-48201", client: "Orion Retail", amount: "₹8,40,000", status: "Verified", statusColor: "bg-emerald-100 text-emerald-700" },
      { ref: "INV-48198", client: "Metro Supplies", amount: "₹4,15,000", status: "Pending", statusColor: "bg-amber-100 text-amber-700" },
      { ref: "INV-48190", client: "Apex Traders", amount: "₹6,80,000", status: "Paid", statusColor: "bg-sky-100 text-sky-700" },
      { ref: "INV-48185", client: "Northstar Co.", amount: "₹3,25,000", status: "Review", statusColor: "bg-purple-100 text-[#623f99]" },
    ],
    journeySteps: [
      "Retailer onboarded",
      "Credit limit assigned",
      "Invoice submitted",
      "Supplier paid",
      "Retailer repays",
    ],
    lifecycleNote: "Invoice verification triggers supplier payout",
    defaultActiveStage: 5,
  },
  {
    id: "vendor-finance",
    index: "02",
    tabLabel: "Vendor Finance",
    icon: Store,
    title: "Vendor Finance – Early Payment Programmes for Supply Chains",
    description:
      "Empower corporate anchors and manufacturers to support upstream suppliers with early invoice discounting. Suppliers receive rapid liquidity while anchors preserve working capital cycles.",
    features: [
      "Anchor-led vendor onboarding",
      "ERP & PO matching workflows",
      "Dynamic discounting matrices",
      "Automated anchor approval routing",
      "Direct supplier settlement",
      "Anchor-level exposure tracking",
    ],
    consoleTag: "VENDOR FINANCE",
    consoleTitle: "Anchor supply desk",
    metrics: [
      { label: "Programme limit", value: "₹15.0 Cr", sub: "38 active vendors" },
      { label: "Available", value: "₹9.40 Cr", sub: "63% available", progress: 63 },
      { label: "Disbursed MTD", value: "₹5.60 Cr", sub: "Avg tenor: 45 days" },
    ],
    tableTitle: "Vendor discounting queue",
    rows: [
      { ref: "VND-9021", client: "Kaveri Components", amount: "₹12,50,000", status: "Approved", statusColor: "bg-emerald-100 text-emerald-700" },
      { ref: "VND-9018", client: "Surya Packaging", amount: "₹6,20,000", status: "Settled", statusColor: "bg-sky-100 text-sky-700" },
      { ref: "VND-9014", client: "Delta Polymers", amount: "₹9,80,000", status: "Pending", statusColor: "bg-amber-100 text-amber-700" },
      { ref: "VND-9011", client: "Vardhman Steels", amount: "₹14,10,000", status: "Verified", statusColor: "bg-purple-100 text-[#623f99]" },
    ],
    journeySteps: [
      "Anchor onboarded",
      "Vendor KYC verified",
      "Invoice approved",
      "Early payout released",
      "Anchor settles dues",
    ],
    lifecycleNote: "Anchor invoice approval releases early vendor payout",
    defaultActiveStage: 6,
  },
  {
    id: "checkout-finance",
    index: "03",
    tabLabel: "Checkout Finance",
    icon: ShoppingCart,
    title: "Checkout Finance – Instant Point-of-Sale & Cart Credit",
    description:
      "Embed instant installment credit directly inside web, mobile, and in-store merchant checkouts. Convert high-value carts with zero-friction eligibility checks and configurable EMI tenures.",
    features: [
      "Sub-second eligibility checks",
      "Configurable 0% & low-cost EMIs",
      "Drop-in Web & Mobile SDKs",
      "Real-time cart & SKU validation",
      "Instant merchant settlement",
      "Automated eNACH & UPI Autopay",
    ],
    consoleTag: "CHECKOUT FINANCE",
    consoleTitle: "Merchant POS gateway",
    metrics: [
      { label: "Daily GMV funded", value: "₹1.85 Cr", sub: "+18.2% vs last wk" },
      { label: "Approval rate", value: "84.6%", sub: "Latency < 280ms", progress: 85 },
      { label: "Avg ticket size", value: "₹28,400", sub: "6-month avg tenure" },
    ],
    tableTitle: "Live checkout authorisations",
    rows: [
      { ref: "CHK-11382", client: "Nova Mart", amount: "₹1,28,500", status: "Approved", statusColor: "bg-emerald-100 text-emerald-700" },
      { ref: "CHK-11379", client: "ElectroHub", amount: "₹64,900", status: "Disbursed", statusColor: "bg-sky-100 text-sky-700" },
      { ref: "CHK-11374", client: "Urban Living", amount: "₹92,000", status: "Approved", statusColor: "bg-emerald-100 text-emerald-700" },
      { ref: "CHK-11368", client: "MedPlus Care", amount: "₹31,200", status: "Mandate", statusColor: "bg-purple-100 text-[#623f99]" },
    ],
    journeySteps: [
      "Cart checkout initiated",
      "Instant eligibility check",
      "Plan & tenure selected",
      "Mandate & eSign done",
      "Merchant paid upfront",
    ],
    lifecycleNote: "Checkout SDK authorises instant tenure & merchant settlement",
    defaultActiveStage: 5,
  },
  {
    id: "bnpl",
    index: "04",
    tabLabel: "Buy Now, Pay Later",
    icon: CreditCard,
    title: "Buy Now, Pay Later – Revolving Digital Credit Lines",
    description:
      "Launch issuer-led or merchant-led BNPL programmes with reusable credit limits, consolidated statement billing, and omnichannel acceptance across online and offline partner networks.",
    features: [
      "Reusable credit line issuance",
      "Pay-in-3, Pay-in-4 & EMI plans",
      "Consolidated monthly billing",
      "Virtual card & QR acceptance",
      "Configurable grace & fee rules",
      "In-app repayment & collections",
    ],
    consoleTag: "BUY NOW, PAY LATER",
    consoleTitle: "Credit line ledger",
    metrics: [
      { label: "Active credit lines", value: "42,800", sub: "Active borrowers" },
      { label: "Line utilisation", value: "61.5%", sub: "Healthy portfolio", progress: 62 },
      { label: "On-time repayment", value: "96.4%", sub: "Auto-debit enabled" },
    ],
    tableTitle: "Recent BNPL drawdowns",
    rows: [
      { ref: "BNP-32802", client: "Urban Supply", amount: "₹72,400", status: "Settled", statusColor: "bg-emerald-100 text-emerald-700" },
      { ref: "BNP-32795", client: "FreshBasket", amount: "₹18,900", status: "Active", statusColor: "bg-sky-100 text-sky-700" },
      { ref: "BNP-32788", client: "StyleCraft", amount: "₹24,500", status: "Active", statusColor: "bg-sky-100 text-sky-700" },
      { ref: "BNP-32780", client: "TechZone", amount: "₹54,000", status: "Scheduled", statusColor: "bg-purple-100 text-[#623f99]" },
    ],
    journeySteps: [
      "One-time KYC & BRE",
      "Credit line activated",
      "1-click repeat purchase",
      "Consolidated statement",
      "Auto-debit repayment",
    ],
    lifecycleNote: "Pre-approved revolving line enables 1-click repeat checkouts",
    defaultActiveStage: 4,
  },
  {
    id: "merchant-msme",
    index: "05",
    tabLabel: "Merchant & MSME",
    icon: Building2,
    title: "Merchant & MSME – Cash-Flow Backed Credit Programmes",
    description:
      "Serve Kirana stores, B2B retailers, and small merchants with working capital credit lines underwritten using GST filings, banking cash flows, POS velocity, and trade behaviour.",
    features: [
      "GST & bank statement ingestion",
      "POS & transaction data scoring",
      "Flexible drawdown & top-up limits",
      "Daily or weekly settlement splits",
      "Field-assisted & self-serve flows",
      "Real-time portfolio surveillance",
    ],
    consoleTag: "MERCHANT & MSME",
    consoleTitle: "Retailer credit hub",
    metrics: [
      { label: "Sanctioned lines", value: "₹28.6 Cr", sub: "1,420 MSMEs" },
      { label: "Active drawdowns", value: "₹19.2 Cr", sub: "67% utilised", progress: 67 },
      { label: "Avg limit sizing", value: "₹14.0 L", sub: "Risk-graded" },
    ],
    tableTitle: "MSME credit disbursements",
    rows: [
      { ref: "MSM-7712", client: "Shree Pharma Mart", amount: "₹14,00,000", status: "Active", statusColor: "bg-emerald-100 text-emerald-700" },
      { ref: "MSM-7709", client: "Bharat Electronics", amount: "₹9,50,000", status: "Funded", statusColor: "bg-sky-100 text-sky-700" },
      { ref: "MSM-7704", client: "Kisan Agro Store", amount: "₹6,25,000", status: "Review", statusColor: "bg-purple-100 text-[#623f99]" },
      { ref: "MSM-7698", client: "Metro Supermart", amount: "₹16,00,000", status: "Active", statusColor: "bg-emerald-100 text-emerald-700" },
    ],
    journeySteps: [
      "Merchant onboarded",
      "GST & POS analysed",
      "Credit limit sanctioned",
      "Working capital drawn",
      "Settlements auto-repaid",
    ],
    lifecycleNote: "Cash-flow & trade intelligence powers tailored MSME credit lines",
    defaultActiveStage: 3,
  },
];

// ────────────────────────────────────────────────────────────────────────────
// DATA: SECTION 2 — CONNECTED LIFECYCLE ("From Onboarding to Repayment.")
// ────────────────────────────────────────────────────────────────────────────
const LIFECYCLE_STAGES = [
  { label: "Partner integration", icon: Code2, desc: "Configure partner APIs, webhooks & white-label journeys" },
  { label: "Digital onboarding", icon: UserCheck, desc: "Capture borrower, retailer, or merchant profiles digitally" },
  { label: "KYC & data", icon: ShieldCheck, desc: "Verify PAN, Aadhaar, GSTN, MCA & Account Aggregator data" },
  { label: "Credit assessment", icon: BarChart3, desc: "Execute lender BRE rules, bureau checks & cash-flow scoring" },
  { label: "Limit assignment", icon: Coins, desc: "Assign dynamic credit lines, tenures & programme pricing" },
  { label: "Transaction / Invoice", icon: FileText, desc: "Submit purchase invoices, POs, or real-time checkout orders" },
  { label: "Approval & payout", icon: Landmark, desc: "Trigger automated lender approvals & direct supplier payouts" },
  { label: "Repayment", icon: RefreshCw, desc: "Collect via eNACH, UPI Autopay, or settlement splits" },
  { label: "Reconciliation", icon: Layers, desc: "Automate ledger entries, MIS reports & lender settlements" },
];

// ────────────────────────────────────────────────────────────────────────────
// DATA: SECTION 3 — CONTEXT-RICH ASSESSMENT
// ────────────────────────────────────────────────────────────────────────────
const ASSESSMENT_SIGNALS = [
  { label: "Banking information", status: "Strong", percent: 86 },
  { label: "Trade history", status: "Established", percent: 76 },
  { label: "Business vintage", status: "6+ years", percent: 68 },
  { label: "POS transactions", status: "Consistent", percent: 82 },
];

const ASSESSMENT_PILLS = [
  "Financial data",
  "Credit history",
  "Banking information",
  "Trade history",
  "POS transactions",
  "Business vintage",
];

// ────────────────────────────────────────────────────────────────────────────
// DATA: SECTION 4 — PURPOSE-BUILT EXPERIENCES
// ────────────────────────────────────────────────────────────────────────────
const PARTICIPANT_CARDS = [
  {
    num: "01",
    title: "For Banks, NBFCs & Lenders",
    description:
      "Configure programmes, manage credit limits, monitor funding, payouts, repayments and portfolio exposure.",
    icon: Landmark,
    miniTitle: "Portfolio",
    miniStatus: "Active",
    miniMetric: "₹42.8 Cr",
    points: ["Programme control", "Portfolio monitoring", "Operational reports"],
  },
  {
    num: "02",
    title: "For Merchants, Anchors & Partners",
    description:
      "Onboard ecosystem participants, submit invoices, embed credit and track settlements.",
    icon: Store,
    miniTitle: "Partner console",
    miniStatus: "Active",
    miniMetric: "128 invoices",
    points: ["Buyer & vendor onboarding", "Invoice visibility", "Settlement tracking"],
  },
  {
    num: "03",
    title: "For Buyers, Retailers & MSMEs",
    description:
      "Access eligible credit, use limits for purchases and stay on top of transactions and repayments.",
    icon: UserCheck,
    miniTitle: "My credit",
    miniStatus: "Active",
    miniMetric: "₹84,600",
    points: ["Digital onboarding", "Available limit", "Repayment details"],
  },
];

// ────────────────────────────────────────────────────────────────────────────
// DATA: SECTION 5 — OPEN BY DESIGN ARCHITECTURE
// ────────────────────────────────────────────────────────────────────────────
const PARTNER_ECOSYSTEM_NODES = [
  { label: "E-commerce", icon: ShoppingCart },
  { label: "Marketplaces", icon: Store },
  { label: "Merchant apps", icon: Smartphone },
  { label: "Distributor platforms", icon: Workflow },
];

const LENDING_SERVICES_NODES = [
  { label: "LOS · LMS · BRE", icon: Layers },
  { label: "KYC · Credit bureau", icon: ShieldCheck },
  { label: "Payments · eNACH", icon: CreditCard },
  { label: "Reporting systems", icon: BarChart3 },
];

// ────────────────────────────────────────────────────────────────────────────
// FALLBACKS FOR PREVIOUS STRAPI SECTIONS (if CMS unavailable)
// ────────────────────────────────────────────────────────────────────────────
function getCapabilityIcon(title: string = "", index: number): LucideIcon {
  const t = title.toLowerCase();
  if (t.includes("integration") || t.includes("api")) return Layers;
  if (t.includes("repayment") || t.includes("tenure") || t.includes("collection")) return CalendarCheck;
  if (t.includes("experience") || t.includes("user") || t.includes("onboarding")) return Sparkles;
  if (t.includes("decision") || t.includes("assessment") || t.includes("credit")) return Zap;
  if (t.includes("compliant") || t.includes("secure")) return ShieldCheck;
  if (t.includes("omnichannel") || t.includes("analytics") || t.includes("reconcil")) return Smartphone;
  const fallbacks = [Layers, CalendarCheck, Sparkles, Zap, ShieldCheck, Smartphone];
  return fallbacks[index % fallbacks.length];
}

export default function BnplProductSuiteView({ solution }: BnplProductSuiteViewProps) {
  const [activeModelIdx, setActiveModelIdx] = useState<number>(0);
  const [lifecycleModelIdx, setLifecycleModelIdx] = useState<number>(0);
  const [activeStageIdx, setActiveStageIdx] = useState<number>(5);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeModel = FINANCING_MODELS[activeModelIdx];
  const lifecycleModel = FINANCING_MODELS[lifecycleModelIdx];
  const sections: any[] = (solution?.sections || []).filter((s: any) => {
    const loc = s?.display_location || solution?.display_location || "both";
    return loc !== "only_main";
  });

  // ── Extract Previous Strapi Sections Cleanly ──
  // 1) Section 0: 360 degree support across the BNPL supply chain (solution.bnpl-workflow-section)
  const secWorkflow360 = sections.find(
    (s) => s.__component === "solution.bnpl-workflow-section" || s.id === 1
  );

  // 2) Section 1: Next-Gen Capabilities (solution.bicri-features)
  const secCapabilities = sections.find(
    (s) => s.__component === "solution.bicri-features" || s.id === 103
  );
  const capMainImage =
    secCapabilities?.image?.url || secCapabilities?.cards?.[0]?.image?.url || "";
  const capRawTitle = sanitize(secCapabilities?.title);
  const capTitle =
    capRawTitle && capRawTitle.toLowerCase() !== "bnpl product suite"
      ? capRawTitle
      : "Next-Gen Capabilities for Modern Checkout Credit";

  // 3) Sections 2-7: Industry Use Cases (BNPLIndustryCardsSection)
  const industrySections = sections.filter(
    (s) =>
      s.__component === "solution.feature-section" &&
      (String(s.badge || "").toLowerCase().includes("industry") ||
        String(s.title || "").toLowerCase().includes("diverse business") ||
        (!s.badge && !s.title && s.features && s.image))
  );

  // 4) Section 8: Full-lifecycle capabilities (solution.collection-cards)
  const secLifecycleCaps = sections.find(
    (s) => s.__component === "solution.collection-cards" || s.id === 303
  );

  // 5) Section 9: Embedded Finance That Connects Credit with Commerce (solution.security-governance)
  const secSecurityGov = sections.find(
    (s) => s.__component === "solution.security-governance" || s.id === 2
  );

  // Track handled IDs so any unexpected future Strapi sections still render gracefully
  const handledIds = new Set(
    [
      secWorkflow360?.id,
      secCapabilities?.id,
      secLifecycleCaps?.id,
      secSecurityGov?.id,
      ...industrySections.map((s) => s.id),
    ].filter(Boolean)
  );
  const extraStrapiSections = sections.filter((s) => s && !handledIds.has(s.id));

  // Feature cards (Compliance & Governance / Ecosystem Value)
  const featureCards: any[] = solution?.feature_cards || [];
  const featureCardsHeading =
    sanitize(solution?.feature_cards_heading) ||
    "Create Better Credit Experiences Across the Ecosystem";
  const featureCardsDesc =
    sanitize(solution?.feature_cards_description) ||
    "Build financing programmes with the flexibility and operational control modern lending partnerships demand.";

  // FAQ section
  const faqs: any[] = solution?.faq_section?.faqs || [];
  const faqTitle = sanitize(solution?.faq_section?.title) || "You Ask. We Answer!";

  const handleLifecycleTabSelect = (idx: number) => {
    setLifecycleModelIdx(idx);
    setActiveStageIdx(FINANCING_MODELS[idx].defaultActiveStage);
  };

  return (
    <div className="w-full bg-white text-slate-900 overflow-hidden">
      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 1: FIVE FINANCING MODELS — "One Suite. Built for Every Credit Journey."
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="five-financing-models" className={SOLUTION_THEME.layout.sectionTintGradient}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[620px] h-[360px] rounded-full bg-purple-200/25 blur-[130px]"
        />

        <div className={SOLUTION_THEME.layout.container}>
          {/* Header */}
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={SOLUTION_THEME.typography.eyebrowLight}>
              <Sparkles className="w-3.5 h-3.5 text-[#9a3f91]" />
              FIVE FINANCING MODELS
            </span>
            <h2 className={SOLUTION_THEME.typography.h2Light}>
              One Suite. Built for Every Credit Journey.
            </h2>
            <p className={`${SOLUTION_THEME.typography.subtitleLight} max-w-2xl mx-auto`}>
              Configure distinct embedded lending solutions on a shared digital infrastructure—without
              forcing every programme into the same workflow.
            </p>
          </div>

          {/* 5 Interactive Tabs */}
          <div className="max-w-5xl mx-auto mb-8">
            <div className="bg-white rounded-2xl p-1.5 border border-purple-100/90 shadow-sm grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5">
              {FINANCING_MODELS.map((model, idx) => {
                const TabIcon = model.icon;
                const isActive = idx === activeModelIdx;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => setActiveModelIdx(idx)}
                    className={`flex items-center justify-center gap-2 px-3.5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white shadow-md shadow-purple-900/20"
                        : "text-slate-600 hover:text-[#623f99] hover:bg-purple-50/70"
                    }`}
                  >
                    <TabIcon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{model.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Split Showcase Card */}
          <div className="max-w-6xl mx-auto rounded-3xl border border-purple-100/90 bg-white shadow-[0_18px_50px_rgba(98,63,153,0.08)] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Info Column */}
              <div className="lg:col-span-5 p-7 sm:p-9 lg:p-10 flex flex-col justify-between relative bg-white">
                {/* Watermark Number */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-5 right-6 text-6xl font-extrabold text-purple-100/80 leading-none"
                >
                  {activeModel.index}
                </span>

                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0a1f44] tracking-tight leading-[1.3] mb-4 pr-10">
                    {activeModel.title}
                  </h3>
                  {activeModel.description && (
                    <p className={`${SOLUTION_THEME.typography.bodyText} mb-6`}>
                      {activeModel.description}
                    </p>
                  )}

                  {/* 6 Checkmark Capabilities (2 cols) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 mb-8">
                    {activeModel.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-purple-100 text-[#623f99] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[2.75]" />
                        </span>
                        <span className="text-xs sm:text-[13px] font-medium text-slate-700 leading-snug">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 pt-2">
                  <Link
                    href="/book-a-demo"
                    className={SOLUTION_THEME.buttons.secondaryOutline}
                  >
                    <span>Explore this solution</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Dark Purple Interactive Console Preview */}
              <div className="lg:col-span-7 bg-gradient-to-br from-[#3B1259] via-[#4a1870] to-[#26093d] p-5 sm:p-7 lg:p-8 flex items-center justify-center">
                <div className="w-full rounded-2xl bg-white text-slate-900 shadow-2xl overflow-hidden border border-white/15">
                  {/* Console Top Bar */}
                  <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#9a3f91] block">
                        {activeModel.consoleTag}
                      </span>
                      <span className="text-base sm:text-lg font-bold text-[#0a1f44]">
                        {activeModel.consoleTitle}
                      </span>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white text-xs font-bold shadow-sm">
                      + New request
                    </span>
                  </div>

                  {/* 3 KPI Boxes */}
                  <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#faf8fd]/70">
                    {activeModel.metrics.map((m, mIdx) => (
                      <div
                        key={mIdx}
                        className="p-3.5 rounded-xl bg-white border border-purple-100/80 shadow-2xs"
                      >
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                          {m.label}
                        </span>
                        <span className="text-lg font-extrabold text-[#0a1f44] block">
                          {m.value}
                        </span>
                        {typeof m.progress === "number" ? (
                          <div className="mt-2 w-full h-1.5 bg-purple-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#623f99] to-[#e51ede] rounded-full"
                              style={{ width: `${m.progress}%` }}
                            />
                          </div>
                        ) : (
                          <span className="text-[11px] font-medium text-slate-500 mt-1 block">
                            {m.sub}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Pipeline Table */}
                  <div className="px-5 pb-5 pt-2 bg-white">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-[#0a1f44]">
                        {activeModel.tableTitle}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#9a3f91]">
                        View all operations →
                      </span>
                    </div>

                    <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                      <div className="grid grid-cols-4 px-3.5 py-2 bg-slate-50/80 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        <span>Reference</span>
                        <span>Entity</span>
                        <span>Amount</span>
                        <span className="text-right">Status</span>
                      </div>
                      {activeModel.rows.map((row, rIdx) => (
                        <div
                          key={rIdx}
                          className="grid grid-cols-4 items-center px-3.5 py-2.5 text-xs hover:bg-purple-50/30 transition-colors"
                        >
                          <span className="font-mono font-semibold text-slate-700 truncate">
                            {row.ref}
                          </span>
                          <span className="font-medium text-slate-800 truncate pr-2">
                            {row.client}
                          </span>
                          <span className="font-semibold text-[#0a1f44]">
                            {row.amount}
                          </span>
                          <div className="text-right">
                            <span
                              className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${row.statusColor}`}
                            >
                              {row.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 5-Step Journey Pill Strip */}
          <div className="max-w-6xl mx-auto mt-6">
            <div className="bg-white rounded-2xl border border-purple-100/90 px-5 py-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
              {activeModel.journeySteps.map((stepLabel, sIdx) => (
                <React.Fragment key={sIdx}>
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-purple-100 text-[#623f99] text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {sIdx + 1}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800">
                      {stepLabel}
                    </span>
                  </div>
                  {sIdx < activeModel.journeySteps.length - 1 && (
                    <ArrowRight className="hidden md:block w-3.5 h-3.5 text-purple-300 flex-shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 2: CONNECTED LIFECYCLE — "From Onboarding to Repayment. One Connected Journey."
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="connected-lifecycle" className={SOLUTION_THEME.layout.sectionLight}>
        <div className={SOLUTION_THEME.layout.container}>
          {/* Header */}
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={SOLUTION_THEME.typography.eyebrowLight}>
              <Workflow className="w-3.5 h-3.5 text-[#9a3f91]" />
              CONNECTED LIFECYCLE
            </span>
            <h2 className={SOLUTION_THEME.typography.h2Light}>
              From Onboarding to Repayment. One Connected Journey.
            </h2>
            <p className={`${SOLUTION_THEME.typography.subtitleLight} max-w-2xl mx-auto`}>
              Shared orchestration where it matters, model-specific controls where it counts.
            </p>
          </div>

          {/* Orchestration Interactive Container */}
          <div className="max-w-6xl mx-auto rounded-3xl border border-purple-100/90 bg-white shadow-[0_14px_45px_rgba(98,63,153,0.06)] overflow-hidden">
            {/* Top 5-Tab Bar */}
            <div className="bg-[#faf8fd] border-b border-purple-100/80 px-4 py-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {FINANCING_MODELS.map((model, idx) => {
                const TabIcon = model.icon;
                const isActive = idx === lifecycleModelIdx;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => handleLifecycleTabSelect(idx)}
                    className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-white text-[#623f99] shadow-sm border border-purple-200/80"
                        : "text-slate-600 hover:text-[#623f99]"
                    }`}
                  >
                    <TabIcon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{model.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Middle 9-Stage Workflow Nodes */}
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  SHARED PLATFORM ORCHESTRATION
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-[#623f99] border border-purple-200/70 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live workflow
                </span>
              </div>

              {/* 9 Clickable Nodes Grid */}
              <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3 mb-8">
                {LIFECYCLE_STAGES.map((stage, idx) => {
                  const StageIcon = stage.icon;
                  const isActive = idx === activeStageIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`group flex flex-col items-center justify-center p-3.5 rounded-2xl border text-center transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "border-[#623f99] bg-purple-50/70 shadow-md shadow-purple-900/10 -translate-y-0.5"
                          : "border-slate-200/80 bg-white hover:border-purple-200 hover:bg-purple-50/30"
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 transition-colors ${
                          isActive
                            ? "bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white"
                            : "bg-purple-50 text-[#623f99] group-hover:bg-purple-100"
                        }`}
                      >
                        <StageIcon className="w-4 h-4" />
                      </div>
                      <span
                        className={`text-[11px] leading-tight font-semibold ${
                          isActive ? "text-[#0a1f44]" : "text-slate-600"
                        }`}
                      >
                        {stage.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Model-Specific Path Highlight Bar */}
              <div className="rounded-2xl bg-gradient-to-r from-[#3B1259] via-[#501c78] to-[#2d0b47] text-white p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center flex-shrink-0">
                    {React.createElement(LIFECYCLE_STAGES[activeStageIdx].icon, {
                      className: "w-5 h-5 text-purple-200",
                    })}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-purple-200/90 block mb-0.5">
                      {lifecycleModel.consoleTag} PATH · STAGE 0{activeStageIdx + 1}
                    </span>
                    <p className="text-sm sm:text-base font-bold text-white">
                      {activeStageIdx === lifecycleModel.defaultActiveStage
                        ? lifecycleModel.lifecycleNote
                        : `${LIFECYCLE_STAGES[activeStageIdx].label}: ${LIFECYCLE_STAGES[activeStageIdx].desc}`}
                    </p>
                  </div>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-purple-100 whitespace-nowrap">
                  Model-specific
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 3: CONTEXT-RICH ASSESSMENT — "Credit Intelligence Built Around the Business"
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="context-rich-assessment" className={SOLUTION_THEME.layout.sectionTint}>
        <div className={SOLUTION_THEME.layout.container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Assessment Overview Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-purple-100/90 bg-white p-6 sm:p-8 shadow-[0_18px_50px_rgba(98,63,153,0.08)]">
                {/* Header */}
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 block mb-1">
                      MSME CREDIT INTELLIGENCE
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0a1f44]">
                      Assessment overview
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-xs font-semibold">
                    Assessment complete
                  </span>
                </div>

                {/* Score Gauge + 4 Horizontal Signal Bars */}
                <div className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  {/* Radial Score SVG */}
                  <div className="sm:col-span-5 flex flex-col items-center justify-center">
                    <div className="relative w-36 h-36 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="none"
                          stroke="#ede9fe"
                          strokeWidth="12"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="none"
                          stroke="url(#scoreGrad)"
                          strokeWidth="12"
                          strokeLinecap="round"
                          strokeDasharray="314"
                          strokeDashoffset="68"
                        />
                        <defs>
                          <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#623f99" />
                            <stop offset="100%" stopColor="#9a3f91" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-3xl font-extrabold text-[#0a1f44] leading-none">
                          742
                        </span>
                        <span className="text-[10px] font-medium text-slate-500 mt-1">
                          Indicative score
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bars */}
                  <div className="sm:col-span-7 space-y-4">
                    {ASSESSMENT_SIGNALS.map((sig, idx) => (
                      <div key={idx}>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="font-semibold text-[#0a1f44]">
                            {sig.label}
                          </span>
                          <span className="text-slate-500 font-medium">
                            {sig.status}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-purple-100/80 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#623f99] via-[#9a3f91] to-[#06b6d4]"
                            style={{ width: `${sig.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Recommendation Box */}
                <div className="rounded-2xl bg-[#faf8fd] border border-purple-100 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-purple-100 text-[#623f99] flex items-center justify-center flex-shrink-0">
                      <BarChart3 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        TRADE LIMIT RECOMMENDATION
                      </span>
                      <span className="text-base sm:text-lg font-extrabold text-[#0a1f44]">
                        ₹12,00,000 – ₹16,00,000
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">
                    Powered by configured data inputs
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Context-Rich Assessment Copy */}
            <div className="lg:col-span-6 space-y-6">
              <span className={SOLUTION_THEME.typography.eyebrowLight}>
                <TrendingUp className="w-3.5 h-3.5 text-[#9a3f91]" />
                CONTEXT-RICH ASSESSMENT
              </span>

              <h2 className={SOLUTION_THEME.typography.h2Light}>
                Credit Intelligence Built Around the Business
              </h2>

              <p className={SOLUTION_THEME.typography.subtitleLight}>
                Bring together financial data, credit history, banking information, trade
                behaviour, business vintage and POS or transaction data where available.
              </p>

              {/* 6 Signal Pills */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                {ASSESSMENT_PILLS.map((pill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-purple-100 text-xs sm:text-sm font-medium text-slate-700 shadow-2xs"
                  >
                    <Check className="w-3.5 h-3.5 text-[#623f99]" />
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 4: PURPOSE-BUILT EXPERIENCES — "One Platform. Clear Experiences for Every Participant."
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="purpose-built-experiences" className={SOLUTION_THEME.layout.sectionLight}>
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={SOLUTION_THEME.typography.eyebrowLight}>
              <Users className="w-3.5 h-3.5 text-[#9a3f91]" />
              PURPOSE-BUILT EXPERIENCES
            </span>
            <h2 className={SOLUTION_THEME.typography.h2Light}>
              One Platform. Clear Experiences for Every Participant.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {PARTICIPANT_CARDS.map((card, idx) => {
              const CardIcon = card.icon;
              return (
                <div
                  key={idx}
                  className="group rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 shadow-sm hover:shadow-xl hover:shadow-purple-950/10 hover:border-purple-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-2xl bg-purple-50 text-[#623f99] flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-[#623f99] group-hover:to-[#9a3f91] group-hover:text-white transition-all duration-300">
                        <CardIcon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-400">
                        {card.num}
                      </span>
                    </div>

                    <h3 className={`${SOLUTION_THEME.typography.h3Card} mb-2.5 group-hover:text-[#623f99] transition-colors`}>
                      {card.title}
                    </h3>
                    <p className={`${SOLUTION_THEME.typography.bodySmall} mb-6`}>
                      {card.description}
                    </p>

                    {/* Mini Sparkline Dashboard Preview */}
                    <div className="rounded-2xl bg-[#faf8fd] border border-purple-100/80 p-4 mb-6">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-medium text-slate-500">
                          {card.miniTitle}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                          {card.miniStatus}
                        </span>
                      </div>
                      <div className="flex items-end justify-between gap-3">
                        <span className="text-xl font-extrabold text-[#0a1f44]">
                          {card.miniMetric}
                        </span>
                        <svg viewBox="0 0 110 34" className="w-24 h-8 overflow-visible">
                          <path
                            d="M 2 28 Q 22 22, 36 16 T 68 18 T 106 8"
                            fill="none"
                            stroke="#623f99"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Checkmark Points */}
                  <ul className="space-y-2.5 pt-2 border-t border-slate-100">
                    {card.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 5: OPEN BY DESIGN — "API-Enabled Embedded Finance Infrastructure"
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="open-by-design" className={SOLUTION_THEME.layout.sectionDark}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#7c3aed]/25 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-12 w-96 h-96 rounded-full bg-[#e51ede]/20 blur-[140px]"
        />

        <div className={SOLUTION_THEME.layout.container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-6">
              <span className={SOLUTION_THEME.typography.eyebrowDark}>
                <Code2 className="w-3.5 h-3.5 text-purple-300" />
                OPEN BY DESIGN
              </span>

              <h2 className={SOLUTION_THEME.typography.h2Dark}>
                API-Enabled Embedded Finance Infrastructure
              </h2>

              <p className={SOLUTION_THEME.typography.subtitleDark}>
                Connect partner channels, lending systems and specialised third-party services
                through configurable APIs and implementation-specific integrations.
              </p>

              {/* Modular Callout Card */}
              <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 text-purple-200 flex items-center justify-center flex-shrink-0">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    Integrate. Configure. Launch. Manage.
                  </h3>
                  <p className="text-xs sm:text-sm text-purple-200/80 mt-0.5">
                    Modular infrastructure for complex lending ecosystems.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Architecture Diagram */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white/5 border border-white/15 backdrop-blur-md p-6 sm:p-8 shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-11 gap-5 items-center">
                  {/* Left: Partner Ecosystem */}
                  <div className="md:col-span-4 space-y-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-purple-200/80 block mb-2">
                      PARTNER ECOSYSTEM
                    </span>
                    {PARTNER_ECOSYSTEM_NODES.map((node, idx) => {
                      const NodeIcon = node.icon;
                      return (
                        <div
                          key={idx}
                          className="px-4 py-3 rounded-xl bg-white/10 border border-white/15 flex items-center gap-3 text-xs sm:text-sm font-semibold text-white"
                        >
                          <NodeIcon className="w-4 h-4 text-purple-300 flex-shrink-0" />
                          <span className="truncate">{node.label}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Center Hub */}
                  <div className="md:col-span-3 flex flex-col items-center justify-center">
                    <div className="w-full rounded-2xl bg-gradient-to-br from-[#623f99] via-[#7c3aed] to-[#9a3f91] border border-white/25 p-6 text-center shadow-xl shadow-purple-950/50">
                      <span className="text-lg font-extrabold tracking-tight text-white block">
                        iFLOW
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-purple-100 mt-1 block">
                        EMBEDDED FINANCE CORE
                      </span>
                      <div className="flex items-center justify-center gap-1.5 my-4">
                        <span className="w-2 h-2 rounded-full bg-cyan-300" />
                        <span className="w-2 h-2 rounded-full bg-emerald-300" />
                        <span className="w-2 h-2 rounded-full bg-pink-300" />
                      </div>
                      <span className="text-[10px] font-medium text-purple-100/90 block">
                        Secure API Orchestration
                      </span>
                    </div>
                  </div>

                  {/* Right: Lending & Services */}
                  <div className="md:col-span-4 space-y-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-purple-200/80 block mb-2">
                      LENDING &amp; SERVICES
                    </span>
                    {LENDING_SERVICES_NODES.map((node, idx) => {
                      const NodeIcon = node.icon;
                      return (
                        <div
                          key={idx}
                          className="px-4 py-3 rounded-xl bg-white/10 border border-white/15 flex items-center gap-3 text-xs sm:text-sm font-semibold text-white"
                        >
                          <NodeIcon className="w-4 h-4 text-purple-300 flex-shrink-0" />
                          <span className="truncate">{node.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 6 (PREVIOUS): 360° BNPL SUPPLY CHAIN WORKFLOW (Strapi ID: 1)
          ════════════════════════════════════════════════════════════════════════ */}
      {secWorkflow360 && (
        <section id="supply-chain-support" className={SOLUTION_THEME.layout.sectionLight}>
          <div className={SOLUTION_THEME.layout.container}>
            <div className={SOLUTION_THEME.layout.headerWrapper}>
              <span className={SOLUTION_THEME.typography.eyebrowLight}>
                <Layers className="w-3.5 h-3.5 text-[#9a3f91]" />
                {sanitize(secWorkflow360.badge) || "END-TO-END ORCHESTRATION"}
              </span>
              <h2 className={SOLUTION_THEME.typography.h2Light}>
                {sanitize(secWorkflow360.title) || "360° Support Across the BNPL Supply Chain"}
              </h2>
              {secWorkflow360.description && (
                <p className={`${SOLUTION_THEME.typography.subtitleLight} max-w-2xl mx-auto`}>
                  {sanitize(secWorkflow360.description)}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left Features (1-3) */}
              <div className="lg:col-span-4 space-y-8">
                {(secWorkflow360.left_features || []).map((item: any, idx: number) => (
                  <div
                    key={item.id || idx}
                    className="p-6 rounded-2xl bg-[#faf8fd] border border-purple-100/80 hover:border-purple-300 transition-all"
                  >
                    <div className="w-9 h-9 rounded-full bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white flex items-center justify-center font-bold text-xs mb-4 shadow-sm">
                      0{idx + 1}
                    </div>
                    <h3 className={`${SOLUTION_THEME.typography.h4Sub} mb-2`}>
                      {sanitize(item.title)}
                    </h3>
                    <p className={SOLUTION_THEME.typography.bodySmall}>
                      {sanitize(item.description)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Center Phone Mockup */}
              <div className="lg:col-span-4 flex justify-center relative py-6">
                <div
                  aria-hidden="true"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-300/30 rounded-full blur-[80px] pointer-events-none"
                />
                {secWorkflow360.image?.url ? (
                  <div className="relative w-full max-w-[290px] aspect-[1/1.85] z-10">
                    <Image
                      src={toUrl(secWorkflow360.image.url)}
                      alt={sanitize(secWorkflow360.title) || "BNPL Supply Chain"}
                      fill
                      className="object-contain drop-shadow-2xl"
                      unoptimized
                    />
                  </div>
                ) : null}
              </div>

              {/* Right Features (4-6) */}
              <div className="lg:col-span-4 space-y-8">
                {(secWorkflow360.right_features || []).map((item: any, idx: number) => (
                  <div
                    key={item.id || idx}
                    className="p-6 rounded-2xl bg-[#faf8fd] border border-purple-100/80 hover:border-purple-300 transition-all"
                  >
                    <div className="w-9 h-9 rounded-full bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white flex items-center justify-center font-bold text-xs mb-4 shadow-sm">
                      0{(secWorkflow360.left_features?.length || 3) + idx + 1}
                    </div>
                    <h3 className={`${SOLUTION_THEME.typography.h4Sub} mb-2`}>
                      {sanitize(item.title)}
                    </h3>
                    <p className={SOLUTION_THEME.typography.bodySmall}>
                      {sanitize(item.description)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 7 (PREVIOUS): CORE PLATFORM CAPABILITIES (Strapi ID: 103)
          ════════════════════════════════════════════════════════════════════════ */}
      {secCapabilities && (
        <section id="core-capabilities" className={SOLUTION_THEME.layout.sectionTintGradient}>
          <div className={SOLUTION_THEME.layout.container}>
            <div className={SOLUTION_THEME.layout.headerWrapper}>
              <span className={SOLUTION_THEME.typography.eyebrowLight}>
                <Target className="w-3.5 h-3.5 text-[#9a3f91]" />
                {sanitize(secCapabilities.badge) || "CORE PLATFORM CAPABILITIES"}
              </span>
              <h2 className={SOLUTION_THEME.typography.h2Light}>
                {capTitle}
              </h2>
              <p className={`${SOLUTION_THEME.typography.subtitleLight} max-w-2xl mx-auto`}>
                {sanitize(secCapabilities.description) ||
                  "Launch merchant-led or issuer-led BNPL products with sub-second underwriting, flexible tenures, and end-to-end operational control."}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {capMainImage && (
                <div className="lg:col-span-5 flex flex-col">
                  <div className="relative w-full h-full rounded-3xl border border-purple-200/80 bg-gradient-to-b from-purple-50/50 via-white to-purple-50/30 p-6 sm:p-7 shadow-xl shadow-purple-950/5 flex flex-col justify-between overflow-hidden group">
                    <div className="relative w-full flex-1 min-h-[360px] flex items-center justify-center my-auto py-2">
                      <div className="relative w-full max-w-[270px] h-[360px] sm:h-[410px]">
                        <Image
                          src={toUrl(capMainImage)}
                          alt={sanitize(secCapabilities.title) || "BNPL Capabilities"}
                          fill
                          className="object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]"
                          unoptimized
                        />
                      </div>
                    </div>

                    <div className="w-full pt-3 mt-2 border-t border-purple-100/80 grid grid-cols-2 gap-2.5">
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200/70 text-center">
                        <div className="text-xs font-bold text-[#0a1f44]">Zero Friction</div>
                        <div className="text-[11px] text-slate-500 font-medium">1-Click Checkout</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200/70 text-center">
                        <div className="text-xs font-bold text-[#623f99]">100% Compliant</div>
                        <div className="text-[11px] text-slate-500 font-medium">RBI Digital Lending</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div
                className={`${
                  capMainImage ? "lg:col-span-7" : "lg:col-span-12"
                } grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5`}
              >
                {(secCapabilities.cards || []).map((card: any, idx: number) => {
                  const IconComp = getCapabilityIcon(card.title, idx);
                  return (
                    <div
                      key={card.id || idx}
                      className="group rounded-2xl p-6 bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:shadow-purple-950/10 hover:border-purple-300 hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#623f99] flex items-center justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-[#623f99] group-hover:to-[#9a3f91] group-hover:text-white transition-all duration-300">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-[#0a1f44] group-hover:text-[#623f99] transition-colors mb-1.5">
                        {sanitize(card.title)}
                      </h3>
                      <p className={SOLUTION_THEME.typography.bodySmall}>
                        {sanitize(card.description)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 8 (PREVIOUS): INDUSTRY USE CASES (Strapi IDs: 777–782)
          ════════════════════════════════════════════════════════════════════════ */}
      {industrySections.length > 0 && (
        <BNPLIndustryCardsSection
          mainSection={industrySections[0]}
          allSections={industrySections}
        />
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 9 (PREVIOUS): FULL-LIFECYCLE CAPABILITIES (Strapi ID: 303)
          ════════════════════════════════════════════════════════════════════════ */}
      {secLifecycleCaps && (
        <section id="full-lifecycle-capabilities" className={SOLUTION_THEME.layout.sectionTint}>
          <div className={SOLUTION_THEME.layout.container}>
            <div className={SOLUTION_THEME.layout.headerWrapper}>
              <span className={SOLUTION_THEME.typography.eyebrowLight}>
                <Sparkles className="w-3.5 h-3.5 text-[#9a3f91]" />
                {sanitize(secLifecycleCaps.badge) || "FULL-LIFECYCLE CAPABILITIES"}
              </span>
              <h2 className={SOLUTION_THEME.typography.h2Light}>
                {sanitize(secLifecycleCaps.title) ||
                  "Technology That Powers the Entire Financing Lifecycle"}
              </h2>
              {secLifecycleCaps.description && (
                <p className={`${SOLUTION_THEME.typography.subtitleLight} max-w-2xl mx-auto`}>
                  {sanitize(secLifecycleCaps.description)}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {(secLifecycleCaps.cards || []).map((card: any, idx: number) => {
                const IconComp = getCapabilityIcon(card.title, idx);
                return (
                  <div
                    key={card.id || idx}
                    className="group rounded-3xl p-7 bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:shadow-purple-950/10 hover:border-purple-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-2xl bg-purple-50 text-[#623f99] flex items-center justify-center mb-5 group-hover:bg-gradient-to-r group-hover:from-[#623f99] group-hover:to-[#9a3f91] group-hover:text-white transition-all duration-300">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className={`${SOLUTION_THEME.typography.h3Card} mb-2 group-hover:text-[#623f99] transition-colors`}>
                        {sanitize(card.title)}
                      </h3>
                      <p className={SOLUTION_THEME.typography.bodySmall}>
                        {sanitize(card.description)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 10 (PREVIOUS): CONNECTED COMMERCE & CREDIT (Strapi ID: 2)
          ════════════════════════════════════════════════════════════════════════ */}
      {secSecurityGov && <ApiSecurityGovernanceSection data={secSecurityGov} />}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 11 (PREVIOUS): COMPLIANCE & ECOSYSTEM VALUE (feature_cards)
          ════════════════════════════════════════════════════════════════════════ */}
      {featureCards.length > 0 && (
        <section id="ecosystem-governance" className={SOLUTION_THEME.layout.sectionLight}>
          <div className={SOLUTION_THEME.layout.container}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div>
                  <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#9a3f91]" />
                    COMPLIANCE &amp; GOVERNANCE
                  </span>
                </div>
                <h2 className={`${SOLUTION_THEME.typography.h2Light} mb-4`}>
                  {featureCardsHeading}
                </h2>
                <p className={`${SOLUTION_THEME.typography.subtitleLight} mb-7`}>
                  {featureCardsDesc}
                </p>

                <div className="px-4 py-3 rounded-xl bg-[#faf8fd] border border-purple-100 flex items-center gap-3 self-start">
                  <div className="w-9 h-9 rounded-lg bg-purple-100 text-[#623f99] flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">
                      Audit Trail Standard
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#0a1f44]">
                      100% RBI Fair Practice &amp; DPDP Compliant
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {featureCards.map((card: any, cIdx: number) => {
                  const FallbackIcon = getCapabilityIcon(card.title, cIdx);
                  return (
                    <div
                      key={card.id || cIdx}
                      className="group rounded-2xl p-5 sm:p-6 bg-white border border-purple-100/90 shadow-sm hover:shadow-lg hover:border-purple-300 hover:-translate-y-0.5 transition-all duration-300 flex items-start gap-3.5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#623f99] flex items-center justify-center flex-shrink-0 group-hover:bg-gradient-to-r group-hover:from-[#623f99] group-hover:to-[#9a3f91] group-hover:text-white transition-all duration-300">
                        {card.icon?.url ? (
                          <div className="relative w-5 h-5">
                            <Image
                              src={toUrl(card.icon.url)}
                              alt={card.icon.alt || sanitize(card.title)}
                              fill
                              className="object-contain"
                              unoptimized
                            />
                          </div>
                        ) : (
                          <FallbackIcon className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-[#0a1f44] group-hover:text-[#623f99] transition-colors leading-snug">
                          {sanitize(card.title)}
                        </h3>
                        {card.description && (
                          <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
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
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 12: ANY ADDITIONAL DYNAMIC STRAPI SECTIONS
          ════════════════════════════════════════════════════════════════════════ */}
      {extraStrapiSections.length > 0 && (
        <div className="space-y-0">
          {extraStrapiSections.map((sec, idx) => (
            <SectionRenderer
              key={`bnpl-extra-${sec.id || idx}`}
              section={sec}
              solution={solution}
              solutionSlug="bnpl-product-suite"
              index={idx}
            />
          ))}
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 13: FREQUENTLY ASKED QUESTIONS (Strapi faq_section)
          ════════════════════════════════════════════════════════════════════════ */}
      {faqs.length > 0 && (
        <section id="faq" className={SOLUTION_THEME.layout.sectionTint}>
          <div className="max-w-4xl mx-auto relative z-10">
            <div className={SOLUTION_THEME.layout.headerWrapper}>
              <span className={SOLUTION_THEME.typography.eyebrowLight}>
                <FileCheck className="w-3.5 h-3.5 text-[#9a3f91]" />
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h2 className={SOLUTION_THEME.typography.h2Light}>{faqTitle}</h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq: any, idx: number) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.id || idx}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "border-purple-300 bg-white shadow-md shadow-purple-950/5"
                        : "border-slate-200/80 bg-white hover:border-purple-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full py-5 px-6 sm:px-7 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                    >
                      <span className="font-semibold text-sm sm:text-base text-[#0a1f44]">
                        {sanitize(faq.question)}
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
                      <div className="px-6 sm:px-7 pb-6 pt-2 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-purple-100/60">
                        <p className="whitespace-pre-line">{sanitize(faq.answer)}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 14: ENTERPRISE DEPLOYMENT CTA
          ════════════════════════════════════════════════════════════════════════ */}
      <section className={SOLUTION_THEME.layout.sectionDark}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#7c3aed]/25 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-10 w-96 h-96 rounded-full bg-[#e51ede]/20 blur-[140px]"
        />

        <div className="relative max-w-5xl mx-auto text-center z-10 space-y-6">
          <span className={SOLUTION_THEME.typography.eyebrowDark}>
            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            ENTERPRISE DEPLOYMENT
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.2] max-w-3xl mx-auto">
            Accelerate Your Checkout Lending with{" "}
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-transparent">
              iFLOW BNPL Suite
            </span>
          </h2>

          <p className={`${SOLUTION_THEME.typography.subtitleDark} max-w-2xl mx-auto`}>
            Empower merchants and consumers with instant credit line issuance, flexible repayment
            schedules, and sub-second underwriting.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link href="/book-a-demo" className={SOLUTION_THEME.buttons.primary}>
              <span>Schedule a Platform Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/solutions" className={SOLUTION_THEME.buttons.darkGhost}>
              <span>Explore All Solutions</span>
            </Link>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-purple-200/90 font-medium">
            {["Sub-Second Underwriting", "Merchant SDK Integrations", "100% RBI Digital Lending Compliant"].map(
              (metric, mIdx) => (
                <div key={mIdx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{metric}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
