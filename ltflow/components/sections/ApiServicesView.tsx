"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionRenderer from "@/components/SectionRenderer";
import ConnectedApiPlatformSection from "@/components/sections/ConnectedApiPlatformSection";
import ApiSecurityGovernanceSection from "@/components/sections/ApiSecurityGovernanceSection";
import { SOLUTION_THEME } from "@/utils/solutionTheme";
import {
  Check,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Code2,
  Fingerprint,
  Landmark,
  Wallet,
  Sparkles,
  Zap,
  Layers,
  ShieldCheck,
  FileCheck,
  FileText,
  CreditCard,
  Building2,
  Network,
  Workflow,
  Search,
  Copy,
  Activity,
  BarChart3,
  UserCheck,
  Globe,
  Cpu,
  Smartphone,
  Braces,
  Link2,
  Gauge,
  LucideIcon,
} from "lucide-react";

interface ApiServicesViewProps {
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

// ────────────────────────────────────────────────────────────────────────────
// DATA: ENTERPRISE API INTEGRATION ("Connect your existing systems.")
// ────────────────────────────────────────────────────────────────────────────
const INTEGRATION_HIGHLIGHTS = [
  "Third-party API integration",
  "Banking system integration",
  "Lending platform integration",
  "Verification service integration",
  "Data exchange & synchronisation",
  "Custom integration within scope",
];

const BANK_APPLICATIONS = [
  { code: "LOS", label: "Loan Origination" },
  { code: "LMS", label: "Loan Management" },
  { code: "BRE", label: "Business Rules" },
  { code: "CBS", label: "Core Banking" },
];

const THIRD_PARTY_PROVIDERS = [
  { label: "Identity", icon: Fingerprint, detail: "PAN, Aadhaar, CKYC & V-KYC" },
  { label: "Financial", icon: Landmark, detail: "AA, GSTN, Bureau & Bank OCR" },
  { label: "Payments", icon: Wallet, detail: "eNACH, UPI Autopay & Payouts" },
];

// ────────────────────────────────────────────────────────────────────────────
// DATA: DEVELOPER EXPERIENCE ("Designed for developers.")
// ────────────────────────────────────────────────────────────────────────────
const DEV_EXPERIENCE_POINTS = [
  "Endpoint and authentication guidance",
  "Illustrative request and response payloads",
  "Error codes and integration status",
  "Postman collections or SDKs, if available",
];

const DEV_SIDEBAR_ITEMS = [
  { id: "overview", label: "Overview", icon: Activity },
  { id: "catalogue", label: "API catalogue", icon: Code2 },
  { id: "activity", label: "Activity", icon: Sparkles },
  { id: "integrations", label: "Integrations", icon: Link2 },
  { id: "usage", label: "Usage", icon: Gauge },
];

interface ApiEndpointDoc {
  id: string;
  name: string;
  method: string;
  path: string;
  overviewDesc: string;
  sampleRequest: string;
  sampleResponse: string;
  errors: { code: string; status: string; meaning: string }[];
}

const API_DOCS_EXAMPLES: ApiEndpointDoc[] = [
  {
    id: "pan",
    name: "PAN Verification API",
    method: "POST",
    path: "/api/v1/verification/pan",
    overviewDesc:
      "Validate individual or entity PAN records against authorised registry sources with instant name-match and status confirmation.",
    sampleRequest: `{
  "pan_number": "ABCDE1234F",
  "name_to_match": "Rajesh Kumar",
  "consent": "Y",
  "reference_id": "DEMO-10025"
}`,
    sampleResponse: `{
  "status": "success",
  "verification_status": "verified",
  "reference_id": "DEMO-10025"
}`,
    errors: [
      { code: "400", status: "INVALID_PAN_FORMAT", meaning: "PAN string failed 10-character schema validation" },
      { code: "401", status: "UNAUTHORISED_CLIENT", meaning: "Missing or expired API bearer credentials" },
      { code: "429", status: "RATE_LIMIT_EXCEEDED", meaning: "Configured burst threshold exceeded" },
    ],
  },
  {
    id: "bureau",
    name: "Credit Bureau Connect API",
    method: "POST",
    path: "/api/v1/credit/bureau-pull",
    overviewDesc:
      "Retrieve consented credit bureau reports and parsed risk attributes across configured credit bureaus for real-time BRE scoring.",
    sampleRequest: `{
  "applicant_id": "APP-88412",
  "bureau": "CIBIL",
  "consent_timestamp": "2026-12-05T10:15:00Z"
}`,
    sampleResponse: `{
  "status": "success",
  "bureau_score": 764,
  "active_tradelines": 4,
  "reference_id": "BUR-40912"
}`,
    errors: [
      { code: "400", status: "CONSENT_REQUIRED", meaning: "Explicit borrower consent timestamp is missing" },
      { code: "404", status: "NO_HIT", meaning: "Applicant has thin-file or no bureau history" },
    ],
  },
  {
    id: "enach",
    name: "eNACH Mandate API",
    method: "POST",
    path: "/api/v1/payments/enach-register",
    overviewDesc:
      "Initiate recurring eNACH or UPI Autopay mandate registration with live callback webhooks for sanction-to-disbursal automation.",
    sampleRequest: `{
  "account_number": "XXXX9042",
  "ifsc": "HDFC0001024",
  "max_amount": 50000,
  "frequency": "monthly"
}`,
    sampleResponse: `{
  "status": "success",
  "mandate_status": "active",
  "umrn": "HDFC70202612050019",
  "reference_id": "MND-22190"
}`,
    errors: [
      { code: "400", status: "INVALID_IFSC", meaning: "Destination bank IFSC code does not support eNACH" },
      { code: "502", status: "NPCI_TIMEOUT", meaning: "Upstream sponsor bank response timed out" },
    ],
  },
];

// ────────────────────────────────────────────────────────────────────────────
// ICON HELPERS FOR STRAPI CARDS & WORKFLOW STEPS
// ────────────────────────────────────────────────────────────────────────────
function getCardIcon(title: string = "", idx: number = 0): LucideIcon {
  const t = title.toLowerCase();
  if (t.includes("bank")) return Landmark;
  if (t.includes("nbfc")) return Building2;
  if (t.includes("fintech")) return Zap;
  if (t.includes("insur")) return ShieldCheck;
  if (t.includes("retail")) return Smartphone;
  if (t.includes("lending") || t.includes("los") || t.includes("lms")) return Layers;
  if (t.includes("identity") || t.includes("pan") || t.includes("kyc") || t.includes("face") || t.includes("digilocker"))
    return Fingerprint;
  if (t.includes("financial") || t.includes("statement") || t.includes("gst") || t.includes("account"))
    return BarChart3;
  if (t.includes("document") || t.includes("ocr") || t.includes("esign") || t.includes("agreement"))
    return FileText;
  if (t.includes("bureau") || t.includes("credit")) return Cpu;
  if (t.includes("enach") || t.includes("payment") || t.includes("mandate")) return CreditCard;
  if (t.includes("notification")) return Globe;
  const fallbacks = [Braces, ShieldCheck, Layers, BarChart3, FileText, Network];
  return fallbacks[idx % fallbacks.length];
}

function getWorkflowStepIcon(title: string = "", idx: number = 0): LucideIcon {
  const t = title.toLowerCase();
  if (t.includes("onboard")) return UserCheck;
  if (t.includes("business") || t.includes("financial")) return BarChart3;
  if (t.includes("credit") || t.includes("assess")) return Cpu;
  if (t.includes("document")) return FileText;
  if (t.includes("agreement") || t.includes("sign")) return FileCheck;
  if (t.includes("payment")) return CreditCard;
  if (t.includes("servic")) return Layers;
  const fallbacks = [UserCheck, BarChart3, Cpu, FileText, FileCheck, CreditCard, Layers];
  return fallbacks[idx % fallbacks.length];
}

export default function ApiServicesView({ solution }: ApiServicesViewProps) {
  const [selectedAppIdx, setSelectedAppIdx] = useState<number>(0);
  const [selectedDocIdx, setSelectedDocIdx] = useState<number>(0);
  const [docTab, setDocTab] = useState<"overview" | "try" | "errors">("try");
  const [payloadTab, setPayloadTab] = useState<"request" | "response">("response");
  const [copiedPath, setCopiedPath] = useState<boolean>(false);
  const [apiSearch, setApiSearch] = useState<string>("");
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const sections: any[] = (solution?.sections || []).filter((s: any) => {
    const loc = s?.display_location || solution?.display_location || "both";
    return loc !== "only_main";
  });

  // ── Extract Existing Strapi Sections Cleanly ──
  // 1) "Connected Solutions in One Intelligent Platform" (solution.feature-section pillars)
  const featureSections = sections.filter(
    (s) => s.__component === "solution.feature-section"
  );

  // 2) Collection-Card Sections:
  //    - BUILT FOR FINANCIAL ECOSYSTEMS (id: 306)
  //    - ONE CONNECTED ECOSYSTEM (id: 307)
  //    - API CATALOGUE (id: 308)
  const collectionSections = sections.filter(
    (s) => s.__component === "solution.collection-cards"
  );

  // 3) Workflow Section: END-TO-END CONNECTIVITY (id: 77)
  const workflowSection = sections.find(
    (s) => s.__component === "solution.workflow-section"
  );

  // 4) Optional Security & Governance section from Strapi (falls back to ApiSecurityGovernanceSection defaults)
  const secSecurityGov = sections.find(
    (s) =>
      s.__component === "solution.security-governance" ||
      String(s.title || "").toLowerCase().includes("security and control") ||
      String(s.badge || "").toLowerCase().includes("security & governance")
  );

  // Track handled IDs so any unexpected future Strapi sections still render
  const handledIds = new Set(
    [
      ...featureSections.map((s) => s.id),
      ...collectionSections.map((s) => s.id),
      workflowSection?.id,
      secSecurityGov?.id,
    ].filter(Boolean)
  );
  const extraStrapiSections = sections.filter((s) => s && !handledIds.has(s.id));

  // Optional feature cards & FAQs from Strapi
  const featureCards: any[] = solution?.feature_cards || [];
  const featureCardsHeading =
    sanitize(solution?.feature_cards_heading) ||
    "Enterprise Integration Governance & Operational Control";
  const featureCardsDesc =
    sanitize(solution?.feature_cards_description) ||
    "Configure verification, bureau, document, and payment APIs with audit-ready governance.";

  const faqs: any[] = solution?.faq_section?.faqs || [];
  const faqTitle = sanitize(solution?.faq_section?.title) || "You Ask. We Answer!";

  const activeDoc = API_DOCS_EXAMPLES[selectedDocIdx] || API_DOCS_EXAMPLES[0];
  const workflowSteps: any[] = workflowSection?.steps || [];
  const activeStep = workflowSteps[activeWorkflowIdx] || workflowSteps[0];

  const handleCopyEndpoint = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(activeDoc.path).catch(() => {});
    }
    setCopiedPath(true);
    setTimeout(() => setCopiedPath(false), 1800);
  };

  return (
    <div className="w-full bg-white text-slate-900 overflow-hidden">
      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 1 (PREVIOUS): CONNECTED SOLUTIONS IN ONE INTELLIGENT PLATFORM
          ════════════════════════════════════════════════════════════════════════ */}
      {featureSections.length > 0 && (
        <ConnectedApiPlatformSection
          allSections={featureSections}
          solution={solution}
        />
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 2 (NEW): ENTERPRISE API INTEGRATION — "Connect your existing systems."
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="enterprise-api-integration" className={SOLUTION_THEME.layout.sectionTintGradient}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[360px] rounded-full bg-purple-200/25 blur-[130px]"
        />

        <div className={SOLUTION_THEME.layout.container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className={SOLUTION_THEME.typography.eyebrowLight}>
                  <Link2 className="w-3.5 h-3.5 text-[#9a3f91]" />
                  ENTERPRISE API INTEGRATION
                </span>
              </div>

              <h2 className={SOLUTION_THEME.typography.h2Light}>
                Connect your existing systems. Extend their capabilities.
              </h2>

              <p className={SOLUTION_THEME.typography.subtitleLight}>
                iFLOW helps design and implement API-based integrations around your business
                workflows—from third-party verification to data exchange between lending
                applications.
              </p>

              {/* 2-Column Checkmark List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 pt-1">
                {INTEGRATION_HIGHLIGHTS.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-purple-100 text-[#623f99] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[2.75]" />
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-slate-700 leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link href="/book-a-demo" className={SOLUTION_THEME.buttons.primary}>
                  <span>Discuss an integration</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Interactive Architecture Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-purple-100/90 bg-white/90 p-6 sm:p-8 shadow-[0_18px_50px_rgba(98,63,153,0.08)]">
                {/* Top: Bank / NBFC Applications */}
                <div className="text-center mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    BANK / NBFC APPLICATIONS
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                  {BANK_APPLICATIONS.map((app, idx) => {
                    const isSelected = idx === selectedAppIdx;
                    return (
                      <button
                        key={app.code}
                        type="button"
                        onClick={() => setSelectedAppIdx(idx)}
                        className={`py-3 px-2 rounded-xl border text-center transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "border-[#623f99] bg-purple-50/80 text-[#623f99] shadow-sm -translate-y-0.5"
                            : "border-slate-200/80 bg-white text-[#0a1f44] hover:border-purple-200"
                        }`}
                      >
                        <span className="text-xs sm:text-sm font-extrabold block">
                          {app.code}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Vertical Connector Lines */}
                <div className="grid grid-cols-3 gap-6 px-12 my-2">
                  {[0, 1, 2].map((lineIdx) => (
                    <div key={lineIdx} className="flex flex-col items-center">
                      <div className="w-[1.5px] h-6 bg-purple-200" />
                    </div>
                  ))}
                </div>

                {/* Center Dark Purple iFLOW Integration Layer Bar */}
                <div className="rounded-2xl bg-gradient-to-r from-[#3B1259] via-[#501c78] to-[#2d0b47] text-white p-4 sm:p-5 shadow-xl flex items-center justify-between gap-4 border border-purple-400/20">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
                      <Braces className="w-5 h-5 text-purple-200" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-bold text-white truncate">
                        iFLOW Integration Layer
                      </div>
                      <div className="text-[11px] text-purple-200/85 truncate">
                        Map · Authenticate · Validate · Synchronise ({BANK_APPLICATIONS[selectedAppIdx].label})
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/20 text-[10px] font-mono font-bold tracking-wider text-emerald-300 flex-shrink-0">
                    ACTIVE
                  </span>
                </div>

                {/* Vertical Connector Lines with Dots */}
                <div className="grid grid-cols-3 gap-6 px-12 my-2">
                  {[0, 1, 2].map((lineIdx) => (
                    <div key={lineIdx} className="flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full bg-[#9a3f91]" />
                      <div className="w-[1.5px] h-5 bg-purple-200" />
                    </div>
                  ))}
                </div>

                {/* Bottom: Configured Third-Party Providers */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  {THIRD_PARTY_PROVIDERS.map((prov, idx) => {
                    const ProvIcon = prov.icon;
                    return (
                      <div
                        key={idx}
                        title={prov.detail}
                        className="rounded-xl border border-slate-200/80 bg-[#faf8fd] px-3 py-3 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#0a1f44]"
                      >
                        <ProvIcon className="w-4 h-4 text-[#623f99] flex-shrink-0" />
                        <span className="truncate">{prov.label}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="text-center mt-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    CONFIGURED THIRD-PARTY PROVIDERS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 3 (NEW): DEVELOPER EXPERIENCE — "Designed for developers."
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="developer-experience" className={SOLUTION_THEME.layout.sectionDark}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#7c3aed]/25 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 w-96 h-96 rounded-full bg-[#e51ede]/20 blur-[140px]"
        />

        <div className={SOLUTION_THEME.layout.container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-6">
              <span className={SOLUTION_THEME.typography.eyebrowDark}>
                <Code2 className="w-3.5 h-3.5 text-purple-300" />
                DEVELOPER EXPERIENCE
              </span>

              <h2 className={SOLUTION_THEME.typography.h2Dark}>
                Designed for developers. Built for enterprise integrations.
              </h2>

              <p className={SOLUTION_THEME.typography.subtitleDark}>
                A clear, practical developer experience for services included in your
                implementation—complete with integration guides, payloads and technical support.
              </p>

              <ul className="space-y-3 pt-1">
                {DEV_EXPERIENCE_POINTS.map((point, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-purple-100/95">
                    <Check className="w-4 h-4 text-[#e51ede] flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Request API documentation -> refers to Book a Demo */}
              <div className="pt-3">
                <Link href="/book-a-demo" className={SOLUTION_THEME.buttons.primary}>
                  <span>Request API documentation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Interactive Developer Console Mockup */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/15 bg-white shadow-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                {/* Dark Console Sidebar */}
                <div className="sm:col-span-4 bg-[#1c0f33] text-white p-5 flex flex-col justify-between border-b sm:border-b-0 sm:border-r border-white/10">
                  <div>
                    <div className="flex items-center gap-2 mb-6">
                      <Braces className="w-4 h-4 text-purple-300" />
                      <span className="font-bold text-sm tracking-tight">iFLOW</span>
                      <span className="px-1.5 py-0.5 rounded bg-white/10 text-[9px] font-mono font-bold text-purple-200">
                        DEV
                      </span>
                    </div>

                    <div className="space-y-1">
                      {DEV_SIDEBAR_ITEMS.map((item) => {
                        const ItemIcon = item.icon;
                        const isCatalogue = item.id === "catalogue";
                        return (
                          <div
                            key={item.id}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                              isCatalogue
                                ? "bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white font-semibold shadow-sm"
                                : "text-purple-200/75"
                            }`}
                          >
                            <ItemIcon className="w-3.5 h-3.5 flex-shrink-0" />
                            <span>{item.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quick API Switcher */}
                  <div className="mt-6 pt-4 border-t border-white/10 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300/70 block mb-1">
                      Sample Endpoints
                    </span>
                    {API_DOCS_EXAMPLES.map((ep, idx) => (
                      <button
                        key={ep.id}
                        type="button"
                        onClick={() => setSelectedDocIdx(idx)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                          idx === selectedDocIdx
                            ? "bg-white/15 text-white font-semibold"
                            : "text-purple-200/70 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {ep.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Main White Documentation Panel */}
                <div className="sm:col-span-8 p-6 text-slate-900 bg-white">
                  {/* Top Title + Available Pill */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 block mb-1">
                        API DOCUMENTATION
                      </span>
                      <h3 className="text-lg font-bold text-[#0a1f44]">
                        {activeDoc.name}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-[11px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Available
                    </span>
                  </div>

                  {/* Sub-tabs: Overview / Try API / Errors */}
                  <div className="flex items-center gap-5 border-b border-slate-100 mb-5 text-xs font-semibold">
                    {[
                      { id: "overview", label: "Overview" },
                      { id: "try", label: "Try API" },
                      { id: "errors", label: "Errors" },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setDocTab(t.id as "overview" | "try" | "errors")}
                        className={`pb-2.5 border-b-2 transition-colors cursor-pointer ${
                          docTab === t.id
                            ? "border-[#623f99] text-[#623f99]"
                            : "border-transparent text-slate-400 hover:text-slate-700"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  {/* Endpoint URL Bar */}
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 flex items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 font-mono text-[10px] font-bold flex-shrink-0">
                        {activeDoc.method}
                      </span>
                      <code className="text-xs font-mono text-slate-700 truncate">
                        {activeDoc.path}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEndpoint}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-[#623f99] cursor-pointer flex-shrink-0"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedPath ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  {docTab === "overview" && (
                    <div className="p-4 rounded-xl bg-[#faf8fd] border border-purple-100 text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {activeDoc.overviewDesc}
                    </div>
                  )}

                  {docTab === "try" && (
                    <>
                      {/* Sample Request / Response Toggle */}
                      <div className="flex items-center gap-2 mb-3">
                        <button
                          type="button"
                          onClick={() => setPayloadTab("request")}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                            payloadTab === "request"
                              ? "bg-[#623f99] text-white"
                              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                          }`}
                        >
                          Sample request
                        </button>
                        <button
                          type="button"
                          onClick={() => setPayloadTab("response")}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                            payloadTab === "response"
                              ? "bg-[#623f99] text-white"
                              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                          }`}
                        >
                          Sample response
                        </button>
                      </div>

                      {/* Code Block */}
                      <div className="rounded-xl bg-[#160b29] text-purple-100 p-4 font-mono text-xs overflow-x-auto leading-relaxed mb-3">
                        <pre className="m-0">
                          {payloadTab === "request"
                            ? activeDoc.sampleRequest
                            : activeDoc.sampleResponse}
                        </pre>
                      </div>
                    </>
                  )}

                  {docTab === "errors" && (
                    <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden mb-4">
                      {activeDoc.errors.map((err, eIdx) => (
                        <div key={eIdx} className="p-3 text-xs flex items-start gap-3">
                          <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-mono font-bold text-[10px]">
                            {err.code}
                          </span>
                          <div>
                            <div className="font-mono font-semibold text-[#0a1f44]">
                              {err.status}
                            </div>
                            <div className="text-slate-500 mt-0.5">{err.meaning}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-purple-400" />
                    <span>Illustrative payload — not a live endpoint</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 4 (PREVIOUS): SECURITY & GOVERNANCE
          ════════════════════════════════════════════════════════════════════════ */}
      <ApiSecurityGovernanceSection data={secSecurityGov} />

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 5 (PREVIOUS STRAPI COLLECTION SECTIONS):
          - BUILT FOR FINANCIAL ECOSYSTEMS (id: 306)
          - ONE CONNECTED ECOSYSTEM (id: 307)
          - API CATALOGUE (id: 308, with live search filter)
          ════════════════════════════════════════════════════════════════════════ */}
      {collectionSections.map((sec: any, sIdx: number) => {
        const isApiCatalogue =
          String(sec.badge || "").toUpperCase().includes("API CATALOGUE") ||
          String(sec.title || "").toLowerCase().includes("explore apis") ||
          sec.id === 308;

        const cards: any[] = sec.cards || [];
        const filteredCards =
          isApiCatalogue && apiSearch.trim()
            ? cards.filter(
                (c: any) =>
                  String(c.title || "").toLowerCase().includes(apiSearch.toLowerCase()) ||
                  String(c.description || "").toLowerCase().includes(apiSearch.toLowerCase())
              )
            : cards;

        const sectionBg =
          sIdx % 2 === 0 ? SOLUTION_THEME.layout.sectionTint : SOLUTION_THEME.layout.sectionLight;

        return (
          <section
            key={`collection-${sec.id || sIdx}`}
            id={isApiCatalogue ? "api-catalogue" : `ecosystem-section-${sec.id || sIdx}`}
            className={sectionBg}
          >
            <div className={SOLUTION_THEME.layout.container}>
              <div className={SOLUTION_THEME.layout.headerWrapper}>
                {sec.badge && (
                  <span className={SOLUTION_THEME.typography.eyebrowLight}>
                    <Sparkles className="w-3.5 h-3.5 text-[#9a3f91]" />
                    {sanitize(sec.badge)}
                  </span>
                )}
                {sec.title && (
                  <h2 className={SOLUTION_THEME.typography.h2Light}>
                    {sanitize(sec.title)}
                  </h2>
                )}
                {sec.description && (
                  <p className={`${SOLUTION_THEME.typography.subtitleLight} max-w-2xl mx-auto`}>
                    {sanitize(sec.description)}
                  </p>
                )}
              </div>

              {/* Search Input for API Catalogue */}
              {isApiCatalogue && (
                <div className="max-w-md mx-auto mb-10">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={apiSearch}
                      onChange={(e) => setApiSearch(e.target.value)}
                      placeholder="Search APIs (e.g. PAN, Bureau, GST, eNACH)..."
                      className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-purple-200/80 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#623f99] shadow-xs"
                    />
                  </div>
                </div>
              )}

              {/* Responsive Cards Grid */}
              <div
                className={`grid grid-cols-1 md:grid-cols-2 ${
                  cards.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
                } gap-6 sm:gap-7`}
              >
                {filteredCards.map((card: any, cIdx: number) => {
                  const IconComp = getCardIcon(card.title, cIdx);
                  return (
                    <div
                      key={card.id || cIdx}
                      className="group rounded-3xl p-7 bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:shadow-purple-950/10 hover:border-purple-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-11 h-11 rounded-2xl bg-purple-50 text-[#623f99] flex items-center justify-center mb-5 group-hover:bg-gradient-to-r group-hover:from-[#623f99] group-hover:to-[#9a3f91] group-hover:text-white transition-all duration-300">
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
                            <IconComp className="w-5 h-5" />
                          )}
                        </div>
                        <h3 className={`${SOLUTION_THEME.typography.h3Card} mb-2 group-hover:text-[#623f99] transition-colors`}>
                          {sanitize(card.title)}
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

              {isApiCatalogue && filteredCards.length === 0 && (
                <p className="text-center text-sm text-slate-500 mt-6">
                  No APIs matched &ldquo;{apiSearch}&rdquo;. Try searching for PAN, GST, Bureau, or eNACH.
                </p>
              )}
            </div>
          </section>
        );
      })}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 6 (PREVIOUS): END-TO-END CONNECTIVITY WORKFLOW (Strapi ID: 77)
          ════════════════════════════════════════════════════════════════════════ */}
      {workflowSection && workflowSteps.length > 0 && (
        <section id="end-to-end-connectivity" className={SOLUTION_THEME.layout.sectionTintGradient}>
          <div className={SOLUTION_THEME.layout.container}>
            <div className={SOLUTION_THEME.layout.headerWrapper}>
              {workflowSection.badge && (
                <span className={SOLUTION_THEME.typography.eyebrowLight}>
                  <Workflow className="w-3.5 h-3.5 text-[#9a3f91]" />
                  {sanitize(workflowSection.badge)}
                </span>
              )}
              {workflowSection.title && (
                <h2 className={SOLUTION_THEME.typography.h2Light}>
                  {sanitize(workflowSection.title)}
                </h2>
              )}
              {workflowSection.description && (
                <p className={`${SOLUTION_THEME.typography.subtitleLight} max-w-2xl mx-auto`}>
                  {sanitize(workflowSection.description)}
                </p>
              )}
            </div>

            {/* Interactive Steps Timeline */}
            <div className="max-w-6xl mx-auto mb-10">
              <div className="overflow-x-auto no-scrollbar py-4 px-2">
                <div className="relative min-w-[680px] md:min-w-0">
                  <div className="absolute top-5 left-8 right-8 h-[3px] bg-purple-100 z-0 rounded-full">
                    <div
                      className="h-full bg-gradient-to-r from-[#623f99] via-[#9a3f91] to-[#e51ede] rounded-full transition-all duration-500"
                      style={{
                        width:
                          workflowSteps.length > 1
                            ? `${(activeWorkflowIdx / (workflowSteps.length - 1)) * 100}%`
                            : "100%",
                      }}
                    />
                  </div>

                  <div className="flex items-start justify-between relative z-10">
                    {workflowSteps.map((step: any, idx: number) => {
                      const isActive = idx === activeWorkflowIdx;
                      const isPassed = idx < activeWorkflowIdx;
                      const StepIcon = getWorkflowStepIcon(step.title, idx);

                      return (
                        <button
                          key={step.id || idx}
                          type="button"
                          onClick={() => setActiveWorkflowIdx(idx)}
                          className="flex flex-col items-center group focus:outline-none flex-1 px-1 cursor-pointer"
                        >
                          <div
                            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                              isActive
                                ? "bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white ring-4 ring-purple-200 shadow-lg scale-110"
                                : isPassed
                                ? "bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white shadow-md"
                                : "bg-white border-2 border-purple-200 text-[#623f99] group-hover:border-purple-300"
                            }`}
                          >
                            <StepIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                          </div>
                          <span
                            className={`mt-3 text-[11px] sm:text-xs text-center leading-snug max-w-[105px] transition-colors ${
                              isActive
                                ? "font-bold text-[#9a3f91]"
                                : isPassed
                                ? "font-semibold text-[#0a1f44]"
                                : "font-medium text-slate-500"
                            }`}
                          >
                            {sanitize(step.title)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Active Step Detail Card */}
            {activeStep && (
              <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-[0_12px_40px_rgba(98,63,153,0.08)] relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#623f99] via-[#9a3f91] to-[#e51ede]" />
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center flex-shrink-0 text-[#623f99]">
                    {React.createElement(getWorkflowStepIcon(activeStep.title, activeWorkflowIdx), {
                      className: "w-7 h-7",
                    })}
                  </div>
                  <div className="flex-1">
                    <span className="inline-block px-3 py-1 bg-purple-100/80 text-[#9a3f91] rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                      Stage {activeWorkflowIdx + 1} of {workflowSteps.length}
                    </span>
                    <h3 className={`${SOLUTION_THEME.typography.h3Card} mb-1`}>
                      {sanitize(activeStep.title)}
                    </h3>
                    {activeStep.description && (
                      <p className={SOLUTION_THEME.typography.bodyText}>
                        {sanitize(activeStep.description)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 7: OPTIONAL STRAPI FEATURE CARDS & ANY EXTRA STRAPI SECTIONS
          ════════════════════════════════════════════════════════════════════════ */}
      {featureCards.length > 0 && (
        <section id="api-governance-cards" className={SOLUTION_THEME.layout.sectionLight}>
          <div className={SOLUTION_THEME.layout.container}>
            <div className={SOLUTION_THEME.layout.headerWrapper}>
              <span className={SOLUTION_THEME.typography.eyebrowLight}>
                <ShieldCheck className="w-3.5 h-3.5 text-[#9a3f91]" />
                COMPLIANCE &amp; GOVERNANCE
              </span>
              <h2 className={SOLUTION_THEME.typography.h2Light}>{featureCardsHeading}</h2>
              <p className={`${SOLUTION_THEME.typography.subtitleLight} max-w-2xl mx-auto`}>
                {featureCardsDesc}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featureCards.map((card: any, idx: number) => {
                const FallbackIcon = getCardIcon(card.title, idx);
                return (
                  <div
                    key={card.id || idx}
                    className="rounded-2xl p-6 bg-white border border-purple-100/90 shadow-sm flex items-start gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#623f99] flex items-center justify-center flex-shrink-0">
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
                      <h3 className="text-sm sm:text-base font-bold text-[#0a1f44]">
                        {sanitize(card.title)}
                      </h3>
                      {card.description && (
                        <p className="text-xs sm:text-sm text-slate-600 mt-1">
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
      )}

      {extraStrapiSections.length > 0 && (
        <div className="space-y-0">
          {extraStrapiSections.map((sec, idx) => (
            <SectionRenderer
              key={`api-extra-${sec.id || idx}`}
              section={sec}
              solution={solution}
              solutionSlug="on-boarding-journey"
              index={idx}
            />
          ))}
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 8 (PREVIOUS): FREQUENTLY ASKED QUESTIONS (Strapi faq_section)
          ════════════════════════════════════════════════════════════════════════ */}
      {faqs.length > 0 && (
        <section id="faq" className={SOLUTION_THEME.layout.sectionLight}>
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
                        ? "border-purple-300 bg-[#faf8fd] shadow-md shadow-purple-950/5"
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
          SECTION 9 (PREVIOUS): ENTERPRISE DEPLOYMENT CTA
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
            Accelerate Your Digital Onboarding with{" "}
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-transparent">
              iFLOW Cloud Platform
            </span>
          </h2>

          <p className={`${SOLUTION_THEME.typography.subtitleDark} max-w-2xl mx-auto`}>
            Join leading banks, NBFCs, and fintech platforms cutting decision time to under 3 minutes
            while cutting operational costs by 45%. Schedule a live architecture walkthrough today.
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
            {[
              "Decision Time < 3 Mins",
              "80+ Pre-Built Fintech APIs",
              "100% RBI Digital Lending Compliant",
            ].map((metric, mIdx) => (
              <div key={mIdx} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{metric}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
