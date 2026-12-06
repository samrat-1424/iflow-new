"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionRenderer from "@/components/SectionRenderer";
import MsmeProductUseCasesSection from "@/components/sections/MsmeProductUseCasesSection";
import { SOLUTION_THEME } from "@/utils/solutionTheme";
import {
  Sparkles,
  Check,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Search,
  ShieldCheck,
  FileCheck,
  Layers,
  Landmark,
  Sliders,
  UserCheck,
  Briefcase,
  Wallet,
  FileText,
  Monitor,
  Smartphone,
  Plus,
  Sprout,
  User,
  LucideIcon,
} from "lucide-react";

interface CustomerOnboardingViewProps {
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
    .replace(/LT flow/gi, "iFLOW Network")
    .replace(/Loantap/gi, "iFLOW")
    .trim();
}

const BUILDER_STEPS = [
  {
    num: 1,
    name: "Customer Details",
    icon: User,
    instruction: "Capture applicant identity, contact information, and consent verification.",
    mandatory: true,
    conditional: false,
    validation: "Standard OTP & KYC validation",
  },
  {
    num: 2,
    name: "Business Details",
    icon: Briefcase,
    instruction: "Provide the required business details for this application.",
    mandatory: true,
    conditional: false,
    validation: "Standard validation",
  },
  {
    num: 3,
    name: "KYC",
    icon: ShieldCheck,
    instruction: "Verify PAN, Aadhaar, and entity constitution documents automatically.",
    mandatory: true,
    conditional: false,
    validation: "API + OCR verification",
  },
  {
    num: 4,
    name: "Financial Info",
    icon: Wallet,
    instruction: "Collect banking telemetry via Account Aggregator or statement upload.",
    mandatory: true,
    conditional: true,
    validation: "6M cash-flow checks",
  },
  {
    num: 5,
    name: "Documents",
    icon: FileText,
    instruction: "Upload GST returns, entity proof, and scheme supporting documents.",
    mandatory: false,
    conditional: true,
    validation: "Mime & file-size guard",
  },
  {
    num: 6,
    name: "Eligibility",
    icon: Sparkles,
    instruction: "Evaluate policy thresholds through configurable lender BRE rules.",
    mandatory: true,
    conditional: false,
    validation: "BRE threshold check",
  },
  {
    num: 7,
    name: "Review",
    icon: FileCheck,
    instruction: "Display complete summary before final eSign and submission.",
    mandatory: true,
    conditional: false,
    validation: "Full dossier completeness",
  },
];

const REUSABLE_COMPONENTS: {
  id: string;
  title: string;
  previewHeading: string;
  icon: LucideIcon;
  items: string[];
}[] = [
  {
    id: "customer",
    title: "Customer Information",
    previewHeading: "Customer Profile Block",
    icon: UserCheck,
    items: ["Personal Details", "Contact Information", "Address Details"],
  },
  {
    id: "business",
    title: "Business Information",
    previewHeading: "Enterprise & Entity Profile",
    icon: Briefcase,
    items: ["Business Profile", "Constitution", "Promoter Information"],
  },
  {
    id: "financial",
    title: "Financial Information",
    previewHeading: "Banking & Cash-Flow Intake",
    icon: Wallet,
    items: ["Income Details", "Obligations", "Banking Information"],
  },
  {
    id: "verification",
    title: "Verification",
    previewHeading: "KYC & Verification",
    icon: ShieldCheck,
    items: ["KYC", "PAN Verification", "OTP Verification"],
  },
  {
    id: "documents",
    title: "Documents",
    previewHeading: "Document Vault & OCR",
    icon: FileText,
    items: ["Document Upload", "Checklist", "File Validation"],
  },
  {
    id: "eligibility",
    title: "Eligibility & Decisioning",
    previewHeading: "BRE & Policy Evaluation",
    icon: Sparkles,
    items: ["Eligibility Check", "BRE Integration", "Policy Check"],
  },
];

