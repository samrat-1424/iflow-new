"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionRenderer from "@/components/SectionRenderer";
import { SOLUTION_THEME } from "@/utils/solutionTheme";
import {
  Network,
  Share2,
  Building2,
  Users,
  LineChart,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Cpu,
  BrainCircuit,
  Coins,
  CreditCard,
  BarChart3,
  Activity,
  FileCheck,
  ChevronDown,
  FileText,
  Wallet,
  Landmark,
  Smartphone,
  Check,
  Search,
  Sliders,
  ShieldCheck,
  ArrowDown,
  Filter,
  LucideIcon,
} from "lucide-react";

interface DistributionViewProps {
  solution: any;
}

type LenderKey = "lenderA" | "lenderB" | "lenderC";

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
    .replace(/LT flow/gi, "iFLOW Network")
    .replace(/Loantap/gi, "iFLOW")
    .trim();
}

function parseBulletPoints(text: string | null | undefined): string[] {
  if (!text) return [];
  return sanitize(text)
    .split(/\n+/)
    .map((line) => line.replace(/^[-*•]\s*/, "").replace(/^#+\s*/, "").trim())
    .filter((line) => Boolean(line) && line.length > 2);
}

const CUSTOMER_JOURNEY_STEPS = [
  { id: 1, num: "01", label: "Choose product" },
  { id: 2, num: "02", label: "Verify mobile" },
  { id: 3, num: "03", label: "Add details" },
  { id: 4, num: "04", label: "Upload records" },
  { id: 5, num: "05", label: "View eligibility" },
  { id: 6, num: "06", label: "Submit application" },
] as const;

const BRE_LENDERS: Record<
  LenderKey,
  {
    name: string;
    subtitle: string;
    header: string;
    status: string;
    scoreMet: string;
    verdict: string;
    eligibleAmount: string;
    policyVersion: string;
    rules: { field: string; operator: string; value: string }[];
  }
> = {
  lenderA: {
    name: "Lender A",
    subtitle: "4 active rules",
    header: "LENDER A / BUSINESS LOAN",
    status: "Active",
    scoreMet: "4/4",
    verdict: "Eligible",
    eligibleAmount: "₹5,00,000",
    policyVersion: "BL-A.04",
    rules: [
      { field: "Applicant age", operator: "Between", value: "24 – 68 years" },
      { field: "Business vintage", operator: "Greater than", value: "24 months" },
      { field: "Monthly turnover", operator: "Greater than", value: "₹2,00,000" },
      { field: "Existing obligations", operator: "Less than", value: "Configured FOIR" },
    ],
  },
  lenderB: {
    name: "Lender B",
    subtitle: "Configured",
    header: "LENDER B / MSME WORKING CAPITAL",
    status: "Active",
    scoreMet: "4/4",
    verdict: "Eligible",
    eligibleAmount: "₹12,00,000",
    policyVersion: "WC-B.12",
    rules: [
      { field: "Bureau score", operator: "Greater than", value: "700+" },
      { field: "GST registration", operator: "Active for", value: "18+ months" },
      { field: "Avg bank balance", operator: "Greater than", value: "₹75,000" },
      { field: "Pin code status", operator: "Matches", value: "Serviceable zone" },
    ],
  },
  lenderC: {
    name: "Lender C",
    subtitle: "Configured",
    header: "LENDER C / SECURED & LAP",
    status: "Active",
    scoreMet: "3/4",
    verdict: "Conditional",
    eligibleAmount: "₹25,00,000",
    policyVersion: "LAP-C.09",
    rules: [
      { field: "Property LTV ratio", operator: "Up to", value: "65% valuation" },
      { field: "ITR filing vintage", operator: "Minimum", value: "2 consecutive years" },
      { field: "Entity constitution", operator: "Includes", value: "Prop / Pvt Ltd / LLP" },
      { field: "DSCR coverage", operator: "Greater than", value: "1.25x cashflow" },
    ],
  },
};

const ECOSYSTEM_INTEGRATIONS = [
  "eKYC",
  "GST",
  "Bank statement",
  "Udyam",
  "PAN",
  "Aadhaar",
  "eSign",
  "eNACH",
  "CERSAI",
  "CKYC",
];

const COMPARISON_ROWS = [
  {
    isolated: "Separate customer acquisition journeys",
    integrated: "Integrated digital loan journeys",
  },
  {
    isolated: "Manual lender eligibility checks",
    integrated: "Configurable lender-specific BRE evaluation",
  },
  {
    isolated: "Disconnected partner records",
    integrated: "Centralised partner management",
  },
  {
    isolated: "Fragmented lead visibility",
    integrated: "Unified lead and application tracking",
  },
  {
    isolated: "Manual commission tracking",
    integrated: "Structured commission and payout workflows",
  },
  {
    isolated: "Limited operational visibility",
    integrated: "Partner and lender dashboards",
  },
  {
    isolated: "Disconnected reporting",
    integrated: "Centralised MIS and export capabilities",
  },
];

export default function DistributionView({ solution }: DistributionViewProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState<string>("");
  const [journeyStep, setJourneyStep] = useState<number>(1);
  const [selectedProduct, setSelectedProduct] = useState<string>("Business Loan");
  const [selectedBreLender, setSelectedBreLender] = useState<LenderKey>("lenderA");

  const sections: any[] = (solution?.sections || []).filter(
    (s: any) => s?.display_location !== "only_main"
  );

  // ────────────────────────────────────────────────────────────────────────────
  // Section Finders from Strapi
  // ────────────────────────────────────────────────────────────────────────────
  const secOfferings =
    sections.find(
      (s) =>
        s.__component === "solution.partnership-models-section" ||
        String(s.title || "").toLowerCase().includes("our offerings") ||
        (Array.isArray(s.models) && s.models.length > 0)
    ) || {};

  const secWorkflow =
    sections.find(
      (s) =>
        s &&
        (s.__component === "solution.bnpl-workflow-section" ||
          String(s.title || "").toLowerCase().includes("partner lifecycle"))
    ) ||
    sections.find(
      (s) =>
        s &&
        (s.id === 11 ||
          (Array.isArray(s.left_features) && s.left_features.length > 0) ||
          (Array.isArray(s.right_features) && s.right_features.length > 0))
    ) ||
    {};

  const lifecycleSections = sections.filter(
    (s: any) =>
      s &&
      s.__component === "solution.feature-section" &&
      (String(s.badge || "").toLowerCase().includes("distribution lifecycle") ||
        (typeof s.id === "number" && s.id >= 783 && s.id <= 788) ||
        (s.image && s.features && String(s.features).includes("**")))
  );

  const handledIds = new Set(
    [
      secOfferings?.id,
      secWorkflow?.id,
      ...lifecycleSections.map((s: any) => s.id),
      ...sections
        .filter(
          (s: any) =>
            s &&
            (s.__component === "solution.bnpl-workflow-section" ||
              s.__component === "solution.partnership-models-section" ||
              s.__component === "solution.feature-section")
        )
        .map((s: any) => s.id),
    ].filter(Boolean)
  );
  const additionalSections = sections.filter(
    (s: any) => s && (!s.id || !handledIds.has(s.id))
  );

  // ────────────────────────────────────────────────────────────────────────────
  // Offerings & Product Architecture Data (From Strapi Section 0)
  // ────────────────────────────────────────────────────────────────────────────
  const offeringsTitle =
    sanitize(secOfferings.title) || "OUR OFFERINGS THROUGH OUR STRATEGIC PARTNERS";
  const offeringsSubtitle =
    sanitize(secOfferings.description) ||
    "Explore our wide range of offerings, meticulously designed to fulfill the distinct requirements of your customer network.";

  const rawModels =
    Array.isArray(secOfferings.models) && secOfferings.models.length > 0
      ? secOfferings.models
      : [
          {
            name: "Secured Loans",
            features:
              "- Home Loan\n- Loan Against Property\n- Loan against Security\n- CGTMSE\n- Overdraft/OD\n- Working Capital\n- Vehicle Finance/Refinance\n- Construction Finance",
          },
          {
            name: "Unsecured Loans",
            features:
              "- Personal Loans\n- Business Loans\n- Education Loans\n- CGTMSE\n- Overdraft/DOD\n- Invoice Financing",
          },
          {
            name: "Investments",
            features:
              "- Mutual Funds\n- Bonds and Debentures\n- Fixed Deposits\n- Portfolio Management Services (PMS)",
          },
        ];

  const modelCategoryMeta: Record<
    string,
    { badge: string; icon: LucideIcon; metric: string; metricLabel: string }
  > = {
    secured: {
      badge: "COLLATERAL-BACKED LENDING",
      icon: Building2,
      metric: "Up to ₹50 Cr",
      metricLabel: "Ticket Size",
    },
    unsecured: {
      badge: "CASH-FLOW & WORKING CAPITAL",
      icon: Wallet,
      metric: "< 24 Hrs",
      metricLabel: "Sanction TAT",
    },
    investments: {
      badge: "WEALTH & CAPITAL SOLUTIONS",
      icon: LineChart,
      metric: "Institutional",
      metricLabel: "Asset Grade",
    },
  };

  const offeringsCards = rawModels.map((m: any, idx: number) => {
    const rawName = sanitize(m.name || m.title || `Offering ${idx + 1}`);
    const nameLower = rawName.toLowerCase();
    const key = nameLower.includes("unsecured")
      ? "unsecured"
      : nameLower.includes("invest")
      ? "investments"
      : "secured";
    const meta = modelCategoryMeta[key];
    const items = parseBulletPoints(m.features);

    return {
      id: m.id || idx,
      name: rawName,
      badge: meta.badge,
      icon: meta.icon,
      metric: meta.metric,
      metricLabel: meta.metricLabel,
      items:
        items.length > 0
          ? items
          : ["Comprehensive lender network", "Competitive partner payout rates"],
    };
  });

  // ────────────────────────────────────────────────────────────────────────────
  // End-to-End Partner Lifecycle Journey Data (From Strapi Section 1)
  // ────────────────────────────────────────────────────────────────────────────
  const legacyLifecycleSubtitle =
    "a unified distribution architecture connecting lead-gen partners, origination engines, automated bre decisioning, and institutional capital partners in real time.";
  const workflowBadge =
    sanitize(lifecycleSections[0]?.badge) ||
    sanitize(secWorkflow.badge) ||
    "THE DISTRIBUTION LIFECYCLE";
  const workflowTitle =
    sanitize(secWorkflow.title) || "End-to-End Partner Lifecycle Journey";
  const rawWorkflowSubtitle =
    sanitize(lifecycleSections[0]?.description) || sanitize(secWorkflow.description);
  const workflowSubtitle =
    rawWorkflowSubtitle.toLowerCase() === legacyLifecycleSubtitle ? "" : rawWorkflowSubtitle;
  const workflowImg = toUrl(
    secWorkflow.image?.url ||
      "/uploads/67a4873fe9bbf8694ebc694d_user_interface_1_p_500_4ab86ea618.png"
  );

  const rawLeft = Array.isArray(secWorkflow.left_features) ? secWorkflow.left_features : [];
  const rawRight = Array.isArray(secWorkflow.right_features) ? secWorkflow.right_features : [];

  const defaultJourneySteps = [
    {
      idx: "01",
      badge: "LEAD GENERATION & SOURCING",
      title: "Apply Now, Flow & Lead-Gen Partners",
      subtitle: "",
      desc: "Connect direct selling agents, digital aggregators, and referral partners via white-label portals and open lending APIs.",
      icon: Smartphone,
      metric: "Omnichannel",
      metricLabel: "Capture",
      points: [
        "Dynamic digital application forms with instant mobile OTP verification",
        "Configurable partner attribution tagging and referral link generation",
        "Drop-off capture with automated re-engagement notifications",
      ],
    },
    {
      idx: "02",
      badge: "DECISIONING & INTELLIGENT MATCHING",
      title: "Rule Engine & Policy Segmentation",
      subtitle: "",
      desc: "Evaluate applicant credit profiles, eligibility filters, and risk thresholds to match borrowers with approving lenders.",
      icon: BrainCircuit,
      metric: "< 95ms",
      metricLabel: "Decision Latency",
      points: [
        "Multi-bureau credit score assessment across CIBIL, Experian, & CRIF",
        "Algorithmic match-making against live lender underwriting appetites",
        "Instant rejection filtering preventing unnecessary bureau enquiries",
      ],
    },
    {
      idx: "03",
      badge: "CAPITAL & ORIGINATION LAYER",
      title: "Originating BC & Capital Partners",
      subtitle: "",
      desc: "Facilitate tripartite co-lending alignments, BC originator handoffs, and institutional balance sheet allocation.",
      icon: Landmark,
      metric: "Multi-Lender",
      metricLabel: "Syndication",
      points: [
        "Simultaneous co-lending eligibility screening (80:20 & 90:10 ratios)",
        "Automated loan file compilation with digital KYC verification",
        "Direct API handoff into partner core banking and origination systems",
      ],
    },
    {
      idx: "04",
      badge: "LENDER NETWORK ALLOCATION",
      title: "Lending Partners Ecosystem",
      subtitle: "",
      desc: "",
      icon: Network,
      metric: "50+ Lenders",
      metricLabel: "Ecosystem",
      points: [
        "Dynamic ticket size routing from micro-loans up to ₹50 Cr corporate debt",
        "Real-time lender underwriting webhooks with instantaneous in-principle sanction",
        "Dedicated institutional credit review workbenches with document OCR",
      ],
    },
    {
      idx: "05",
      badge: "UNIFIED SERVICING INTERFACE",
      title: "One Platform Multi-Product Hub",
      subtitle: "",
      desc: "Consolidate personal, MSME, secured, vehicle, and investment products into an all-in-one partner command center.",
      icon: Layers,
      metric: "100% Unified",
      metricLabel: "Interface",
      points: [
        "Single-sign-on (SSO) partner dashboard with role-based branch hierarchies",
        "Comprehensive product catalog with live interest rate and term calculators",
        "White-label customer portals for partner brand differentiation",
      ],
    },
    {
      idx: "06",
      badge: "REAL-TIME TRACKING & GOVERNANCE",
      title: "Know Your Application & Status MIS",
      subtitle: "",
      desc: "Provide end-to-end visibility for partners, loan applicants, and internal operations teams with live status webhooks.",
      icon: Activity,
      metric: "Real-Time",
      metricLabel: "Visibility",
      points: [
        "Real-time milestone push notifications via SMS, WhatsApp, and email",
        "Automated commission ledger calculation with slab-based incentives",
        "Granular audit logs compliant with RBI Digital Lending guidelines",
      ],
    },
  ];

  const journeySteps = defaultJourneySteps.map((step, idx) => {
    const strapiSec = lifecycleSections[idx];
    if (strapiSec) {
      let title = "";
      let subtitle = "";
      if (strapiSec.features) {
        const rawF = String(strapiSec.features);
        const boldMatch = rawF.match(/\*\*([^*]+)\*\*/);
        if (boldMatch) {
          title = boldMatch[1].trim();
          subtitle = rawF.replace(boldMatch[0], "").trim();
        } else {
          subtitle = rawF.trim();
        }
      }
      const rawImgUrl = strapiSec.image?.url || strapiSec.image?.data?.attributes?.url;
      const stepImg = rawImgUrl ? toUrl(rawImgUrl) : null;
      const parsedSubtitle =
        sanitize(subtitle).toLowerCase() === legacyLifecycleSubtitle
          ? ""
          : sanitize(subtitle);

      return {
        ...step,
        title: sanitize(title) || sanitize(strapiSec.title) || step.title,
        subtitle: parsedSubtitle,
        image: stepImg || workflowImg,
      };
    }

    let strapiItem = null;
    if (idx < 3 && rawLeft[idx]) {
      strapiItem = rawLeft[idx];
    } else if (idx >= 3 && rawRight[idx - 3]) {
      strapiItem = rawRight[idx - 3];
    }

    if (strapiItem) {
      return {
        ...step,
        title: sanitize(strapiItem.title) || step.title,
        subtitle: sanitize(strapiItem.description) || step.subtitle,
        image: workflowImg,
      };
    }
    return {
      ...step,
      image: workflowImg,
    };
  });

  // ────────────────────────────────────────────────────────────────────────────
  // 12 Enterprise Distribution Capabilities
  // ────────────────────────────────────────────────────────────────────────────
  const distributionModules = [
    {
      title: "Omnichannel Partner Portals",
      description:
        "Branded web and mobile application portals for direct selling agents, corporate distributors, and field executives with biometric authentication.",
      category: "Partner Management",
      icon: Smartphone,
    },
    {
      title: "Multi-Tier Sub-Agent Hierarchy",
      description:
        "Manage master distributors, regional branches, franchise networks, and individual agents with granular access controls and performance scorecards.",
      category: "Partner Management",
      icon: Users,
    },
    {
      title: "Instant Digital Partner Onboarding",
      description:
        "Paperless partner registration with automated Aadhaar, PAN, GST verification, bank penny-drop validation, and digital agreement e-sign.",
      category: "Partner Management",
      icon: FileCheck,
    },
    {
      title: "Configurable Rule Engine (BRE)",
      description:
        "Visual policy matrix matching applicants based on credit score, FOIR, PIN code serviceability, business turnover, and vintage filters.",
      category: "Underwriting & BRE",
      icon: BrainCircuit,
    },
    {
      title: "Parallel Credit Bureau Ingestion",
      description:
        "Simultaneous API inquiry across CIBIL, Experian, Equifax, and CRIF High Mark with consolidated summary metrics and duplicate lead detection.",
      category: "Underwriting & BRE",
      icon: Activity,
    },
    {
      title: "Document OCR & AI Validation",
      description:
        "Automated extraction and authenticity verification for bank statements, GST returns, ITR filings, salary slips, and business KYC docs.",
      category: "Underwriting & BRE",
      icon: Cpu,
    },
    {
      title: "Comprehensive Multi-Product Catalog",
      description:
        "Standardized digital product masters covering home loans, business lines, personal credit, education loans, and mutual fund investments.",
      category: "Product & Catalog",
      icon: Layers,
    },
    {
      title: "Dynamic Loan Rate & EMI Calculators",
      description:
        "Interactive comparison simulators allowing partners to compare tenure, interest rates, processing fees, and net payouts across all lenders.",
      category: "Product & Catalog",
      icon: Coins,
    },
    {
      title: "Lender Appetite Matrix",
      description:
        "Real-time synchronization with bank credit limits, target product segments, and branch capacities to optimize loan allocation efficiency.",
      category: "Product & Catalog",
      icon: Landmark,
    },
    {
      title: "Automated Commission Calculation",
      description:
        "Configurable payout models supporting flat percentages, slab-based incentives, milestone volume bonuses, and automated TDS deductions.",
      category: "Settlements & MIS",
      icon: CreditCard,
    },
    {
      title: "Escrow Banking & T+0 Settlement",
      description:
        "Direct integration with nodal bank accounts and payment gateways for instant, audited partner commission transfers upon loan disbursement.",
      category: "Settlements & MIS",
      icon: Wallet,
    },
    {
      title: "Real-Time Application Status Webhooks",
      description:
        "Bi-directional webhooks and event streaming keeping partners, borrowers, and lender ops teams aligned at every loan lifecycle milestone.",
      category: "Settlements & MIS",
      icon: BarChart3,
    },
  ];

  const categories = [
    "all",
    "Partner Management",
    "Underwriting & BRE",
    "Product & Catalog",
    "Settlements & MIS",
  ];

  const filteredModules =
    activeTab === "all"
      ? distributionModules
      : distributionModules.filter((m) => m.category === activeTab);

  // ────────────────────────────────────────────────────────────────────────────
  // FAQ Data (Direct from Strapi CMS)
  // ────────────────────────────────────────────────────────────────────────────
  const faqTitle = sanitize(solution?.faq_section?.title) || "You Ask. We Answer!";
  const defaultFaqs = [
    {
      id: 1,
      question: "What is the Distribution model in digital lending?",
      answer:
        "The Distribution model enables partners such as financial institutions, fintech platforms, aggregators, and DSAs to distribute loan products to their customers through a seamless digital platform. It helps lenders expand their reach while allowing partners to offer financing solutions efficiently.",
    },
    {
      id: 2,
      question: "Who can become a distribution partner?",
      answer:
        "Banks, NBFCs, fintech companies, marketplaces, aggregators, DSAs, and digital platforms with access to customer networks can become distribution partners to monetize their customer base with pre-qualified credit products.",
    },
    {
      id: 3,
      question: "What types of loans can be distributed through the platform?",
      answer:
        "Partners can distribute a comprehensive multi-product suite including MSME business loans, personal loans, home loans, loans against property, working capital finance, vehicle loans, and investment products.",
    },
    {
      id: 4,
      question: "What support is provided to distribution partners?",
      answer:
        "Partners receive dedicated digital onboarding support, open REST APIs, turnkey web and mobile portals, training resources, and real-time commission reconciliation tools.",
    },
    {
      id: 5,
      question: "How quickly are loans processed and disbursed?",
      answer:
        "With automated digital verification, instant bureau scoring, and rule-based matching, loan sanction offers can happen in under 3 minutes, with fund disbursal executed within hours.",
    },
  ];

  const strapiFaqs =
    solution?.faq_section?.faqs && solution.faq_section.faqs.length > 0
      ? solution.faq_section.faqs.map((f: any) => ({
          id: f.id,
          question: sanitize(f.question),
          answer: sanitize(f.answer),
        }))
      : defaultFaqs;

  const visibleFaqs = strapiFaqs.filter((f: any) => {
    if (!faqSearch.trim()) return true;
    const q = f.question.toLowerCase();
    const a = f.answer.toLowerCase();
    const query = faqSearch.toLowerCase();
    return q.includes(query) || a.includes(query);
  });

  const activeBre = BRE_LENDERS[selectedBreLender];

  return (
    <div
      className="min-h-screen bg-white text-[#0a1f44] antialiased selection:bg-purple-100 selection:text-[#3B1259]"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: TWO SIDES. ONE PLATFORM. (Customer Marketplace + Operations)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="two-sides-platform"
        aria-labelledby="two-sides-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={`${SOLUTION_THEME.layout.container} space-y-12`}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              TWO SIDES. ONE PLATFORM.
            </span>
            <h2 id="two-sides-heading" className={SOLUTION_THEME.typography.h2Light}>
              One Platform. Two Powerful Distribution Capabilities
            </h2>
            <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
              Give customers a modern multi-lender journey while giving your distribution teams the
              operational control to manage every application.
            </p>
          </div>

          {/* 01 / CUSTOMER EXPERIENCE CARD */}
          <div className="rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-950/5 p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left 6 Cols */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#9a3f91] mb-3">
                    01 / CUSTOMER EXPERIENCE
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0a1f44] tracking-tight leading-snug mb-3">
                    Launch Your Own Multi-Lender Loan Marketplace
                  </h3>
                  <p className={SOLUTION_THEME.typography.bodyText}>
                    Enable your organisation to offer a structured digital loan discovery and
                    application experience through its own website or channel—with customer details
                    evaluated through configured lender-specific BRE rules.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-1">
                  {[
                    "Partner-branded digital journey",
                    "Multiple loan product selection",
                    "OTP mobile verification",
                    "Personal and business data capture",
                    "Financial document collection",
                    "Lender-specific BRE evaluation",
                    "Lender-wise offer presentation",
                    "Application routing",
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium"
                    >
                      <Check className="w-4 h-4 text-[#9a3f91] mt-0.5 shrink-0 stroke-[2.5]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 6 Cols: Interactive 6-Step Partner Loans Simulator */}
              <div className="lg:col-span-6 flex flex-col items-center">
                {/* 6 Step Selector Pills */}
                <div className="w-full max-w-md grid grid-cols-3 gap-2 mb-5">
                  {CUSTOMER_JOURNEY_STEPS.map((st) => {
                    const isActive = journeyStep === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setJourneyStep(st.id)}
                        className={`px-2.5 py-2 rounded-lg border text-left text-[11px] font-medium transition-all cursor-pointer truncate ${
                          isActive
                            ? "border-[#623f99] bg-purple-50 text-[#3B1259] font-semibold shadow-2xs"
                            : "border-slate-200 bg-white text-slate-500 hover:border-purple-200 hover:text-[#623f99]"
                        }`}
                      >
                        <span className="font-mono text-[10px] mr-1 opacity-70">{st.num}</span>
                        {st.label}
                      </button>
                    );
                  })}
                </div>

                {/* Simulated Device Preview Card */}
                <div className="w-full max-w-[360px] rounded-3xl border-[6px] border-[#3B1259] bg-white shadow-2xl shadow-purple-950/15 overflow-hidden">
                  {/* Top Bar */}
                  <div className="px-5 py-3 border-b border-purple-100 flex items-center justify-between bg-[#fcfaff]">
                    <span className="w-5 h-1.5 rounded-full bg-purple-200" />
                    <span className="text-xs font-bold text-[#0a1f44]">Partner Loans</span>
                    <span className="text-xs text-slate-400">•••</span>
                  </div>

                  {/* Interactive Body */}
                  <div className="p-5 sm:p-6 space-y-4 min-h-[285px] flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#9a3f91] block mb-1">
                        STEP {journeyStep} OF 6
                      </span>

                      {journeyStep === 1 && (
                        <>
                          <h4 className="text-lg font-bold text-[#0a1f44] mb-1">Choose product</h4>
                          <p className="text-xs text-slate-500 mb-4">
                            Personal, business, gold and other configured loans.
                          </p>
                          <div className="grid grid-cols-2 gap-2.5">
                            {["Personal Loan", "Business Loan", "Gold Loan", "Other products"].map(
                              (prod) => {
                                const isChosen = selectedProduct === prod;
                                return (
                                  <button
                                    key={prod}
                                    type="button"
                                    onClick={() => setSelectedProduct(prod)}
                                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                                      isChosen
                                        ? "border-[#623f99] bg-purple-50/90 text-[#3B1259]"
                                        : "border-slate-200 bg-white text-slate-600 hover:border-purple-200"
                                    }`}
                                  >
                                    <FileText
                                      className={`w-4 h-4 mb-2 ${
                                        isChosen ? "text-[#623f99]" : "text-slate-400"
                                      }`}
                                    />
                                    <span className="text-[11px] font-semibold block">{prod}</span>
                                  </button>
                                );
                              }
                            )}
                          </div>
                        </>
                      )}

                      {journeyStep === 2 && (
                        <>
                          <h4 className="text-lg font-bold text-[#0a1f44] mb-1">Verify mobile</h4>
                          <p className="text-xs text-slate-500 mb-4">
                            Consent-driven OTP verification for {selectedProduct}.
                          </p>
                          <div className="space-y-3">
                            <div className="p-3 rounded-xl border border-purple-100 bg-[#faf8fd]">
                              <span className="text-[10px] text-slate-400 uppercase block">
                                Mobile Number
                              </span>
                              <span className="text-sm font-semibold text-[#0a1f44]">
                                +91 98••• ••410
                              </span>
                            </div>
                            <div className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/60 flex items-center justify-between">
                              <span className="text-xs font-semibold text-emerald-700">
                                OTP Verified (482190)
                              </span>
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            </div>
                          </div>
                        </>
                      )}

                      {journeyStep === 3 && (
                        <>
                          <h4 className="text-lg font-bold text-[#0a1f44] mb-1">Add details</h4>
                          <p className="text-xs text-slate-500 mb-4">
                            Capture applicant KYC, entity vintage &amp; monthly turnover.
                          </p>
                          <div className="space-y-2.5 text-xs">
                            <div className="p-2.5 rounded-lg border border-slate-200 flex justify-between">
                              <span className="text-slate-500">PAN / GSTIN</span>
                              <span className="font-semibold text-[#0a1f44]">Verified</span>
                            </div>
                            <div className="p-2.5 rounded-lg border border-slate-200 flex justify-between">
                              <span className="text-slate-500">Monthly Turnover</span>
                              <span className="font-semibold text-[#0a1f44]">₹ 3,40,000</span>
                            </div>
                            <div className="p-2.5 rounded-lg border border-slate-200 flex justify-between">
                              <span className="text-slate-500">Requested Limit</span>
                              <span className="font-semibold text-[#623f99]">₹ 5,00,000</span>
                            </div>
                          </div>
                        </>
                      )}

                      {journeyStep === 4 && (
                        <>
                          <h4 className="text-lg font-bold text-[#0a1f44] mb-1">Upload records</h4>
                          <p className="text-xs text-slate-500 mb-4">
                            Fetch via Account Aggregator / GST or upload statements.
                          </p>
                          <div className="space-y-2.5 text-xs">
                            <div className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/50 flex items-center justify-between">
                              <span className="font-medium text-slate-700">6M Bank Statement</span>
                              <span className="font-semibold text-emerald-700">Fetched ✓</span>
                            </div>
                            <div className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/50 flex items-center justify-between">
                              <span className="font-medium text-slate-700">GSTR-3B Summary</span>
                              <span className="font-semibold text-emerald-700">Validated ✓</span>
                            </div>
                          </div>
                        </>
                      )}

                      {journeyStep === 5 && (
                        <>
                          <h4 className="text-lg font-bold text-[#0a1f44] mb-1">View eligibility</h4>
                          <p className="text-xs text-slate-500 mb-4">
                            Multi-lender BRE evaluation results.
                          </p>
                          <div className="space-y-2.5 text-xs">
                            <div className="p-3 rounded-xl border border-[#623f99] bg-purple-50/70 flex items-center justify-between">
                              <div>
                                <span className="font-bold text-[#3B1259] block">Lender A</span>
                                <span className="text-[11px] text-slate-500">BRE 4/4 Rules Met</span>
                              </div>
                              <span className="font-bold text-[#623f99]">₹ 5,00,000</span>
                            </div>
                            <div className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between">
                              <div>
                                <span className="font-bold text-[#0a1f44] block">Lender B</span>
                                <span className="text-[11px] text-slate-500">BRE Matched</span>
                              </div>
                              <span className="font-bold text-[#0a1f44]">₹ 4,25,000</span>
                            </div>
                          </div>
                        </>
                      )}

                      {journeyStep === 6 && (
                        <>
                          <h4 className="text-lg font-bold text-[#0a1f44] mb-1">
                            Submit application
                          </h4>
                          <p className="text-xs text-slate-500 mb-4">
                            Application routed directly to Lender A LOS.
                          </p>
                          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/60 text-center space-y-1.5">
                            <CheckCircle2 className="w-7 h-7 text-emerald-600 mx-auto" />
                            <span className="text-xs font-bold text-emerald-800 block">
                              Application #APP-88412 Routed
                            </span>
                            <span className="text-[11px] text-slate-600 block">
                              Live tracking active in Partner Dashboard
                            </span>
                          </div>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setJourneyStep((prev) => (prev >= 6 ? 1 : prev + 1))}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white text-xs font-bold flex items-center justify-center gap-2 hover:opacity-95 transition-opacity cursor-pointer shadow-sm"
                    >
                      <span>{journeyStep === 6 ? "Restart preview" : "Continue"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 02 / DISTRIBUTION OPERATIONS DARK CARD */}
          <div
            className={`rounded-3xl ${SOLUTION_THEME.colors.surfaceDarkGradient} text-white p-6 sm:p-10 lg:p-12 shadow-2xl shadow-purple-950/25 border border-purple-400/20 overflow-hidden`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left 6 Cols: Embedded Distribution Dashboard UI */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-white text-[#0a1f44] shadow-2xl overflow-hidden border border-purple-200/30 grid grid-cols-12">
                  {/* Dark Mini Sidebar */}
                  <div className="col-span-4 sm:col-span-3 bg-[#240a37] text-white p-3.5 space-y-4">
                    <span className="text-xs font-extrabold tracking-wider block px-1">iFLOW</span>
                    <div className="space-y-1 text-[10px]">
                      {[
                        { label: "Dashboard", active: true },
                        { label: "Partners", active: false },
                        { label: "Lenders", active: false },
                        { label: "Leads", active: false },
                        { label: "Applications", active: false },
                        { label: "Commission", active: false },
                        { label: "Payouts", active: false },
                        { label: "Reports", active: false },
                      ].map((nav) => (
                        <div
                          key={nav.label}
                          className={`px-2 py-1.5 rounded-md truncate ${
                            nav.active
                              ? "bg-white/15 text-white font-semibold"
                              : "text-purple-200/70"
                          }`}
                        >
                          {nav.label}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* White Main Dashboard Area */}
                  <div className="col-span-8 sm:col-span-9 p-4 sm:p-5 space-y-4 bg-[#fcfaff]">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block">
                          OPERATIONS OVERVIEW
                        </span>
                        <h4 className="text-sm font-bold text-[#0a1f44]">Distribution dashboard</h4>
                      </div>
                      <span className="w-7 h-7 rounded-full bg-purple-100 text-[#623f99] text-[10px] font-bold flex items-center justify-center">
                        AK
                      </span>
                    </div>

                    {/* KPI Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { label: "Total leads", val: "2,486", sub: "+12.4%", tone: "text-emerald-600" },
                        { label: "Applications", val: "1,842", sub: "+8.2%", tone: "text-emerald-600" },
                        { label: "Sanctioned", val: "684", sub: "+5.8%", tone: "text-emerald-600" },
                        { label: "Pending payouts", val: "₹4.8L", sub: "18 records", tone: "text-slate-400" },
                      ].map((kpi) => (
                        <div
                          key={kpi.label}
                          className="p-2.5 rounded-xl bg-white border border-purple-100 shadow-2xs"
                        >
                          <span className="text-[9px] text-slate-400 block truncate">{kpi.label}</span>
                          <span className="text-sm font-extrabold text-[#0a1f44] block mt-0.5">
                            {kpi.val}
                          </span>
                          <span className={`text-[9px] font-semibold ${kpi.tone}`}>{kpi.sub}</span>
                        </div>
                      ))}
                    </div>

                    {/* Charts Row */}
                    <div className="grid grid-cols-12 gap-2.5">
                      <div className="col-span-7 p-3 rounded-xl bg-white border border-purple-100">
                        <div className="flex justify-between text-[9px] mb-2">
                          <span className="font-semibold text-[#0a1f44]">Application trend</span>
                          <span className="text-slate-400">Last 6 months</span>
                        </div>
                        <div className="h-14 flex items-end gap-2 pt-2">
                          {[42, 54, 48, 72, 64, 82].map((h, i) => (
                            <div
                              key={i}
                              className="flex-1 rounded-t-md bg-gradient-to-t from-[#623f99] to-[#9a3f91]"
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="col-span-5 p-3 rounded-xl bg-white border border-purple-100 flex flex-col justify-between">
                        <span className="text-[9px] font-semibold text-[#0a1f44] block">
                          Application status
                        </span>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-11 h-11 rounded-full border-[5px] border-[#623f99] border-t-purple-200 flex items-center justify-center shrink-0">
                            <span className="text-[8px] font-bold text-[#0a1f44]">1,842</span>
                          </div>
                          <div className="text-[8px] text-slate-500 space-y-0.5">
                            <div>• Received</div>
                            <div>• Sanctioned</div>
                            <div>• Incomplete</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Recent Applications Mini Table */}
                    <div className="p-3 rounded-xl bg-white border border-purple-100">
                      <div className="flex justify-between text-[9px] font-semibold text-[#0a1f44] mb-2">
                        <span>Recent applications</span>
                        <span className="text-[#623f99]">View all</span>
                      </div>
                      <div className="space-y-1.5 text-[9px]">
                        {[
                          {
                            id: "LD-1001",
                            name: "Customer A",
                            type: "Business Loan",
                            lender: "Lender A",
                            badge: "Received",
                            cls: "bg-purple-100 text-[#623f99]",
                          },
                          {
                            id: "LD-1002",
                            name: "Customer B",
                            type: "Personal Loan",
                            lender: "Lender B",
                            badge: "Sanctioned",
                            cls: "bg-emerald-100 text-emerald-700",
                          },
                          {
                            id: "LD-1003",
                            name: "Customer C",
                            type: "Business Loan",
                            lender: "Lender A",
                            badge: "Incomplete",
                            cls: "bg-amber-100 text-amber-700",
                          },
                        ].map((row) => (
                          <div
                            key={row.id}
                            className="flex items-center justify-between gap-2 py-1 border-t border-slate-100"
                          >
                            <span className="text-slate-400 font-mono">{row.id}</span>
                            <span className="font-semibold text-[#0a1f44]">{row.name}</span>
                            <span className="text-slate-500 hidden sm:inline">{row.type}</span>
                            <span className="text-slate-500">{row.lender}</span>
                            <span className={`px-2 py-0.5 rounded-full font-semibold ${row.cls}`}>
                              {row.badge}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 6 Cols: 01–05 Feature Stack */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-fuchsia-300 mb-3">
                    02 / DISTRIBUTION OPERATIONS
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug mb-3">
                    Manage Your Entire Loan Distribution Network from One Dashboard
                  </h3>
                  <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed">
                    Provide every sourcing organisation with a centralised backend for customers,
                    leads, lender relationships, partner users, commissions, payouts and MIS.
                  </p>
                </div>

                <div className="divide-y divide-white/15 border-t border-white/15">
                  {[
                    {
                      num: "01",
                      title: "Centralised lead management",
                      desc: "Digital and file-based lead visibility across partners.",
                    },
                    {
                      num: "02",
                      title: "Application tracking",
                      desc: "Lender-wise stages, details and document access.",
                    },
                    {
                      num: "03",
                      title: "Partner & user management",
                      desc: "Multiple logins with role-based permissions.",
                    },
                    {
                      num: "04",
                      title: "Commission operations",
                      desc: "Configured fees, payout initiation and reconciliation.",
                    },
                    {
                      num: "05",
                      title: "Reports & MIS",
                      desc: "Partner-wise and lender-wise exports and analysis.",
                    },
                  ].map((item) => (
                    <div key={item.num} className="py-3.5 flex items-start gap-4">
                      <span className="text-xs font-mono font-bold text-fuchsia-300 mt-1">
                        {item.num}
                      </span>
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-white">{item.title}</h4>
                        <p className="text-xs sm:text-sm text-purple-200/80 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 2: STRATEGIC OFFERINGS (Strapi Driven Section 0)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="partner-offerings"
        aria-labelledby="offerings-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              <Layers className="w-3.5 h-3.5 text-[#9a3f91]" />
              MULTI-PRODUCT ARCHITECTURE
            </span>
            <h2 id="offerings-heading" className={SOLUTION_THEME.typography.h2Light}>
              {offeringsTitle}
            </h2>
            <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
              {offeringsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {offeringsCards.map((card: any) => {
              const IconComp = card.icon;
              return (
                <div
                  key={card.id}
                  className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white via-white to-purple-50/20 p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-purple-950/10 hover:border-purple-300 overflow-hidden"
                >
                  <div className="absolute top-0 left-8 right-8 h-1 rounded-b-full bg-gradient-to-r from-[#623f99] to-[#9a3f91] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-purple-50 text-[#623f99] border border-purple-200/60 flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-[#623f99] group-hover:to-[#9a3f91] group-hover:text-white transition-all duration-300 shadow-2xs">
                        <IconComp className="w-7 h-7" />
                      </div>
                      <span className="font-mono text-[10px] font-bold text-[#9a3f91] bg-purple-50/80 border border-purple-200/60 px-3 py-1 rounded-full uppercase tracking-wider">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className={`${SOLUTION_THEME.typography.h3Card} text-lg sm:text-xl mb-2 group-hover:text-[#623f99] transition-colors`}>
                      {card.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mb-6 font-medium">
                      Multi-lender institutional fulfillment across risk categories
                    </p>

                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      {card.items.map((prod: any, pIdx: number) => (
                        <div key={pIdx} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </div>
                          <span className="text-xs sm:text-sm font-semibold text-slate-700">
                            {prod}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">
                        {card.metricLabel}
                      </span>
                      <span className="text-sm font-bold text-[#623f99]">{card.metric}</span>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-purple-50 group-hover:bg-gradient-to-r group-hover:from-[#623f99] group-hover:to-[#9a3f91] text-[#623f99] group-hover:text-white flex items-center justify-center transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 3: CORE DIFFERENTIATOR (Configurable Lender BRE Studio)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="configurable-bre"
        aria-labelledby="bre-heading"
        className={SOLUTION_THEME.layout.sectionDark}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-12 w-96 h-96 rounded-full bg-[#e51ede]/15 blur-[140px]"
        />
        <div className={`${SOLUTION_THEME.layout.container} relative z-10`}>
          {/* Top Split Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <span className={`${SOLUTION_THEME.typography.eyebrowDark} mb-4`}>
                CORE DIFFERENTIATOR
              </span>
              <h2 id="bre-heading" className={`${SOLUTION_THEME.typography.h2Dark} mb-3`}>
                Intelligent Lender Eligibility Evaluation with Configurable BRE Rules
              </h2>
              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-2xl">
                Evaluate each application against the individual eligibility parameters and product
                requirements configured for participating lenders.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-purple-100">
              {[
                "Individual lender configurations",
                "Editable policy parameters",
                "Lender-wise qualification outcomes",
                "Outcome-based routing support",
              ].map((pt) => (
                <div key={pt} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-fuchsia-300 mt-0.5 shrink-0 stroke-[2.5]" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive White BRE Rule Studio Card */}
          <div className="rounded-3xl bg-white text-[#0a1f44] shadow-2xl border border-purple-200/40 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Participating Lenders Sidebar */}
            <div className="lg:col-span-3 bg-[#faf8fd] border-b lg:border-b-0 lg:border-r border-purple-100 p-5 sm:p-6">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-4">
                PARTICIPATING LENDERS
              </span>
              <div className="space-y-2.5">
                {(Object.keys(BRE_LENDERS) as LenderKey[]).map((key, idx) => {
                  const item = BRE_LENDERS[key];
                  const isActive = selectedBreLender === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedBreLender(key)}
                      className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                        isActive
                          ? "bg-white border-[#623f99] shadow-sm"
                          : "bg-transparent border-transparent hover:bg-white/80 hover:border-purple-100"
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                          isActive
                            ? "bg-purple-100 text-[#623f99]"
                            : "bg-slate-200/70 text-slate-500"
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <div>
                        <span className="text-xs font-bold text-[#0a1f44] block">{item.name}</span>
                        <span className="text-[10px] text-slate-400 block">{item.subtitle}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Rules Matrix */}
            <div className="lg:col-span-6 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-purple-100">
              <div className="flex items-start justify-between gap-3 mb-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                    {activeBre.header}
                  </span>
                  <h3 className="text-lg font-bold text-[#0a1f44]">
                    Eligibility rule configuration
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                  {activeBre.status}
                </span>
              </div>

              <div className="space-y-3">
                {activeBre.rules.map((rule) => (
                  <div
                    key={rule.field}
                    className="p-3.5 rounded-xl border border-purple-100 bg-white flex flex-wrap items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-3 min-w-[160px]">
                      <span className="text-[10px] font-mono font-bold text-[#9a3f91] uppercase">
                        AND
                      </span>
                      <span className="font-semibold text-[#0a1f44]">{rule.field}</span>
                    </div>
                    <span className="text-slate-400">{rule.operator}</span>
                    <span className="px-3 py-1.5 rounded-lg bg-[#faf8fd] border border-purple-100 font-semibold text-[#0a1f44]">
                      {rule.value}
                    </span>
                  </div>
                ))}

                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-dashed border-purple-200 text-xs font-medium text-slate-500">
                    + Add condition
                  </span>
                </div>
              </div>
            </div>

            {/* Right Gauge Summary */}
            <div className="lg:col-span-3 p-6 sm:p-8 bg-[#fcfaff] flex flex-col justify-between items-center text-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                SAMPLE EVALUATION
              </span>

              <div className="my-6 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full border-[7px] border-emerald-600 flex flex-col items-center justify-center mb-3 bg-white shadow-inner">
                  <span className="text-xl font-extrabold text-[#0a1f44] leading-none">
                    {activeBre.scoreMet}
                  </span>
                  <span className="text-[9px] text-slate-400 mt-1">Rules met</span>
                </div>
                <span className="text-base font-bold text-emerald-700">{activeBre.verdict}</span>
                <span className="text-[10px] text-slate-400 mt-0.5">
                  Indicative outcome from configured rules
                </span>
              </div>

              <div className="w-full pt-4 border-t border-purple-100 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Eligible amount</span>
                  <span className="font-bold text-[#0a1f44]">{activeBre.eligibleAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Policy version</span>
                  <span className="font-mono font-bold text-[#623f99]">
                    {activeBre.policyVersion}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 4: COMMERCIAL OPERATIONS (Commission & Payout Management)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="commission-management"
        aria-labelledby="commission-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left 5 Cols */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
                  COMMERCIAL OPERATIONS
                </span>
                <h2 id="commission-heading" className={`${SOLUTION_THEME.typography.h2Light} mb-4`}>
                  Simplify Partner Commission and Payout Management
                </h2>
                <p className={SOLUTION_THEME.typography.bodyText}>
                  Manage configured fee structures, application-linked commissions, payout
                  initiation, status history and reconciliation support in one operational view.
                </p>
              </div>

              <div className="divide-y divide-purple-100 border-t border-purple-100">
                {[
                  "Partner-wise commission visibility",
                  "Lender-wise commission tracking",
                  "Payout initiation workflow",
                  "Pending and completed payout views",
                  "Reconciliation reports",
                ].map((pt) => (
                  <div
                    key={pt}
                    className="py-3.5 flex items-center gap-3 text-sm font-medium text-[#0a1f44]"
                  >
                    <Check className="w-4 h-4 text-[#9a3f91] shrink-0 stroke-[2.5]" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 7 Cols: Commission Overview Mockup Card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-purple-100 bg-white shadow-xl shadow-purple-950/10 p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
                      COMMISSION OVERVIEW
                    </span>
                    <h3 className="text-xl font-bold text-[#0a1f44]">March 2025</h3>
                  </div>
                  <span className="px-4 py-2 rounded-xl border border-purple-200 bg-[#faf8fd] text-xs font-semibold text-[#623f99]">
                    Download report
                  </span>
                </div>

                {/* KPI Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: "Total commission", val: "₹19.5L" },
                    { label: "Pending", val: "₹4.8L" },
                    { label: "Initiated", val: "₹6.2L" },
                    { label: "Completed", val: "₹8.5L" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="p-3.5 rounded-2xl border border-purple-100 bg-[#fcfaff]"
                    >
                      <span className="text-[10px] text-slate-400 block mb-1">{item.label}</span>
                      <span className="text-lg font-extrabold text-[#0a1f44]">{item.val}</span>
                    </div>
                  ))}
                </div>

                {/* Smooth Purple Gradient Curve Chart */}
                <div className="rounded-2xl border border-purple-100 bg-white p-4">
                  <svg viewBox="0 0 500 130" className="w-full h-32" aria-hidden="true">
                    <defs>
                      <linearGradient id="distCommGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#623f99" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#9a3f91" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 10 108 Q 70 96, 120 68 T 230 56 T 340 36 T 490 18 L 490 120 L 10 120 Z"
                      fill="url(#distCommGrad)"
                    />
                    <path
                      d="M 10 108 Q 70 96, 120 68 T 230 56 T 340 36 T 490 18"
                      fill="none"
                      stroke="#623f99"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Partner Ledger Rows */}
                <div className="divide-y divide-purple-100">
                  {[
                    {
                      code: "A",
                      name: "Partner A",
                      ref: "LD-1001 • Lender A",
                      amt: "₹8,000",
                      status: "Pending",
                      cls: "bg-amber-50 text-amber-700 border-amber-200",
                    },
                    {
                      code: "B",
                      name: "Partner B",
                      ref: "LD-1002 • Lender B",
                      amt: "₹6,500",
                      status: "Initiated",
                      cls: "bg-purple-50 text-[#623f99] border-purple-200",
                    },
                    {
                      code: "C",
                      name: "Partner C",
                      ref: "LD-1003 • Lender A",
                      amt: "₹5,000",
                      status: "Awaiting eligibility",
                      cls: "bg-amber-50 text-amber-700 border-amber-200",
                    },
                  ].map((row) => (
                    <div key={row.code} className="py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-purple-100 text-[#623f99] text-xs font-bold flex items-center justify-center">
                          {row.code}
                        </span>
                        <div>
                          <span className="text-xs font-bold text-[#0a1f44] block">{row.name}</span>
                          <span className="text-[10px] text-slate-400">{row.ref}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-bold text-[#0a1f44]">{row.amt}</span>
                        <span
                          className={`px-3 py-1 rounded-full border text-[10px] font-semibold ${row.cls}`}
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
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 5: END-TO-END PARTNER LIFECYCLE JOURNEY (Strapi Section 1)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="partner-journey"
        aria-labelledby="journey-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={`${SOLUTION_THEME.layout.headerWrapper} mb-20`}>
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              <Network className="w-3.5 h-3.5 text-[#9a3f91]" />
              {workflowBadge}
            </span>
            <h2 id="journey-heading" className={SOLUTION_THEME.typography.h2Light}>
              {workflowTitle}
            </h2>
            {workflowSubtitle && (
              <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
                {workflowSubtitle}
              </p>
            )}
          </div>

          <div className="space-y-24">
            {journeySteps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              const IconComp = step.icon;

              return (
                <div
                  key={idx}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
                >
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isEven ? "order-1" : "order-1 lg:order-2"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-purple-100/80 text-[#9a3f91] border border-purple-200/60 tracking-widest uppercase">
                        PHASE {step.idx}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        {step.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0a1f44] tracking-tight leading-snug">
                      {step.title}
                    </h3>

                    {step.subtitle && (
                      <p className="text-base sm:text-lg font-medium text-[#623f99] leading-relaxed">
                        {step.subtitle}
                      </p>
                    )}

                    {step.desc && <p className={SOLUTION_THEME.typography.bodyText}>{step.desc}</p>}

                    <div className="space-y-3 pt-2">
                      {step.points.map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </div>
                          <span className="text-xs sm:text-sm text-slate-700 font-medium">
                            {pt}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 flex items-center gap-4">
                      <div className="px-4 py-2 rounded-xl bg-white border border-purple-100 flex items-center gap-3 shadow-2xs">
                        <div className="w-8 h-8 rounded-lg bg-purple-100 text-[#623f99] flex items-center justify-center">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">
                            {step.metricLabel}
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-[#0a1f44]">
                            {step.metric}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "order-2" : "order-2 lg:order-1"
                    }`}
                  >
                    <div className="relative rounded-3xl border border-purple-200/80 bg-white p-5 sm:p-7 shadow-xl shadow-purple-950/5 overflow-hidden group">
                      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gradient-to-br from-purple-50/40 via-white to-purple-50/20 border border-slate-100 flex items-center justify-center shadow-inner">
                        <Image
                          src={step.image || workflowImg}
                          alt={step.title}
                          fill
                          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                          unoptimized
                        />
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                        <span className="font-medium text-[#0a1f44]">
                          {step.title} Architecture
                        </span>
                        <span className="font-mono text-[#623f99] font-semibold">
                          Live iFLOW Distribution Rail
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 6: ROLE-SPECIFIC EXPERIENCES (Partner View & Lender View)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="role-dashboards"
        aria-labelledby="role-dashboards-heading"
        className={SOLUTION_THEME.layout.sectionDark}
      >
        <div className={`${SOLUTION_THEME.layout.container} relative z-10`}>
          <div className={`${SOLUTION_THEME.layout.headerWrapper} mb-14`}>
            <span className={`${SOLUTION_THEME.typography.eyebrowDark} mb-4`}>
              ROLE-SPECIFIC EXPERIENCES
            </span>
            <h2 id="role-dashboards-heading" className={`${SOLUTION_THEME.typography.h2Dark} mb-3`}>
              Dedicated Dashboards for Partners and Lenders
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleDark}>
              Give each participant the information and controls relevant to their role in the
              distribution ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Partner View */}
            <div className="rounded-3xl border border-white/15 bg-white/5 backdrop-blur-sm p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-fuchsia-300">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-fuchsia-300 block">
                      PARTNER VIEW
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      Source, track and manage
                    </h3>
                  </div>
                </div>

                {/* Partner Dashboard Snapshot */}
                <div className="rounded-2xl bg-white text-[#0a1f44] p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block">
                        OPERATIONS OVERVIEW
                      </span>
                      <span className="text-sm font-bold text-[#0a1f44]">
                        Distribution dashboard
                      </span>
                    </div>
                    <span className="w-7 h-7 rounded-full bg-purple-100 text-[#623f99] text-[10px] font-bold flex items-center justify-center">
                      AK
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { k: "Total leads", v: "2,486" },
                      { k: "Applications", v: "1,842" },
                      { k: "Sanctioned", v: "684" },
                      { k: "Payouts", v: "₹4.8L" },
                    ].map((stat) => (
                      <div
                        key={stat.k}
                        className="p-2.5 rounded-xl bg-[#faf8fd] border border-purple-100"
                      >
                        <span className="text-[9px] text-slate-400 block">{stat.k}</span>
                        <span className="text-sm font-extrabold text-[#0a1f44]">{stat.v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="h-14 flex items-end gap-2 pt-2 px-1">
                    {[40, 58, 46, 74, 66, 86].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-[#623f99] to-[#9a3f91]"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs text-purple-100">
                {["Assigned leads", "Eligible lenders", "Document upload", "MIS & exports"].map(
                  (pt) => (
                    <div key={pt} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-fuchsia-300 shrink-0" />
                      <span>{pt}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Lender View */}
            <div className="rounded-3xl border border-white/15 bg-white/5 backdrop-blur-sm p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-fuchsia-300">
                    <Filter className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-fuchsia-300 block">
                      LENDER VIEW
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      Configure, receive and monitor
                    </h3>
                  </div>
                </div>

                {/* Lender Console Snapshot */}
                <div className="rounded-2xl bg-white text-[#0a1f44] p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-purple-100 text-[#623f99] font-bold text-sm flex items-center justify-center">
                        A
                      </span>
                      <div>
                        <span className="text-sm font-bold text-[#0a1f44] block">Lender A</span>
                        <span className="text-[10px] text-slate-400">Integration operational</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-semibold">
                      Connected
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { val: "482", lbl: "Routed applications" },
                      { val: "68%", lbl: "BRE eligible" },
                      { val: "12", lbl: "Sourcing partners" },
                    ].map((kpi) => (
                      <div
                        key={kpi.lbl}
                        className="p-3 rounded-xl border border-purple-100 bg-[#faf8fd]"
                      >
                        <span className="text-base font-extrabold text-[#0a1f44] block">
                          {kpi.val}
                        </span>
                        <span className="text-[10px] text-slate-400 block">{kpi.lbl}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 text-xs">
                    {[
                      { name: "Business Loan / BRE v4", count: "238 applications" },
                      { name: "Personal Loan / BRE v2", count: "146 applications" },
                      { name: "MSME Express / BRE v3", count: "98 applications" },
                    ].map((line) => (
                      <div
                        key={line.name}
                        className="p-2.5 rounded-xl border border-purple-100 flex items-center justify-between"
                      >
                        <span className="font-semibold text-[#0a1f44]">{line.name}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] text-slate-400">{line.count}</span>
                          <span className="px-2 py-0.5 rounded-full bg-purple-50 text-[#623f99] text-[10px] font-semibold">
                            Active
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs text-purple-100">
                {[
                  "BRE configuration",
                  "Routed applications",
                  "Partner visibility",
                  "Integration status",
                ].map((pt) => (
                  <div key={pt} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-fuchsia-300 shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 7: CONNECTED ECOSYSTEM (Architecture & Integration Stack)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="connected-ecosystem"
        aria-labelledby="connected-ecosystem-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left 5 Cols */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
                  CONNECTED ECOSYSTEM
                </span>
                <h2
                  id="connected-ecosystem-heading"
                  className={`${SOLUTION_THEME.typography.h2Light} mb-4`}
                >
                  Connect Your Distribution Network with the Lending Ecosystem
                </h2>
                <p className={SOLUTION_THEME.typography.bodyText}>
                  Connect digital journeys, partner operations and lender systems through
                  configurable API-based or secure file-based integrations.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {ECOSYSTEM_INTEGRATIONS.map((name) => (
                  <div
                    key={name}
                    className="p-3 rounded-xl border border-purple-100 bg-[#faf8fd] hover:border-purple-300 transition-colors"
                  >
                    <span className="text-xs font-bold text-[#0a1f44] block">{name}</span>
                    <span className="text-[10px] text-slate-400">scope-based</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 7 Cols: Layered Flow Diagram */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-purple-100 bg-white shadow-xl shadow-purple-950/10 p-6 sm:p-8 space-y-3">
                {/* Layer 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl border border-purple-100 bg-[#fcfaff] text-center">
                    <span className="text-xs font-bold text-[#0a1f44] block">Customer website</span>
                    <span className="text-[11px] text-slate-400">Digital journey</span>
                  </div>
                  <div className="p-4 rounded-xl border border-purple-100 bg-[#fcfaff] text-center">
                    <span className="text-xs font-bold text-[#0a1f44] block">Partner portal</span>
                    <span className="text-[11px] text-slate-400">Operations</span>
                  </div>
                </div>

                <div className="flex justify-center text-[#9a3f91]">
                  <ArrowDown className="w-4 h-4" />
                </div>

                {/* Layer 2: Central Dark Purple Engine */}
                <div
                  className={`p-6 rounded-2xl ${SOLUTION_THEME.colors.surfaceDarkGradient} text-white text-center shadow-lg`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest text-fuchsia-300 block mb-1">
                    iFLOW
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white">
                    Distribution Marketplace
                  </h3>
                  <p className="text-xs text-purple-200 mt-1">
                    Applications • Partners • Commission • Reporting
                  </p>
                </div>

                <div className="flex justify-center text-[#9a3f91]">
                  <ArrowDown className="w-4 h-4" />
                </div>

                {/* Layer 3 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl border border-purple-100 bg-[#fcfaff] text-center">
                    <span className="text-xs font-bold text-[#0a1f44]">Lender-specific BRE</span>
                  </div>
                  <div className="p-4 rounded-xl border border-purple-100 bg-[#fcfaff] text-center">
                    <span className="text-xs font-bold text-[#0a1f44]">Application routing</span>
                  </div>
                </div>

                <div className="flex justify-center text-[#9a3f91]">
                  <ArrowDown className="w-4 h-4" />
                </div>

                {/* Layer 4 */}
                <div className="p-5 rounded-xl border border-purple-100 bg-[#fcfaff] text-center space-y-2.5">
                  <span className="text-xs sm:text-sm font-bold text-[#0a1f44] block">
                    Lender LOS / LPS / STP systems
                  </span>
                  <div className="flex items-center justify-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-purple-100/80 text-[#623f99] text-[10px] font-semibold">
                      API exchange
                    </span>
                    <span className="px-3 py-1 rounded-full bg-purple-100/80 text-[#623f99] text-[10px] font-semibold">
                      Secure file exchange
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 8: ENTERPRISE MODULES BUILT FOR CHANNEL SCALE (12 Modules + Tabs)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="platform-modules"
        aria-labelledby="modules-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={`${SOLUTION_THEME.layout.headerWrapper} mb-12`}>
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              <Cpu className="w-3.5 h-3.5 text-[#9a3f91]" />
              FULL CAPABILITY STACK
            </span>
            <h2 id="modules-heading" className={SOLUTION_THEME.typography.h2Light}>
              Enterprise Modules Built for Channel Scale
            </h2>
            <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
              From lead capture to automated credit decisioning, commission calculations, and banking
              escrow settlements.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeTab === cat
                    ? "bg-[#623f99] text-white shadow-md shadow-purple-950/20 scale-105"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-purple-200 hover:text-[#623f99]"
                }`}
              >
                {cat === "all" ? "All Capabilities (12)" : cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredModules.map((mod, idx) => {
              const IconComp = mod.icon;
              return (
                <div
                  key={idx}
                  className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-950/10 hover:border-purple-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#623f99] flex items-center justify-center border border-purple-200/60 shadow-2xs group-hover:bg-gradient-to-r group-hover:from-[#623f99] group-hover:to-[#9a3f91] group-hover:text-white transition-all duration-300">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {mod.category}
                      </span>
                    </div>

                    <h3 className={`${SOLUTION_THEME.typography.h3Card} mb-2 group-hover:text-[#623f99] transition-colors`}>
                      {mod.title}
                    </h3>
                    <p className={SOLUTION_THEME.typography.bodySmall}>{mod.description}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#623f99]">
                    <span>Configurable API &amp; Webhook</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 9: WHY iFLOW (Isolated vs Integrated Distribution Ecosystem)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="why-iflow-distribution"
        aria-labelledby="why-iflow-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={`${SOLUTION_THEME.layout.headerWrapper} mb-12`}>
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>WHY iFLOW</span>
            <h2 id="why-iflow-heading" className={SOLUTION_THEME.typography.h2Light}>
              More Than a Loan Marketplace. A Complete Distribution Management Ecosystem
            </h2>
          </div>

          <div className="max-w-5xl mx-auto rounded-3xl border border-purple-200/80 bg-white shadow-xl shadow-purple-950/5 overflow-hidden">
            {/* Dark Table Header */}
            <div className="grid grid-cols-2 bg-[#3B1259] text-white px-6 sm:px-8 py-4 text-[11px] font-bold uppercase tracking-widest">
              <div>ISOLATED DISTRIBUTION PROCESSES</div>
              <div>iFLOW DISTRIBUTION MARKETPLACE</div>
            </div>

            <div className="divide-y divide-purple-100">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.isolated}
                  className="grid grid-cols-1 sm:grid-cols-2 items-center px-6 sm:px-8 py-4 gap-2 sm:gap-6 hover:bg-purple-50/30 transition-colors"
                >
                  <div className="text-xs sm:text-sm text-slate-500">{row.isolated}</div>
                  <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#0a1f44]">
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0 hidden sm:inline" />
                    <Check className="w-4 h-4 text-[#9a3f91] shrink-0 stroke-[2.5]" />
                    <span>{row.integrated}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 10: ADDITIONAL DYNAMIC STRAPI SECTIONS
          ═══════════════════════════════════════════════════════════════════════ */}
      {additionalSections.length > 0 && (
        <section id="additional-sections" className="space-y-0">
          {additionalSections.map((sec, idx) => (
            <SectionRenderer
              key={sec.id || idx}
              section={sec}
              solution={solution}
              solutionSlug={solution?.slug || "distribution"}
              index={idx}
            />
          ))}
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 11: FAQ ACCORDION (Strapi Driven + Live Search)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="faq"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              <FileCheck className="w-3.5 h-3.5 text-[#9a3f91]" />
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className={SOLUTION_THEME.typography.h2Light}>{faqTitle}</h2>
          </div>

          {strapiFaqs.length > 3 && (
            <div className="relative max-w-md mx-auto mb-8">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                placeholder="Search distribution questions..."
                aria-label="Search distribution frequently asked questions"
                className="w-full pl-11 pr-4 py-3 rounded-full border border-purple-200/80 bg-white text-sm text-[#0a1f44] placeholder:text-slate-400 focus:outline-none focus:border-[#623f99] transition-colors"
              />
            </div>
          )}

          <div className="space-y-4">
            {visibleFaqs.map((faq: any, idx: number) => {
              const isOpen = openFaqIndex === idx;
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
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-5 px-6 sm:px-7 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <span className="font-semibold text-sm sm:text-base text-[#0a1f44]">
                      {faq.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? "bg-[#623f99] text-white rotate-180" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-7 pb-6 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-purple-100/60 bg-white/80">
                      <p className="whitespace-pre-line">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}

            {visibleFaqs.length === 0 && (
              <p className="text-center text-sm text-slate-500 py-6">
                No questions matched &ldquo;{faqSearch}&rdquo;.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 12: ENTERPRISE CALL-TO-ACTION (CTA)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="contact"
        aria-labelledby="cta-heading"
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

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className={`${SOLUTION_THEME.typography.eyebrowDark} mb-6`}>
            <Share2 className="w-3.5 h-3.5 text-fuchsia-300" />
            ENTERPRISE DEPLOYMENT
          </span>

          <h2 id="cta-heading" className={`${SOLUTION_THEME.typography.h2Dark} mb-6`}>
            Ready to Supercharge Your{" "}
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-transparent">
              Distribution Network?
            </span>
          </h2>

          <p className={`${SOLUTION_THEME.typography.subtitleDark} mb-10`}>
            Connect your bank, NBFC, or channel partner network to iFLOW&apos;s intelligent
            distribution engine. Deploy in weeks with turnkey APIs, white-label partner portals, and
            real-time commission reconciliation.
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