const CUSTOM_PREVIEW_STEPS = [
  {
    step: 1,
    label: "Loan requirement",
    done: true,
    heading: "Confirm loan requirement",
    sub: "Capture requested limit, tenure, and product type.",
    fields: [
      { k: "Loan product", v: "MSME Working Capital" },
      { k: "Requested amount", v: "₹ 25,00,000" },
      { k: "Preferred tenure", v: "36 months" },
      { k: "Purpose", v: "Inventory & Machinery" },
    ],
  },
  {
    step: 2,
    label: "Business details",
    done: false,
    heading: "Tell us about your business",
    sub: "These details help us understand your enterprise.",
    fields: [
      { k: "Business name", v: "Aarav Engineering Works" },
      { k: "Constitution", v: "Private Limited" },
      { k: "Industry", v: "Manufacturing" },
      { k: "Business vintage", v: "8 years" },
      { k: "Annual turnover", v: "₹ 1,85,00,000" },
      { k: "GST registered", v: "Yes" },
    ],
  },
  {
    step: 3,
    label: "Promoter details",
    done: false,
    heading: "Authorised promoter details",
    sub: "Capture KYC and shareholding of key directors.",
    fields: [
      { k: "Primary promoter", v: "Aarav Sharma" },
      { k: "DIN / PAN status", v: "Verified" },
      { k: "Shareholding", v: "62%" },
      { k: "Residence status", v: "Owned" },
    ],
  },
  {
    step: 4,
    label: "Financial information",
    done: false,
    heading: "Banking & GST financial telemetry",
    sub: "Ingest cash-flow and filing statements seamlessly.",
    fields: [
      { k: "Account Aggregator", v: "Consent approved" },
      { k: "Primary bank", v: "HDFC Bank Current A/c" },
      { k: "Avg. monthly balance", v: "₹ 6,40,000" },
      { k: "GSTR-3B status", v: "12 months reconciled" },
    ],
  },
  {
    step: 5,
    label: "Documents",
    done: false,
    heading: "Supporting enterprise documents",
    sub: "Validated checklists tailored per product policy.",
    fields: [
      { k: "Certificate of Incorporation", v: "Uploaded ✓" },
      { k: "Audited Financials (2Y)", v: "Uploaded ✓" },
      { k: "GST Registration Certificate", v: "Verified ✓" },
      { k: "Board Resolution", v: "Pending eSign" },
    ],
  },
  {
    step: 6,
    label: "Review & submit",
    done: false,
    heading: "Review dossier & submit",
    sub: "Confirm application summary prior to BRE routing.",
    fields: [
      { k: "Completeness score", v: "100% Ready" },
      { k: "Policy checkpoint", v: "Eligible for underwriting" },
      { k: "Reference ID", v: "MSME-240918" },
      { k: "Estimated TAT", v: "Sub-24 hours" },
    ],
  },
];

export default function CustomerOnboardingView({ solution }: CustomerOnboardingViewProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState<string>("");

  const sections: any[] = (solution?.sections || []).filter(
    (s: any) => s?.display_location !== "only_main"
  );

  // Separate Strapi PRODUCT USE CASES sections (803-810) rendered by MsmeProductUseCasesSection
  const isUseCaseSection = (s: any) =>
    s?.__component === "solution.feature-section" &&
    (String(s.badge || "").toUpperCase().includes("PRODUCT USE CASES") ||
      String(s.title || "").toLowerCase().includes("across lending products") ||
      String(s.features || "").toLowerCase().includes("msme lending") ||
      String(s.features || "").toLowerCase().includes("agricultural lending") ||
      String(s.features || "").toLowerCase().includes("personal loans") ||
      String(s.features || "").toLowerCase().includes("business loans") ||
      String(s.features || "").toLowerCase().includes("home loans") ||
      String(s.features || "").toLowerCase().includes("loan against property") ||
      String(s.features || "").toLowerCase().includes("vehicle financing") ||
      String(s.features || "").toLowerCase().includes("education loans"));

  const useCaseSections = sections.filter(isUseCaseSection);
  const remainingSections = sections.filter((s: any) => !isUseCaseSection(s));

  const currentCustomStep = CUSTOM_PREVIEW_STEPS[1];
  const currentBuilderStep = BUILDER_STEPS[1];

  // Dynamic Strapi FAQs
  const faqTitle = sanitize(solution?.faq_section?.title) || "You Ask. We Answer!";
  const dynamicFaqs: any[] = (solution?.faq_section?.faqs || []).map((f: any) => ({
    id: f.id,
    question: sanitize(f.question),
    answer: sanitize(f.answer),
  }));

  const filteredFaqs = dynamicFaqs.filter((f: any) => {
    if (!faqSearch.trim()) return true;
    const q = faqSearch.toLowerCase();
    return f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
  });

  return (
    <div
      className="min-h-screen bg-white text-[#0a1f44] antialiased selection:bg-purple-100 selection:text-[#3B1259]"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: TWO DISTINCT OFFERINGS (Custom-Built vs Journey Builder)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="two-distinct-offerings"
        aria-labelledby="offerings-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              TWO DISTINCT OFFERINGS
            </span>
            <h2 id="offerings-heading" className={SOLUTION_THEME.typography.h2Light}>
              One Platform. Two Ways to Build Digital Loan Journeys
            </h2>
            <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
              Partner with iFLOW for a purpose-built experience, or put journey configuration in the
              hands of your authorised teams.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* 01 Custom-Built Journeys */}
            <div className="rounded-3xl border border-purple-100 bg-white p-8 sm:p-10 shadow-xl shadow-purple-950/5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-bold text-slate-400">01</span>
                  <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200/70 flex items-center justify-center text-[#623f99]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </div>

                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9a3f91] block mb-2">
                  BUILT FOR YOUR INSTITUTION
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0a1f44] leading-snug mb-3">
                  Custom-Built Journeys by iFLOW
                </h3>
                <p className={`${SOLUTION_THEME.typography.bodyText} mb-7`}>
                  Loan application journeys designed around your products, policies, customer
                  segments and operational requirements.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3 mb-8">
                  {[
                    "Product-specific application journeys",
                    "Custom fields, forms and documents",
                    "Eligibility and BRE checkpoints",
                    "Integrated workflows",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium"
                    >
                      <Check className="w-4 h-4 text-[#9a3f91] mt-0.5 shrink-0 stroke-[2.5]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href="#customised-journeys"
                  className={SOLUTION_THEME.buttons.primary}
                >
                  <span>Explore Custom Journeys</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* 02 Build & Manage Your Own Journeys (Dark Website Purple Card) */}
            <div
              className={`relative rounded-3xl ${SOLUTION_THEME.colors.surfaceDarkGradient} text-white p-8 sm:p-10 shadow-2xl shadow-purple-950/25 border border-purple-400/20 overflow-hidden flex flex-col justify-between`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 w-64 h-64 rounded-full bg-[#e51ede]/20 blur-3xl"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-bold text-purple-200/70">02</span>
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-fuchsia-300">
                    <Layers className="w-5 h-5" />
                  </div>
                </div>

                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-fuchsia-300 block mb-2">
                  BUILT BY YOUR TEAMS
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug mb-3">
                  Build &amp; Manage Your Own Journeys
                </h3>
                <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed mb-7">
                  Give authorised teams the flexibility to create and manage onboarding using
                  reusable components.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3 mb-8">
                  {[
                    "Visual component library",
                    "Step and field configuration",
                    "Reusable journey components",
                    "Preview and publishing",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-purple-100 font-medium"
                    >
                      <Check className="w-4 h-4 text-fuchsia-300 mt-0.5 shrink-0 stroke-[2.5]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10">
                <a
                  href="#configurable-journey-builder"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#3B1259] font-bold text-sm shadow-lg hover:bg-purple-50 transition-all duration-300"
                >
                  <span>Explore Journey Builder</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 2: CUSTOMISED LOAN APPLICATION JOURNEYS (Interactive Desktop + Mobile)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="customised-journeys"
        aria-labelledby="customised-journeys-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-12">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              CUSTOMISED LOAN APPLICATION JOURNEYS
            </span>
            <h2
              id="customised-journeys-heading"
              className={`${SOLUTION_THEME.typography.h2Light} mb-4`}
            >
              Every Loan Product Deserves a Journey Built Around Its Requirements
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleLight}>
              iFLOW aligns customer information, documents, eligibility parameters and application
              workflows with the specific needs of each lending product.
            </p>
          </div>

          {/* Desktop + Mobile Application Mockup */}
          <div className="relative lg:pr-14 pb-10 lg:pb-6">
            <div className="rounded-3xl bg-white border border-purple-100 shadow-2xl shadow-purple-950/10 overflow-hidden">
              {/* Top Bar */}
              <div className="px-6 sm:px-8 py-4 border-b border-purple-100 flex flex-wrap items-center justify-between gap-4 bg-[#fcfaff]">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#623f99] to-[#9a3f91] text-white font-black text-xs flex items-center justify-center">
                    i
                  </div>
                  <div>
                    <span className="text-sm font-extrabold tracking-tight text-[#0a1f44] block leading-none">
                      iFLOW
                    </span>
                    <span className="text-[8px] font-bold tracking-widest uppercase text-slate-400">
                      FINANCIAL TECHNOLOGIES
                    </span>
                  </div>
                </div>
              </div>

              {/* Application Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Stepper Sidebar (Fixed at Step 2) */}
                <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-purple-100 p-6 bg-[#fcfaff]/60">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-4">
                    YOUR APPLICATION
                  </span>
                  <div className="space-y-2">
                    {CUSTOM_PREVIEW_STEPS.map((st) => {
                      const isCurrent = st.step === 2;
                      const isDone = st.step < 2;
                      return (
                        <div
                          key={st.step}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left text-xs ${
                            isCurrent
                              ? "bg-purple-50 text-[#3B1259] font-bold"
                              : "text-slate-500"
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                              isDone
                                ? "bg-emerald-600 text-white"
                                : isCurrent
                                ? "bg-[#623f99] text-white"
                                : "border border-slate-300 text-slate-400"
                            }`}
                          >
                            {isDone ? "✓" : st.step}
                          </span>
                          <span>{st.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Form Details */}
                <div className="lg:col-span-9 p-6 sm:p-10 space-y-6 pb-10">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#9a3f91] block mb-1.5">
                      STEP {currentCustomStep.step} OF 6
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#0a1f44]">
                      {currentCustomStep.heading}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{currentCustomStep.sub}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {currentCustomStep.fields.map((f) => (
                      <div key={f.k} className="space-y-1.5">
                        <span className="text-[11px] font-medium text-slate-500 block">
                          {f.k}
                        </span>
                        <div className="px-4 py-3 rounded-xl border border-purple-100 bg-[#fcfaff] text-xs sm:text-sm font-semibold text-[#0a1f44]">
                          {f.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Overlapping Mobile Companion Card (Fixed at Step 2) */}
            <div className="hidden lg:block absolute right-0 bottom-0 w-[245px] rounded-[28px] border-[6px] border-[#2d0b47] bg-white shadow-2xl overflow-hidden">
              <div className="px-4 py-3 border-b border-purple-100 flex items-center justify-between text-xs bg-[#fcfaff]">
                <span className="font-bold text-[#3B1259]">MSME Loan</span>
                <span className="text-slate-400">•••</span>
              </div>
              <div className="h-1 bg-purple-100">
                <div
                  className="h-full bg-[#9a3f91]"
                  style={{ width: `${(currentCustomStep.step / 6) * 100}%` }}
                />
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">
                    STEP {currentCustomStep.step} OF 6
                  </span>
                  <span className="text-sm font-bold text-[#0a1f44] block mt-0.5">
                    {currentCustomStep.label}
                  </span>
                </div>
                <div className="space-y-2">
                  {currentCustomStep.fields.slice(0, 3).map((f) => (
                    <div
                      key={f.k}
                      className="p-2.5 rounded-xl border border-purple-100 bg-[#fcfaff] text-[10px]"
                    >
                      <span className="text-slate-400 block">{f.k}</span>
                      <span className="font-bold text-[#0a1f44]">{f.v}</span>
                    </div>
                  ))}
                </div>
                <div className="w-full py-2.5 rounded-xl bg-[#623f99] text-white text-[11px] font-bold text-center">
                  Save &amp; continue →
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 3: PUBLIC EXPERIENCE REFERENCES (Banking Implementations)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="public-references"
        aria-labelledby="public-references-heading"
        className={SOLUTION_THEME.layout.sectionDark}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 w-96 h-96 rounded-full bg-[#e51ede]/15 blur-[140px]"
        />
        <div className={`${SOLUTION_THEME.layout.container} relative z-10`}>
          <div className={`${SOLUTION_THEME.layout.headerWrapper} mb-14`}>
            <span className={`${SOLUTION_THEME.typography.eyebrowDark} mb-4`}>
              PUBLIC EXPERIENCE REFERENCES
            </span>
            <h2 id="public-references-heading" className={`${SOLUTION_THEME.typography.h2Dark} mb-3`}>
              Customised Digital Loan Journeys Built Around Banking Requirements.
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleDark}>
              Public experiences illustrate how product-specific journeys can be structured around an
              institution&apos;s lending portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Bank of Maharashtra",
                subtitle: "Product-Specific Digital Loan Journeys",
                desc: "MSME and Agri-related digital journey requirements.",
                cardHeading: "Choose the right loan for your need",
                tint: "from-[#f6f1fc] to-[#faf7fe]",
              },
              {
                name: "Cosmos Bank",
                subtitle: "Digital Online Loan Experience",
                desc: "An application experience structured around the bank's loan offerings.",
                cardHeading: "Begin your digital application",
                tint: "from-[#f2f7fc] to-[#f8fafc]",
              },
            ].map((bank) => (
              <div
                key={bank.name}
                className="rounded-3xl bg-white text-[#0a1f44] p-6 shadow-2xl border border-purple-200/30 flex flex-col justify-between"
              >
                <div
                  className={`rounded-2xl bg-gradient-to-br ${bank.tint} p-6 sm:p-7 flex items-center gap-4 border border-purple-100/80 mb-6`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-purple-100 flex items-center justify-center text-[#623f99] shrink-0">
                    <Landmark className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#9a3f91] block mb-1">
                      ONLINE LOANS
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0a1f44] leading-snug">
                      {bank.cardHeading}
                    </h3>
                    <span className="text-[11px] text-slate-400 block mt-1">
                      Product → Details → Application
                    </span>
                  </div>
                </div>

                <div className="px-2 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#9a3f91] block">
                    PUBLIC REFERENCE
                  </span>
                  <h4 className="text-xl font-extrabold text-[#0a1f44]">{bank.name}</h4>
                  <p className="text-xs font-bold text-[#0a1f44]">{bank.subtitle}</p>
                  <p className="text-xs text-slate-500 pb-3">{bank.desc}</p>
                  <Link
                    href="/book-a-demo"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#623f99] hover:text-[#3B1259] transition-colors"
                  >
                    <span>View Online Loan Experience</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 4: CONFIGURABLE JOURNEY BUILDER (Interactive Workbench)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="configurable-journey-builder"
        aria-labelledby="journey-builder-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={`${SOLUTION_THEME.layout.headerWrapper} mb-10`}>
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              CONFIGURABLE JOURNEY BUILDER
            </span>
            <h2 id="journey-builder-heading" className={`${SOLUTION_THEME.typography.h2Light} mb-3`}>
              Build Your Own Digital Loan Journeys. Without Starting From Scratch
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleLight}>
              Authorised teams can design product-specific journeys with reusable components,
              configurable steps and a guided publishing experience.
            </p>
          </div>

          <div className="rounded-3xl border border-purple-200/80 bg-white shadow-2xl shadow-purple-950/10 overflow-hidden">
            {/* Builder Top Header */}
            <div className="px-6 py-4 border-b border-purple-100 flex flex-wrap items-center justify-between gap-4 bg-[#fcfaff]">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#623f99] to-[#9a3f91] text-white font-black text-xs flex items-center justify-center">
                  i
                </div>
                <span className="text-sm font-extrabold text-[#0a1f44]">iFLOW</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="px-4 py-1.5 rounded-lg bg-[#623f99] text-white text-xs font-semibold">
                  Publish Journey
                </span>
              </div>
            </div>

            {/* 3-Column Studio Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Sidebar */}
              <div className="lg:col-span-2 bg-[#240a37] text-white p-4 space-y-1.5 text-xs">
                {[
                  { label: "Dashboard", active: false },
                  { label: "My Journeys", active: false },
                  { label: "Journey Builder", active: true },
                  { label: "Component Library", active: false },
                  { label: "Product Configuration", active: false },
                  { label: "Versions", active: false },
                  { label: "Reports", active: false },
                ].map((nav) => (
                  <div
                    key={nav.label}
                    className={`px-3 py-2 rounded-lg truncate ${
                      nav.active ? "bg-white/15 text-white font-semibold" : "text-purple-200/75"
                    }`}
                  >
                    {nav.label}
                  </div>
                ))}
              </div>

              {/* Center Step Canvas */}
              <div className="lg:col-span-7 p-6 sm:p-8 bg-[#fcfaff]">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
                      JOURNEY BUILDER / MSME
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0a1f44]">
                      MSME Loan Journey <span className="text-xs font-normal text-slate-400">v2.4</span>
                    </h3>
                  </div>

                  <div className="inline-flex rounded-xl border border-purple-200/80 bg-white p-1 text-xs">
                    <div className="px-3 py-1 rounded-lg flex items-center gap-1.5 bg-purple-100 text-[#3B1259] font-semibold">
                      <Monitor className="w-3.5 h-3.5" />
                      <span>Desktop</span>
                    </div>
                    <div className="px-3 py-1 rounded-lg flex items-center gap-1.5 text-slate-500">
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Mobile</span>
                    </div>
                  </div>
                </div>

                {/* Grid of Steps (Fixed at Step 2: Business Details) */}
                <div className="grid gap-4 grid-cols-2 sm:grid-cols-4">
                  {BUILDER_STEPS.map((st) => {
                    const isSelected = st.num === 2;
                    const Icon = st.icon;
                    return (
                      <div
                        key={st.num}
                        className="relative p-4 rounded-2xl border border-purple-100 bg-white text-center flex flex-col items-center justify-center min-h-[104px]"
                      >
                        <span
                          className={`absolute -top-2 -left-2 w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center ${
                            isSelected
                              ? "bg-[#623f99] text-white"
                              : "bg-[#240a37] text-white"
                          }`}
                        >
                          {st.num}
                        </span>
                        <Icon
                          className={`w-5 h-5 mb-2 ${
                            isSelected ? "text-[#623f99]" : "text-slate-500"
                          }`}
                        />
                        <span className="text-[11px] font-semibold text-[#0a1f44]">{st.name}</span>
                      </div>
                    );
                  })}

                  <div className="p-4 rounded-2xl border border-dashed border-purple-200 bg-purple-50/30 text-center flex flex-col items-center justify-center min-h-[104px] text-xs font-medium text-slate-500">
                    <Plus className="w-4 h-4 mb-1 text-[#623f99]" />
                    <span>Add step</span>
                  </div>
                </div>
              </div>

              {/* Right Step Properties Inspector */}
              <div className="lg:col-span-3 p-5 sm:p-6 border-t lg:border-t-0 lg:border-l border-purple-100 bg-white space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
                    STEP PROPERTIES
                  </span>
                  <h4 className="text-base font-bold text-[#0a1f44] mt-0.5">
                    {currentBuilderStep.name}
                  </h4>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-[11px] text-slate-500 block mb-1">Step name</span>
                    <div className="px-3 py-2 rounded-lg border border-purple-100 bg-[#fcfaff] font-semibold text-[#0a1f44]">
                      {currentBuilderStep.name}
                    </div>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 block mb-1">
                      Customer instruction
                    </span>
                    <div className="px-3 py-2 rounded-lg border border-purple-100 bg-[#fcfaff] text-slate-600 leading-relaxed">
                      {currentBuilderStep.instruction}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <span className="font-semibold text-[#0a1f44] block">Mandatory step</span>
                      <span className="text-[10px] text-slate-400">Required to proceed</span>
                    </div>
                    <span
                      className={`w-9 h-5 rounded-full flex items-center px-0.5 ${
                        currentBuilderStep.mandatory
                          ? "bg-[#623f99] justify-end"
                          : "bg-slate-200 justify-start"
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full bg-white shadow" />
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-[#0a1f44] block">
                        Conditional visibility
                      </span>
                      <span className="text-[10px] text-slate-400">Based on product rules</span>
                    </div>
                    <span
                      className={`w-9 h-5 rounded-full flex items-center px-0.5 ${
                        currentBuilderStep.conditional
                          ? "bg-[#623f99] justify-end"
                          : "bg-slate-200 justify-start"
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full bg-white shadow" />
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 block mb-1">
                      Validation settings
                    </span>
                    <div className="px-3 py-2 rounded-lg border border-purple-100 bg-[#fcfaff] font-medium text-[#0a1f44]">
                      {currentBuilderStep.validation}
                    </div>
                  </div>
                </div>

                <div className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white text-xs font-bold text-center">
                  Save changes
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 5: REUSABLE JOURNEY COMPONENTS (Shared Component Library)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="reusable-components"
        aria-labelledby="reusable-components-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-12">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              REUSABLE JOURNEY COMPONENTS
            </span>
            <h2
              id="reusable-components-heading"
              className={`${SOLUTION_THEME.typography.h2Light} mb-3`}
            >
              Build Once. Reuse Across Multiple Products
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleLight}>
              Select supported components from a shared library and configure them for each loan
              product.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 7 Cols: 6 Static Reusable Blocks (No hover/active highlight) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {REUSABLE_COMPONENTS.map((comp) => {
                const Icon = comp.icon;
                return (
                  <div
                    key={comp.id}
                    className="rounded-2xl border border-purple-100 bg-white p-5 text-left"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-purple-50 text-[#623f99] border border-purple-200/70">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-[#0a1f44]">{comp.title}</h3>
                    </div>

                    <div className="divide-y divide-purple-100/70 text-xs">
                      {comp.items.map((item) => (
                        <div
                          key={item}
                          className="py-2 flex items-center justify-between text-slate-600"
                        >
                          <span>{item}</span>
                          <span className="text-[#623f99] font-bold">+</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right 5 Cols: Architecture Reuse Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#f4f0fa] border border-purple-200/70 p-6 sm:p-8 flex flex-col items-center">
                <div
                  className={`w-full rounded-2xl ${SOLUTION_THEME.colors.surfaceDarkGradient} text-white p-7 text-center shadow-xl`}
                >
                  <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center mx-auto mb-4 text-fuchsia-300">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-fuchsia-300 block mb-1">
                    REUSABLE COMPONENT
                  </span>
                  <h3 className="text-xl font-extrabold text-white">KYC &amp; Verification</h3>
                  <p className="text-xs text-purple-200 mt-1.5">
                    One supported component, configured per product.
                  </p>
                </div>

                <div className="w-px h-7 bg-purple-300" />

                <div className="w-full grid grid-cols-3 gap-3">
                  {[
                    { icon: Briefcase, label: "MSME Journey" },
                    { icon: Sprout, label: "Agri Journey" },
                    { icon: User, label: "Personal Loan" },
                  ].map((target) => {
                    const TIcon = target.icon;
                    return (
                      <div
                        key={target.label}
                        className="rounded-xl bg-white border border-purple-100 p-3 text-center shadow-2xs flex flex-col items-center gap-1.5"
                      >
                        <TIcon className="w-4 h-4 text-[#623f99]" />
                        <span className="text-[10px] font-bold text-[#0a1f44]">{target.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 6: PRODUCT USE CASES (8 Lending Product Pillars via Strapi)
          ═══════════════════════════════════════════════════════════════════════ */}
      {useCaseSections.length > 0 && (
        <MsmeProductUseCasesSection allSections={useCaseSections} solution={solution} />
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 7: REMAINING DYNAMIC STRAPI SECTIONS (Why iFLOW, Unified Workflow, etc.)
          ═══════════════════════════════════════════════════════════════════════ */}
      {remainingSections.length > 0 && (
        <div id="strapi-onboarding-sections" className="space-y-0">
          {remainingSections.map((section: any, index: number) => (
            <SectionRenderer
              key={`coj-sec-${section.id || index}`}
              section={section}
              solution={solution}
              index={index}
              solutionSlug={solution?.slug || "customer-onboarding-journey"}
            />
          ))}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 8: STRAPI FEATURE CARDS (Compliance & Accountable Operations)
          ═══════════════════════════════════════════════════════════════════════ */}
      {solution?.feature_cards && solution.feature_cards.length > 0 && (
        <section className="relative py-20 sm:py-24 px-6 sm:px-8 lg:px-16 bg-white border-b border-purple-100/70 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              <div className="lg:col-span-5 flex flex-col justify-center">
                <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9a3f91]" />
                  COMPLIANCE &amp; GOVERNANCE
                </span>

                {solution.feature_cards_heading && (
                  <h2 className={`${SOLUTION_THEME.typography.h2Light} mb-4`}>
                    {solution.feature_cards_heading}
                  </h2>
                )}

                {solution.feature_cards_description && (
                  <p className={`${SOLUTION_THEME.typography.bodyText} mb-7`}>
                    {solution.feature_cards_description}
                  </p>
                )}

                <div className="px-4 py-2.5 rounded-xl bg-[#faf8fd] border border-purple-100 flex items-center gap-3 self-start">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 text-[#623f99] flex items-center justify-center">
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
                {solution.feature_cards.map((card: any, cIdx: number) => {
                  const iconUrl = card.icon?.url ? toUrl(card.icon.url) : null;
                  return (
                    <div
                      key={card.id || cIdx}
                      className="group rounded-2xl p-5 sm:p-6 bg-white border border-purple-100/90 shadow-xs hover:shadow-lg hover:border-purple-300 transition-all duration-300 flex items-start gap-3.5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#623f99] flex items-center justify-center shrink-0">
                        {iconUrl ? (
                          <div className="relative w-5 h-5">
                            <Image
                              src={iconUrl}
                              alt={card.icon?.alt || card.title}
                              fill
                              className="object-contain"
                            />
                          </div>
                        ) : (
                          <ShieldCheck className="w-5 h-5" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        {card.title && (
                          <h3 className={`${SOLUTION_THEME.typography.h3Card} mb-1`}>
                            {card.title}
                          </h3>
                        )}
                        {card.description && (
                          <p className={SOLUTION_THEME.typography.bodySmall}>{card.description}</p>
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

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 9: DYNAMIC STRAPI FREQUENTLY ASKED QUESTIONS
          ═══════════════════════════════════════════════════════════════════════ */}
      {dynamicFaqs.length > 0 && (
        <section id="faq" className={SOLUTION_THEME.layout.sectionTint}>
          <div className="max-w-4xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
                <FileCheck className="w-3.5 h-3.5 text-[#9a3f91]" />
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h2 className={SOLUTION_THEME.typography.h2Light}>{faqTitle}</h2>
            </div>

            {dynamicFaqs.length > 3 && (
              <div className="relative max-w-md mx-auto mb-8">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={faqSearch}
                  onChange={(e) => setFaqSearch(e.target.value)}
                  placeholder="Search onboarding questions..."
                  aria-label="Search customer onboarding frequently asked questions"
                  className="w-full pl-11 pr-4 py-3 rounded-full border border-purple-200/80 bg-white text-sm text-[#0a1f44] placeholder:text-slate-400 focus:outline-none focus:border-[#623f99] transition-colors"
                />
              </div>
            )}

            <div className="space-y-4">
              {filteredFaqs.map((faq: any, idx: number) => {
                const isOpen = openFaqIdx === idx;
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
                        {faq.question}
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
                      <div className="px-6 sm:px-7 pb-6 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-purple-100/60 bg-white/80">
                        <p className="whitespace-pre-line">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 10: ENTERPRISE CALL TO ACTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="contact"
        aria-labelledby="onboarding-cta-heading"
        className={SOLUTION_THEME.layout.sectionDark}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#7c3aed]/25 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-10 w-96 h-96 rounded-full bg-[#e51ede]/20 blur-[140px]"
        />

        <div className="relative max-w-4xl mx-auto text-center z-10 space-y-6">
          <span className={SOLUTION_THEME.typography.eyebrowDark}>
            <Sliders className="w-3.5 h-3.5 text-fuchsia-300" />
            ENTERPRISE DEPLOYMENT
          </span>

          <h2 id="onboarding-cta-heading" className={SOLUTION_THEME.typography.h2Dark}>
            Launch Tailored Onboarding Journeys with{" "}
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-transparent">
              iFLOW Onboarding Cloud
            </span>
          </h2>

          <p className={SOLUTION_THEME.typography.subtitleDark}>
            Deploy custom digital loan journeys built for MSME, retail, secured, and rural lending
            products—or empower your teams with iFLOW&apos;s visual Journey Builder.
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
        </div>
      </section>
    </div>
  );
}
