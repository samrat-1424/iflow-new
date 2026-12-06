"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionRenderer from "@/components/SectionRenderer";
import DsaComparison from "@/components/sections/DsaComparison";
import { SOLUTION_THEME } from "@/utils/solutionTheme";
import {
  Users,
  LayoutDashboard,
  BarChart3,
  TrendingUp,
  Wallet,
  Coins,
  FileText,
  Plus,
  ArrowRight,
  Check,
  Sparkles,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ChevronDown,
  Layers,
  FileCheck,
  FileCheck2,
  Sliders,
  Search,
  Upload,
  Clock,
  Building2,
  ClipboardCheck,
  LucideIcon,
} from "lucide-react";

interface DsaViewProps {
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

function getCardIcon(title: string): LucideIcon {
  const t = title.toLowerCase();
  if (t.includes("invoice") || t.includes("reconciliation")) return FileCheck2;
  if (t.includes("payout")) return Wallet;
  if (t.includes("sma") || t.includes("search")) return Search;
  if (t.includes("report") || t.includes("analytics") || t.includes("mis")) return BarChart3;
  if (t.includes("maker") || t.includes("audit")) return ShieldCheck;
  if (t.includes("sla") || t.includes("escalation")) return Clock;
  return Layers;
}

// ────────────────────────────────────────────────────────────────────────────
// DATA: COMMISSION LEDGER (FOR DSAs — "Know What You Earn and What Is Pending.")
// ────────────────────────────────────────────────────────────────────────────
const COMMISSION_LEDGER_ROWS = [
  {
    appId: "APP-29018",
    lender: "Unity Bank · Home Loan",
    disbursed: "₹42,00,000",
    rate: "0.45%",
    commission: "₹18,900",
    status: "Received",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
  },
  {
    appId: "APP-10482",
    lender: "Prime Finance · Business",
    disbursed: "₹25,00,000",
    rate: "0.80%",
    commission: "₹20,000",
    status: "Partial",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200/70",
  },
  {
    appId: "APP-84291",
    lender: "Axis Finance · Personal",
    disbursed: "₹8,50,000",
    rate: "1.20%",
    commission: "₹10,200",
    status: "Expected",
    badgeClass: "bg-purple-50 text-[#623f99] border-purple-200/70",
  },
];

// ────────────────────────────────────────────────────────────────────────────
// DATA: 01 · DIGITAL DSA ONBOARDING STEPS
// ────────────────────────────────────────────────────────────────────────────
const ONBOARDING_WIZARD_STEPS = [
  { id: 1, title: "Basic information", pan: "AJZPM4821K", constitution: "Partnership firm", address: "402, Meridian Business Park, Pune, Maharashtra" },
  { id: 2, title: "Business / Firm details", pan: "AJZPM4821K", constitution: "Partnership firm", address: "402, Meridian Business Park, Pune, Maharashtra" },
  { id: 3, title: "KYC & documents", pan: "AJZPM4821K", constitution: "Partnership firm", address: "402, Meridian Business Park, Pune, Maharashtra" },
  { id: 4, title: "Banking details", pan: "AJZPM4821K", constitution: "Partnership firm", address: "HDFC Bank · Account XXXX8412 (Verified)" },
  { id: 5, title: "Organisation mapping", pan: "AJZPM4821K", constitution: "West Region", address: "Pune Central Branch · 6 mapped connectors" },
  { id: 6, title: "Review & submit", pan: "AJZPM4821K", constitution: "Ready for Approval", address: "All 6 mandatory KYC & firm checks complete" },
];

// ────────────────────────────────────────────────────────────────────────────
// DATA: 02 · MULTI-LEVEL GOVERNANCE
// ────────────────────────────────────────────────────────────────────────────
const APPROVAL_TIMELINE = [
  { step: 1, label: "Application submitted", meta: "18 Jun · 10:42", status: "done" },
  { step: 2, label: "System validation", meta: "18 Jun · 10:43", status: "done" },
  { step: 3, label: "Regional verification", meta: "19 Jun · 15:18", status: "done" },
  { step: 4, label: "Credit due diligence", meta: "Assigned to R. Mehta", status: "active" },
  { step: 5, label: "Final approval", meta: "Awaiting previous stage", status: "pending" },
];

// ────────────────────────────────────────────────────────────────────────────
// DATA: 03 · LEAD & LOAN MONITORING
// ────────────────────────────────────────────────────────────────────────────
const LEAD_MONITORING_ROWS = [
  { id: "LD-90412", customer: "Rohan Deshmukh", dsa: "DSA-W-1042", region: "West", product: "Business Loan", date: "19 Jun", bre: "Qualified", breColor: "bg-emerald-50 text-emerald-700", los: "In progress", losColor: "bg-sky-50 text-sky-700" },
  { id: "LD-90408", customer: "Meera Enterprises", dsa: "DSA-S-0817", region: "South", product: "Home Loan", date: "18 Jun", bre: "Manual review", breColor: "bg-purple-50 text-[#623f99]", los: "Query raised", losColor: "bg-amber-50 text-amber-700" },
  { id: "LD-90401", customer: "Arvind Patel", dsa: "DSA-W-1042", region: "West", product: "LAP", date: "18 Jun", bre: "Qualified", breColor: "bg-emerald-50 text-emerald-700", los: "Sanctioned", losColor: "bg-emerald-50 text-emerald-700" },
  { id: "LD-90394", customer: "Kiran Traders", dsa: "DSA-N-0441", region: "North", product: "Vehicle Loan", date: "17 Jun", bre: "Rejected", breColor: "bg-rose-50 text-rose-700", los: "Closed", losColor: "bg-slate-100 text-slate-600" },
];

const LEAD_PIPELINE_STAGES = [
  "New",
  "DOC processing",
  "BRE qualified",
  "LOS in progress",
  "Query raised",
  "Sanctioned",
  "Disbursed",
];

// ────────────────────────────────────────────────────────────────────────────
// DATA: 04 · COMMISSION, INVOICE & PAYOUT CONSOLE
// ────────────────────────────────────────────────────────────────────────────
const SETTLEMENT_CONSOLE_ROWS = [
  { dsa: "Vertex Loan Services", code: "DSA-W-1042", invoice: "INV-2506-0182", disb: "₹1.42 Cr", gross: "₹3,84,200", tds: "₹38,420", net: "₹3,45,780", status: "Approved", statusClass: "bg-emerald-50 text-emerald-700" },
  { dsa: "Nova Finance Associates", code: "DSA-S-0817", invoice: "INV-2506-0179", disb: "₹96.5 L", gross: "₹2,12,450", tds: "₹21,245", net: "₹1,91,205", status: "Under review", statusClass: "bg-amber-50 text-amber-700" },
  { dsa: "Aria Credit Partners", code: "DSA-E-0312", invoice: "INV-2506-0168", disb: "₹62.8 L", gross: "₹1,48,100", tds: "₹14,810", net: "₹1,33,290", status: "Query raised", statusClass: "bg-purple-50 text-[#623f99]" },
];

export default function DsaView({ solution }: DsaViewProps) {
  const [activeSidebarTab, setActiveSidebarTab] = useState<string>("overview");
  const [commandTab, setCommandTab] = useState<string>("command");
  const [onboardingStep, setOnboardingStep] = useState<number>(3);
  const [productToggles, setProductToggles] = useState<Record<string, boolean>>({
    "Home Loan": true,
    "Business Loan": true,
    "Vehicle Loan": false,
  });
  const [leadQuery, setLeadQuery] = useState<string>("");
  const [settlementTab, setSettlementTab] = useState<"ledger" | "invoice" | "payouts">("ledger");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const sections: any[] = (solution?.sections || []).filter((s: any) => {
    const loc = s?.display_location || solution?.display_location || "both";
    return loc !== "only_main";
  });

  // ── Dynamic Strapi Sections for DSA Management System ──
  const secIndustry = sections.find(
    (s) =>
      s &&
      (String(s.title || "").toUpperCase().includes("INDUSTRY SPECIFIC") ||
        String(s.description || "").toLowerCase().includes("zero leakage") ||
        String(s.description || "").toLowerCase().includes("qualify"))
  );

  const secRuleEngine = sections.find(
    (s) =>
      s &&
      (String(s.title || "").toUpperCase().includes("RULE ENGINE") ||
        String(s.description || "").toLowerCase().includes("automate your loan"))
  );

  const secAllInOne = sections.find(
    (s) =>
      s &&
      (String(s.title || "").toUpperCase().includes("ALL-IN-ONE") ||
        String(s.description || "").toLowerCase().includes("connectors"))
  );

  const secCollectionCards = sections.find(
    (s) =>
      s &&
      (s.__component === "solution.collection-cards" ||
        String(s.title || "").toLowerCase().includes("financial control") ||
        (Array.isArray(s.cards) && s.cards.length > 0))
  );

  const handledIds = new Set(
    [
      secIndustry?.id,
      secRuleEngine?.id,
      secAllInOne?.id,
      secCollectionCards?.id,
    ].filter(Boolean)
  );

  const additionalSections = sections.filter(
    (s: any) => s && (!s.id || !handledIds.has(s.id))
  );

  const featureCardsHeading =
    sanitize(solution?.feature_cards_heading) || "Control That Follows Every Workflow";
  const featureCardsDescription =
    sanitize(solution?.feature_cards_description) ||
    "Protect sensitive operational information with configurable access, accountability and oversight.";
  const featureCards = Array.isArray(solution?.feature_cards) ? solution.feature_cards : [];

  const faqTitle = sanitize(solution?.faq_section?.title) || "You Ask. We Answer!";
  const faqs =
    Array.isArray(solution?.faq_section?.faqs) && solution.faq_section.faqs.length > 0
      ? solution.faq_section.faqs
      : [
          {
            id: 1,
            question: "What is a DSA management solution?",
            answer:
              "A DSA (Direct Selling Agent) management solution is a digital platform that helps lenders manage the complete DSA lifecycle, including onboarding, lead assignment, application tracking, document collection, commission management, and performance monitoring.",
          },
          {
            id: 2,
            question: "How does iFLOW help manage DSA operations?",
            answer:
              "iFLOW automates the entire DSA workflow by enabling digital onboarding, real-time lead distribution, application status tracking, document verification, and automated payout management.",
          },
          {
            id: 3,
            question: "Can multiple DSAs work on the platform simultaneously?",
            answer:
              "Yes. The platform is designed to support multiple DSAs, branches, and sales teams simultaneously with granular role-based access control.",
          },
        ];

  const activeStepObj =
    ONBOARDING_WIZARD_STEPS.find((s) => s.id === onboardingStep) || ONBOARDING_WIZARD_STEPS[2];

  const filteredLeads = leadQuery.trim()
    ? LEAD_MONITORING_ROWS.filter(
        (l) =>
          l.id.toLowerCase().includes(leadQuery.toLowerCase()) ||
          l.customer.toLowerCase().includes(leadQuery.toLowerCase()) ||
          l.product.toLowerCase().includes(leadQuery.toLowerCase()) ||
          l.region.toLowerCase().includes(leadQuery.toLowerCase())
      )
    : LEAD_MONITORING_ROWS;

  return (
    <div className="w-full bg-white text-slate-900 overflow-hidden">
      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 1 (EXISTING): FOR DIRECT SELLING AGENTS — "Run Your Entire DSA Business"
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="dsa-overview" aria-labelledby="dsa-heading" className={SOLUTION_THEME.layout.sectionTintGradient}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 left-1/4 w-[500px] h-[500px] bg-purple-200/35 rounded-full blur-[120px] -z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-[#9a3f91]/15 rounded-full blur-[100px] -z-10"
        />

        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={SOLUTION_THEME.typography.eyebrowLight}>
              <Users className="w-3.5 h-3.5 text-[#9a3f91]" />
              FOR DIRECT SELLING AGENTS
            </span>
            <h2 id="dsa-heading" className={SOLUTION_THEME.typography.h2Light}>
              Run Your Entire DSA Business From One Platform.
            </h2>
            <p className={`${SOLUTION_THEME.typography.subtitleLight} max-w-2xl mx-auto`}>
              Bring loan enquiries, multiple lenders, customer documents, employee follow-ups and
              commission settlements out of disconnected spreadsheets and messaging platforms—and
              into one structured workspace.
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div
              aria-hidden="true"
              className="absolute -inset-3 bg-gradient-to-r from-purple-300/35 via-fuchsia-300/25 to-purple-200/35 rounded-[32px] blur-2xl -z-10"
            />

            <div className="relative rounded-2xl sm:rounded-3xl border border-purple-200/90 bg-white shadow-2xl shadow-purple-950/15 overflow-hidden">
              <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-white border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#623f99] to-[#9a3f91] flex items-center justify-center text-white text-[10px] font-black shadow-xs">
                    iF
                  </div>
                  <span className="font-extrabold text-slate-900 text-sm tracking-tight">iFLOW</span>
                  <span className="text-slate-300 text-xs">|</span>
                  <span className="text-xs font-semibold text-slate-600 tracking-tight">DSA Business</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-purple-100 border border-purple-200/80 flex items-center justify-center text-[#623f99] text-xs font-bold">
                  AK
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[470px]">
                <aside className="md:col-span-3 bg-[#170f29] text-white p-4 sm:p-5 flex flex-col justify-between border-r border-purple-950/50">
                  <div className="space-y-1.5">
                    {[
                      { id: "overview", label: "Overview", icon: LayoutDashboard },
                      { id: "leads", label: "Leads", icon: Users },
                      { id: "applications", label: "Applications", icon: FileText },
                      { id: "commission", label: "Commission", icon: Wallet },
                      { id: "reports", label: "Reports", icon: BarChart3 },
                    ].map((item) => {
                      const isActive = activeSidebarTab === item.id;
                      const IconComp = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveSidebarTab(item.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                            isActive
                              ? "bg-gradient-to-r from-purple-800/80 to-purple-900/60 text-white font-semibold shadow-inner border-l-3 border-[#9a3f91]"
                              : "text-purple-200/70 hover:text-white hover:bg-purple-950/40"
                          }`}
                        >
                          <IconComp className={`w-4 h-4 ${isActive ? "text-[#c084fc]" : "text-purple-300/60"}`} />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-4 border-t border-purple-900/50 text-[11px] text-purple-300/70 space-y-1">
                    <div className="flex items-center justify-between">
                      <span>Active Lenders</span>
                      <span className="font-mono font-bold text-white">11 Lenders</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-purple-400/60">
                      <span>Status</span>
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Live Synchronized
                      </span>
                    </div>
                  </div>
                </aside>

                <div className="md:col-span-9 bg-[#faf9fd] p-4 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                        MONDAY, 18 JUN
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                        Good morning, Arjun
                      </h3>
                    </div>

                    <Link
                      href="/book-a-demo"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white text-xs font-semibold shadow-sm hover:shadow-md hover:scale-[1.02] transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>New enquiry</span>
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-white p-3.5 rounded-xl border border-slate-200/70 shadow-2xs">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-medium text-slate-500">Total enquiries</span>
                        <TrendingUp className="w-3.5 h-3.5 text-[#623f99]" />
                      </div>
                      <div className="text-xl sm:text-2xl font-extrabold text-slate-900">1,284</div>
                      <div className="text-[10px] font-semibold text-emerald-600 mt-1">+12% vs last month</div>
                    </div>

                    <div className="bg-white p-3.5 rounded-xl border border-slate-200/70 shadow-2xs">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-medium text-slate-500">Active applications</span>
                        <FileText className="w-3.5 h-3.5 text-[#623f99]" />
                      </div>
                      <div className="text-xl sm:text-2xl font-extrabold text-slate-900">326</div>
                      <div className="text-[10px] text-slate-400 font-medium mt-1">Across 11 lenders</div>
                    </div>

                    <div className="bg-white p-3.5 rounded-xl border border-slate-200/70 shadow-2xs">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-medium text-slate-500">Disbursed value</span>
                        <Wallet className="w-3.5 h-3.5 text-[#623f99]" />
                      </div>
                      <div className="text-xl sm:text-2xl font-extrabold text-[#623f99]">₹8.42 Cr</div>
                      <div className="text-[10px] text-slate-400 font-medium mt-1">This quarter</div>
                    </div>

                    <div className="bg-white p-3.5 rounded-xl border border-slate-200/70 shadow-2xs">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-medium text-slate-500">Commission receivable</span>
                        <Coins className="w-3.5 h-3.5 text-[#9a3f91]" />
                      </div>
                      <div className="text-xl sm:text-2xl font-extrabold text-[#9a3f91]">₹12.8 L</div>
                      <div className="text-[10px] text-[#9a3f91] font-semibold mt-1">₹4.2 L pending</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                    <div className="sm:col-span-7 bg-white p-4 rounded-xl border border-slate-200/70 shadow-2xs">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-slate-900">Application pipeline</span>
                        <span className="text-[10px] font-mono text-slate-400">Last 6 months</span>
                      </div>
                      <div className="h-32 flex items-end justify-between gap-2 pt-2 px-1">
                        {[
                          { month: "Jan", height: "42%" },
                          { month: "Feb", height: "58%" },
                          { month: "Mar", height: "52%" },
                          { month: "Apr", height: "76%" },
                          { month: "May", height: "88%" },
                          { month: "Jun", height: "100%" },
                        ].map((bar, bIdx) => (
                          <div key={bIdx} className="flex-1 flex flex-col items-center gap-1.5">
                            <div className="w-full relative flex items-end justify-center h-24">
                              <div
                                style={{ height: bar.height }}
                                className="w-full max-w-[28px] rounded-t-md bg-gradient-to-t from-[#623f99] to-[#9a3f91]"
                              />
                            </div>
                            <span className="text-[10px] font-mono text-slate-400">{bar.month}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="sm:col-span-5 bg-white p-4 rounded-xl border border-slate-200/70 shadow-2xs">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-slate-900">Lender performance</span>
                        <span className="text-[10px] font-mono text-slate-400">Applications</span>
                      </div>
                      <div className="space-y-3">
                        {[
                          { name: "Axis Finance", count: 88, barColor: "bg-[#623f99]" },
                          { name: "Prime NBFC", count: 62, barColor: "bg-[#9a3f91]" },
                          { name: "Unity Bank", count: 49, barColor: "bg-[#9a3f91]/70" },
                          { name: "Capital One", count: 32, barColor: "bg-[#4c1d95]" },
                        ].map((lender, lIdx) => (
                          <div key={lIdx} className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-slate-700">{lender.name}</span>
                              <span className="font-mono font-bold text-slate-900">{lender.count}</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                              <div style={{ width: `${lender.count}%` }} className={`h-full ${lender.barColor} rounded-full`} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Bottom Stat Cards */}
            <div className="mt-8 rounded-2xl border border-purple-100/90 bg-white p-5 sm:p-6 shadow-xl shadow-purple-900/5">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:divide-x sm:divide-slate-100">
                <div className="text-center sm:text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#623f99]">1,284</div>
                  <div className="text-xs font-semibold text-slate-600 mt-1">Total enquiries</div>
                </div>
                <div className="text-center sm:text-left sm:pl-6">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#9a3f91]">326</div>
                  <div className="text-xs font-semibold text-slate-600 mt-1">Active applications</div>
                </div>
                <div className="text-center sm:text-left sm:pl-6">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#623f99]">₹8.42 Cr</div>
                  <div className="text-xs font-semibold text-slate-600 mt-1">Total disbursement</div>
                </div>
                <div className="text-center sm:text-left sm:pl-6">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#9a3f91]">₹12.8 L</div>
                  <div className="text-xs font-semibold text-slate-600 mt-1">Commission receivable</div>
                </div>
                <div className="text-center sm:text-left sm:pl-6 col-span-2 sm:col-span-1">
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">42</div>
                  <div className="text-xs font-semibold text-slate-600 mt-1">Pending follow-ups</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 2 (NEW — IMAGE 2): FINANCIAL CONTROL — "Know What You Earn and What Is Pending."
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="dsa-commission-control" className={SOLUTION_THEME.layout.sectionLight}>
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-6xl mx-auto rounded-3xl border border-purple-100/90 bg-gradient-to-br from-[#faf8fd] via-white to-[#fdf7fd] p-7 sm:p-10 lg:p-12 shadow-[0_18px_50px_rgba(98,63,153,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy & 3 KPI Cards */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className={SOLUTION_THEME.typography.eyebrowLight}>
                    <Coins className="w-3.5 h-3.5 text-[#9a3f91]" />
                    FINANCIAL CONTROL
                  </span>
                </div>

                <h2 className={SOLUTION_THEME.typography.h2Light}>
                  Know What You Earn and What Is Pending.
                </h2>

                <p className={SOLUTION_THEME.typography.bodyText}>
                  Track expected, received and outstanding commission with manual updates or
                  integration-based synchronisation configured to your lender relationships.
                </p>

                <div className="space-y-3 pt-1">
                  <div className="p-4 rounded-2xl bg-white border border-purple-100/90 shadow-2xs">
                    <span className="text-xs font-medium text-slate-500 block mb-1">Expected</span>
                    <span className="text-2xl font-extrabold text-[#0a1f44]">₹18,42,600</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl bg-white border border-purple-100/90 shadow-2xs">
                      <span className="text-xs font-medium text-slate-500 block mb-1">Received</span>
                      <span className="text-lg sm:text-xl font-extrabold text-[#623f99]">₹14,08,200</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-purple-100/90 shadow-2xs">
                      <span className="text-xs font-medium text-slate-500 block mb-1">Balance</span>
                      <span className="text-lg sm:text-xl font-extrabold text-[#9a3f91]">₹4,34,400</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Commission Ledger Table */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-purple-100 bg-white p-5 sm:p-6 shadow-md">
                  <div className="flex items-center justify-between pb-4 mb-2 border-b border-slate-100">
                    <h3 className="text-base sm:text-lg font-bold text-[#0a1f44]">Commission ledger</h3>
                    <span className="text-xs font-semibold text-slate-500 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/70">
                      June 2025
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {COMMISSION_LEDGER_ROWS.map((row) => (
                      <div
                        key={row.appId}
                        className="py-4 grid grid-cols-2 sm:grid-cols-12 gap-3 items-center"
                      >
                        <div className="sm:col-span-4">
                          <div className="text-xs sm:text-sm font-bold text-[#0a1f44]">{row.appId}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">{row.lender}</div>
                        </div>
                        <div className="sm:col-span-2">
                          <span className="text-[10px] text-slate-400 uppercase block">Disbursed</span>
                          <span className="text-xs font-semibold text-slate-800">{row.disbursed}</span>
                        </div>
                        <div className="sm:col-span-2">
                          <span className="text-[10px] text-slate-400 uppercase block">Rate</span>
                          <span className="text-xs font-semibold text-slate-800">{row.rate}</span>
                        </div>
                        <div className="sm:col-span-2">
                          <span className="text-[10px] text-slate-400 uppercase block">Commission</span>
                          <span className="text-xs font-bold text-[#0a1f44]">{row.commission}</span>
                        </div>
                        <div className="sm:col-span-2 sm:text-right">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${row.badgeClass}`}
                          >
                            ● {row.status}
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
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 3 (EXISTING): TWO SPECIALISED SOLUTIONS. ONE CONNECTED DSA ECOSYSTEM.
          ════════════════════════════════════════════════════════════════════════ */}
      <DsaComparison />

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 4 (NEW — IMAGE 3): FOR BANKS AND FINANCIAL INSTITUTIONS
          "Complete Control Over Your DSA Network. From Onboarding to Payout."
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="dsa-bank-command-centre" className={SOLUTION_THEME.layout.sectionDark}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/3 w-96 h-96 rounded-full bg-[#7c3aed]/25 blur-[130px]"
        />
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={SOLUTION_THEME.typography.eyebrowDark}>
              <Building2 className="w-3.5 h-3.5 text-purple-300" />
              FOR BANKS AND FINANCIAL INSTITUTIONS
            </span>
            <h2 className={SOLUTION_THEME.typography.h2Dark}>
              Complete Control Over Your DSA Network. From Onboarding to Payout.
            </h2>
            <p className={`${SOLUTION_THEME.typography.subtitleDark} max-w-2xl mx-auto`}>
              Digitise the complete lifecycle of Direct Selling Agents—from registration, due
              diligence and configurable approvals to lead monitoring, commission calculation,
              invoice management and payout.
            </p>
          </div>

          {/* Interactive Channel Governance Command Centre Mockup */}
          <div className="max-w-5xl mx-auto rounded-3xl border border-white/15 bg-white text-slate-900 shadow-2xl overflow-hidden">
            <div className="px-6 py-3.5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <span className="font-extrabold text-[#0a1f44]">iFLOW</span>
                <span className="text-slate-300">|</span>
                <span>Channel Governance</span>
              </div>
              <span className="w-7 h-7 rounded-full bg-purple-100 text-[#623f99] text-[11px] font-bold flex items-center justify-center">
                RM
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <aside className="md:col-span-3 bg-[#1c0f33] text-white p-4 space-y-1.5">
                {[
                  { id: "command", label: "Command centre" },
                  { id: "registry", label: "DSA registry" },
                  { id: "approvals", label: "Approvals" },
                  { id: "leads", label: "Leads" },
                  { id: "finance", label: "Finance" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCommandTab(tab.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      commandTab === tab.id
                        ? "bg-white/15 text-white font-semibold"
                        : "text-purple-200/70 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </aside>

              <div className="md:col-span-9 p-5 sm:p-6 bg-[#faf9fd] space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      NETWORK OVERVIEW · SAMPLE DATA
                    </span>
                    <h3 className="text-lg font-bold text-[#0a1f44]">DSA operations command centre</h3>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white text-xs font-semibold">
                    01 Jun – 30 Jun
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: "Registered DSAs", value: "2,486" },
                    { label: "Pending approvals", value: "38" },
                    { label: "BRE qualified", value: "842" },
                    { label: "Total disbursement", value: "₹128.4 Cr" },
                  ].map((k, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                      <span className="text-[11px] text-slate-500 block">{k.label}</span>
                      <span className="text-lg sm:text-xl font-extrabold text-[#0a1f44] mt-1 block">{k.value}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-5 rounded-xl bg-white border border-slate-200/80 p-4">
                    <div className="flex items-center justify-between text-xs font-bold text-[#0a1f44] mb-3">
                      <span>Regional performance</span>
                      <span className="text-[10px] text-slate-400 font-normal">Live map view</span>
                    </div>
                    <div className="h-24 rounded-xl bg-gradient-to-br from-purple-100/70 to-fuchsia-100/50 flex items-center justify-center relative">
                      <div className="flex items-center gap-4">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#623f99]" />
                        <span className="w-3 h-3 rounded-full bg-[#e51ede]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#9a3f91]" />
                      </div>
                    </div>
                  </div>

                  <div className="sm:col-span-7 rounded-xl bg-white border border-slate-200/80 p-4">
                    <div className="flex items-center justify-between text-xs font-bold text-[#0a1f44] mb-3">
                      <span>Approval queue</span>
                      <span className="text-[10px] text-[#623f99] font-semibold">View all</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      {[
                        { stage: "Regional verification", badge: "14 pending", cls: "bg-amber-50 text-amber-700" },
                        { stage: "Credit due diligence", badge: "9 in review", cls: "bg-purple-50 text-[#623f99]" },
                        { stage: "Final approval", badge: "15 ready", cls: "bg-emerald-50 text-emerald-700" },
                      ].map((q, qIdx) => (
                        <div key={qIdx} className="flex items-center justify-between py-1.5 border-b last:border-b-0 border-slate-100">
                          <span className="font-medium text-slate-700">{q.stage}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${q.cls}`}>{q.badge}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 5 (NEW — IMAGES 1 & 4): 01 · DIGITAL DSA ONBOARDING
          "Digitise the Entire DSA Onboarding Journey."
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="dsa-digital-onboarding" className={SOLUTION_THEME.layout.sectionDark}>
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={SOLUTION_THEME.typography.eyebrowDark}>
              <ClipboardCheck className="w-3.5 h-3.5 text-purple-300" />
              01 · DIGITAL DSA ONBOARDING
            </span>
            <h2 className={SOLUTION_THEME.typography.h2Dark}>
              Digitise the Entire DSA Onboarding Journey.
            </h2>
            <p className={`${SOLUTION_THEME.typography.subtitleDark} max-w-2xl mx-auto`}>
              A structured, traceable workflow for individuals and firms—with every detail,
              document, query and decision in one place.
            </p>
          </div>

          <div className="max-w-5xl mx-auto rounded-3xl border border-white/15 bg-white text-slate-900 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
            {/* Dark Step Sidebar */}
            <div className="md:col-span-4 bg-[#1c0f33] text-white p-6 space-y-5 border-b md:border-b-0 md:border-r border-white/10">
              <div className="text-sm font-bold text-white">New DSA registration</div>
              <div className="space-y-2">
                {ONBOARDING_WIZARD_STEPS.map((st) => {
                  const isDone = st.id < onboardingStep;
                  const isActive = st.id === onboardingStep;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setOnboardingStep(st.id)}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                        isActive
                          ? "bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white font-semibold shadow-sm"
                          : "text-purple-200/80 hover:bg-white/5"
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${
                          isDone
                            ? "bg-emerald-500 text-white"
                            : isActive
                            ? "bg-white text-[#623f99]"
                            : "border border-white/25 text-purple-200"
                        }`}
                      >
                        {isDone ? <Check className="w-3 h-3 stroke-[3]" /> : st.id}
                      </span>
                      <span className="truncate">{st.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* White Step Detail Form */}
            <div className="md:col-span-8 p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#623f99] block mb-1">
                    STEP {activeStepObj.id} OF {ONBOARDING_WIZARD_STEPS.length}
                  </span>
                  <h3 className="text-xl font-bold text-[#0a1f44]">{activeStepObj.title}</h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-purple-50 text-[#623f99] text-[11px] font-semibold border border-purple-100">
                  ● Auto-saved
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50">
                  <span className="text-[10px] text-slate-400 uppercase block mb-1">PAN number</span>
                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[#0a1f44]">
                    <span>{activeStepObj.pan}</span>
                    <Check className="w-4 h-4 text-emerald-600" />
                  </div>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50">
                  <span className="text-[10px] text-slate-400 uppercase block mb-1">Constitution / Scope</span>
                  <div className="text-xs sm:text-sm font-semibold text-[#0a1f44]">{activeStepObj.constitution}</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50">
                <span className="text-[10px] text-slate-400 uppercase block mb-1">Registered details</span>
                <div className="text-xs sm:text-sm font-medium text-slate-800">{activeStepObj.address}</div>
              </div>

              <div className="rounded-xl border border-dashed border-purple-200 bg-purple-50/40 p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-purple-100 text-[#623f99] flex items-center justify-center">
                    <Upload className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-[#0a1f44]">Upload supporting documents</div>
                    <div className="text-[11px] text-slate-500">PAN, KYC, registration proof · PDF or image</div>
                  </div>
                </div>
                <span className="px-3.5 py-1.5 rounded-lg border border-purple-200 bg-white text-xs font-semibold text-[#623f99]">
                  Choose files
                </span>
              </div>

              <div className="rounded-xl border border-slate-200/80 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
                  <FileText className="w-4 h-4 text-[#623f99]" />
                  <span>firm_pan_card.pdf</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                  ● Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 6 (NEW — IMAGE 5): 02 · MULTI-LEVEL GOVERNANCE
          "A Structured Approval Framework Across Every Level."
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="dsa-multi-level-governance" className={SOLUTION_THEME.layout.sectionDark}>
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={SOLUTION_THEME.typography.eyebrowDark}>
              <ShieldCheck className="w-3.5 h-3.5 text-purple-300" />
              02 · MULTI-LEVEL GOVERNANCE
            </span>
            <h2 className={SOLUTION_THEME.typography.h2Dark}>
              A Structured Approval Framework Across Every Level.
            </h2>
            <p className={`${SOLUTION_THEME.typography.subtitleDark} max-w-2xl mx-auto`}>
              Model your institution&apos;s hierarchy—not someone else&apos;s—with role-based
              queues, SLAs, escalations and a complete decision trail.
            </p>
          </div>

          {/* Approval Console Card */}
          <div className="max-w-5xl mx-auto rounded-3xl border border-white/15 bg-white text-slate-900 shadow-2xl overflow-hidden p-6 sm:p-8 mb-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-slate-100 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Application Reference</span>
                <span className="font-bold text-[#0a1f44]">DSA-AP-10482</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Applicant</span>
                <span className="font-bold text-[#0a1f44]">Nova Finance Associates</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Region / Branch</span>
                <span className="font-bold text-[#0a1f44]">West · Pune Central</span>
              </div>
              <div className="sm:text-right">
                <span className="text-[10px] text-slate-400 uppercase block">In Queue</span>
                <span className="font-bold text-amber-600">1d 14h</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-start">
              {/* Approval Timeline */}
              <div className="lg:col-span-5 space-y-4">
                <h3 className="text-sm font-bold text-[#0a1f44]">Approval timeline</h3>
                <div className="space-y-3.5">
                  {APPROVAL_TIMELINE.map((t) => (
                    <div key={t.step} className="flex items-start gap-3">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0 ${
                          t.status === "done"
                            ? "bg-emerald-500 text-white"
                            : t.status === "active"
                            ? "bg-[#623f99] text-white"
                            : "border border-slate-300 text-slate-400"
                        }`}
                      >
                        {t.status === "done" ? <Check className="w-3.5 h-3.5" /> : t.step}
                      </span>
                      <div>
                        <div className="text-xs sm:text-sm font-semibold text-[#0a1f44]">{t.label}</div>
                        <div className="text-[11px] text-slate-400">{t.meta}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Review Panel */}
              <div className="lg:col-span-7 rounded-2xl border border-purple-100 bg-[#faf8fd] p-5 space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#623f99] block">
                    CURRENT REVIEW
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-[#0a1f44]">Credit due diligence</h4>
                </div>

                <div className="divide-y divide-purple-100/80 bg-white rounded-xl border border-purple-100/80 px-4">
                  <div className="py-3 flex items-center justify-between text-xs">
                    <span className="text-slate-600">Document verification</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                      ● 6 of 6 verified
                    </span>
                  </div>
                  <div className="py-3 flex items-center justify-between text-xs">
                    <span className="text-slate-600">Risk observations</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 font-semibold">
                      ● 1 open query
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-slate-200/80 p-3 text-xs text-slate-400">
                  Add an observation or raise a clarification...
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2.5">
                  <Link
                    href="/book-a-demo"
                    className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Return / Query
                  </Link>
                  <Link
                    href="/book-a-demo"
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white text-xs font-semibold shadow-sm"
                  >
                    ✓ Recommend approval
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Bottom Governance Cards */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="rounded-2xl bg-white/5 border border-white/15 backdrop-blur-md p-6 space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300 block">
                DSA MASTER
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white">One Centralised DSA Registry</h3>
              <p className="text-xs text-purple-200/80 leading-relaxed">
                Unique DSA codes, 360° profiles, region and branch mapping, products, documents and
                lifecycle history.
              </p>
              <div className="space-y-2 pt-2 text-xs">
                {[
                  { code: "DSA-W-1042", badge: "Active", cls: "bg-emerald-500/20 text-emerald-300" },
                  { code: "DSA-S-0817", badge: "Renewal due", cls: "bg-amber-500/20 text-amber-300" },
                  { code: "DSA-N-0441", badge: "Disabled", cls: "bg-white/10 text-purple-200" },
                ].map((r) => (
                  <div key={r.code} className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/5">
                    <span className="font-mono font-semibold text-white">{r.code}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${r.cls}`}>{r.badge}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl bg-white/5 border border-white/15 backdrop-blur-md p-6 space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300 block">
                PRODUCT CONTROL
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white">Bank-Controlled Product Mapping</h3>
              <p className="text-xs text-purple-200/80 leading-relaxed">
                Configure product eligibility, DSA assignment, effective dates and commission structures.
              </p>
              <div className="space-y-2 pt-2 text-xs">
                {Object.entries(productToggles).map(([prod, isOn]) => (
                  <button
                    key={prod}
                    type="button"
                    onClick={() => setProductToggles((prev) => ({ ...prev, [prod]: !prev[prod] }))}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <span className="font-medium text-white">{prod}</span>
                    <span className={`font-mono text-[10px] font-bold ${isOn ? "text-emerald-400" : "text-purple-300/60"}`}>
                      {isOn ? "ON" : "OFF"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl bg-white/5 border border-white/15 backdrop-blur-md p-6 space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300 block">
                LIFECYCLE CONTROL
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white">Disable Is Not Blacklist</h3>
              <p className="text-xs text-purple-200/80 leading-relaxed">
                Separate temporary access controls from formal blacklist actions, with distinct
                authority and consequences.
              </p>
              <div className="space-y-2 pt-2 text-xs">
                <div className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-white/5 border border-white/10">
                  <span className="font-semibold text-white">Disable access</span>
                  <span className="text-[10px] text-purple-200/75">Reversible · Operations</span>
                </div>
                <div className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-rose-500/15 border border-rose-400/25">
                  <span className="font-semibold text-rose-200">Blacklist DSA</span>
                  <span className="text-[10px] text-rose-200/80">Restricted · Compliance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 7 (NEW — IMAGE 6): 03 · LEAD & LOAN MONITORING
          "Track Every Customer Lead From Submission to Disbursement."
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="dsa-lead-monitoring" className={SOLUTION_THEME.layout.sectionDark}>
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={SOLUTION_THEME.typography.eyebrowDark}>
              <Layers className="w-3.5 h-3.5 text-purple-300" />
              03 · LEAD &amp; LOAN MONITORING
            </span>
            <h2 className={SOLUTION_THEME.typography.h2Dark}>
              Track Every Customer Lead From Submission to Disbursement.
            </h2>
            <p className={`${SOLUTION_THEME.typography.subtitleDark} max-w-2xl mx-auto`}>
              Preserve DSA attribution while giving authorised bank teams a consolidated view across
              BRE, LOS and disbursement stages.
            </p>
          </div>

          {/* Searchable Leads Table */}
          <div className="max-w-5xl mx-auto rounded-3xl bg-white text-slate-900 p-5 sm:p-6 shadow-2xl mb-6 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="relative flex-1 min-w-[200px] max-w-xs">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={leadQuery}
                  onChange={(e) => setLeadQuery(e.target.value)}
                  placeholder="Search leads..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#623f99]"
                />
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                <span className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50">All statuses</span>
                <span className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50">7 stages</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[640px]">
                <thead>
                  <tr className="text-[10px] uppercase tracking-wider text-slate-400 border-b border-slate-100">
                    <th className="py-3 pr-3">Lead ID</th>
                    <th className="py-3 pr-3">Customer</th>
                    <th className="py-3 pr-3">DSA Code</th>
                    <th className="py-3 pr-3">Region</th>
                    <th className="py-3 pr-3">Product</th>
                    <th className="py-3 pr-3">BRE Status</th>
                    <th className="py-3 text-right">LOS Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredLeads.map((l) => (
                    <tr key={l.id}>
                      <td className="py-3 pr-3 font-mono font-semibold text-[#0a1f44]">{l.id}</td>
                      <td className="py-3 pr-3 font-medium text-slate-800">{l.customer}</td>
                      <td className="py-3 pr-3 font-mono text-slate-500">{l.dsa}</td>
                      <td className="py-3 pr-3 text-slate-600">{l.region}</td>
                      <td className="py-3 pr-3 text-slate-600">{l.product}</td>
                      <td className="py-3 pr-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${l.breColor}`}>● {l.bre}</span>
                      </td>
                      <td className="py-3 text-right">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${l.losColor}`}>● {l.los}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 7-Stage Pipeline Pills */}
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {LEAD_PIPELINE_STAGES.map((st, idx) => (
              <div key={st} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-purple-100">
                <span className="w-4 h-4 rounded-full bg-[#623f99] text-white text-[9px] font-bold flex items-center justify-center">
                  {idx + 1}
                </span>
                <span>{st}</span>
              </div>
            ))}
          </div>

          {/* 2 Bottom Cards: BRE + CBS/LOS */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white/5 border border-white/15 backdrop-blur-md p-7 space-y-5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300 block">
                BUSINESS RULE ENGINE
              </span>
              <h3 className="text-xl font-bold text-white">Initial Eligibility Before LOS Processing.</h3>
              <p className="text-xs sm:text-sm text-purple-200/80">
                Apply configured rules as an initial qualification layer—not the bank&apos;s final
                credit decision.
              </p>

              <div className="rounded-xl bg-white/5 border border-white/10 p-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-purple-300/70 uppercase block">BRE RESULT</span>
                  <span className="text-base font-bold text-emerald-400">✓ Qualified</span>
                </div>
                <span className="text-[10px] font-mono text-purple-200/70">Evaluation ID: BRE-202606-0842</span>
              </div>

              <div className="space-y-2 text-xs">
                {[
                  { k: "Age", v: "34 years" },
                  { k: "Monthly income", v: "₹1,24,000" },
                  { k: "Credit score", v: "762" },
                  { k: "FOIR", v: "41.2%" },
                  { k: "CIBIL negative list", v: "No match" },
                ].map((r) => (
                  <div key={r.k} className="flex items-center justify-between py-1.5 border-b border-white/10">
                    <span className="text-purple-200/80">{r.k}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-white">{r.v}</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                        ● Pass
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white/5 border border-white/15 backdrop-blur-md p-7 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300 block mb-2">
                  CONFIGURABLE INTEGRATIONS
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  Connect Sourcing With Core Banking and Loan Processing.
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-3 items-center text-center">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-sm font-bold text-white block">CBS</span>
                  <span className="text-[10px] text-purple-200/70 mt-1 block">Core Banking Sync</span>
                </div>
                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#623f99] to-[#e51ede] border border-white/25 shadow-lg">
                  <span className="text-xs font-extrabold text-white block">iFLOW</span>
                  <span className="text-[11px] font-semibold text-purple-100 block mt-0.5">DSA Management</span>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-sm font-bold text-white block">LOS</span>
                  <span className="text-[10px] text-purple-200/70 mt-1 block">Loan Origination</span>
                </div>
              </div>

              <p className="text-[11px] text-purple-200/70 leading-relaxed border border-white/10 rounded-xl p-3.5 bg-white/5">
                Integration availability depends on provider APIs, technical readiness, security review
                and agreed implementation scope. No universal pre-built connectivity is implied.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 9 (UNIFIED — IMAGE 7 + STRAPI ID 305): 04 · COMMISSION, INVOICE & PAYOUT
          "Financial Control From Calculation to Settlement."
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="financial-control" className={SOLUTION_THEME.layout.sectionDark}>
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={SOLUTION_THEME.typography.eyebrowDark}>
              <Coins className="w-3.5 h-3.5 text-purple-300" />
              04 · {sanitize(secCollectionCards?.badge) || "COMMISSION, INVOICE & PAYOUT"}
            </span>
            <h2 className={SOLUTION_THEME.typography.h2Dark}>
              {sanitize(secCollectionCards?.title) || "Financial Control From Calculation to Settlement."}
            </h2>
            <p className={`${SOLUTION_THEME.typography.subtitleDark} max-w-2xl mx-auto`}>
              {sanitize(secCollectionCards?.description) ||
                "Turn disbursement events into configurable commission records, controlled invoice reviews and traceable payouts."}
            </p>
          </div>

          {/* Interactive Commission / Invoice / Payout Console (Image 7) */}
          <div className="max-w-5xl mx-auto rounded-3xl bg-white text-slate-900 shadow-2xl overflow-hidden mb-10">
            <div className="px-6 pt-4 border-b border-slate-100 flex items-center gap-6 text-xs font-semibold">
              {[
                { id: "ledger", label: "Commission ledger" },
                { id: "invoice", label: "Invoice review (12)" },
                { id: "payouts", label: "Payouts" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSettlementTab(t.id as "ledger" | "invoice" | "payouts")}
                  className={`pb-3.5 border-b-2 transition-colors cursor-pointer ${
                    settlementTab === t.id
                      ? "border-[#623f99] text-[#623f99]"
                      : "border-transparent text-slate-400 hover:text-slate-700"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {[
                  { label: "Gross commission", value: "₹42,86,240" },
                  { label: "TDS & deductions", value: "₹4,28,624" },
                  { label: "Net payable", value: "₹38,57,616" },
                  { label: "Pending approval", value: "₹8,42,180" },
                ].map((k, idx) => (
                  <div key={idx} className="p-4 rounded-2xl border border-slate-200/80 bg-[#faf8fd]/50">
                    <span className="text-[11px] text-slate-500 block">{k.label}</span>
                    <span className="text-lg sm:text-xl font-extrabold text-[#0a1f44] mt-1 block">{k.value}</span>
                  </div>
                ))}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[640px]">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-wider text-slate-400 border-b border-slate-100">
                      <th className="py-2.5 pr-3">DSA / Code</th>
                      <th className="py-2.5 pr-3">Invoice</th>
                      <th className="py-2.5 pr-3">Disbursement</th>
                      <th className="py-2.5 pr-3">Gross</th>
                      <th className="py-2.5 pr-3">TDS</th>
                      <th className="py-2.5 pr-3">Net Payable</th>
                      <th className="py-2.5 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {SETTLEMENT_CONSOLE_ROWS.map((r) => (
                      <tr key={r.invoice}>
                        <td className="py-3 pr-3">
                          <div className="font-bold text-[#0a1f44]">{r.dsa}</div>
                          <div className="text-[10px] font-mono text-slate-400">{r.code}</div>
                        </td>
                        <td className="py-3 pr-3 font-mono text-slate-600">{r.invoice}</td>
                        <td className="py-3 pr-3 font-medium text-slate-700">{r.disb}</td>
                        <td className="py-3 pr-3 font-semibold text-slate-800">{r.gross}</td>
                        <td className="py-3 pr-3 text-slate-500">{r.tds}</td>
                        <td className="py-3 pr-3 font-bold text-[#0a1f44]">{r.net}</td>
                        <td className="py-3 text-right">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${r.statusClass}`}>
                            ● {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 6 Strapi Cards (ID 305) */}
          {Array.isArray(secCollectionCards?.cards) && secCollectionCards.cards.length > 0 && (
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {secCollectionCards.cards.map((card: any, cIdx: number) => {
                const IconComponent = getCardIcon(card.title || "");
                return (
                  <div
                    key={card.id || cIdx}
                    className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md p-6 hover:bg-white/10 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 text-purple-200 flex items-center justify-center mb-4">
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
                        <IconComponent className="w-5 h-5" />
                      )}
                    </div>
                    <h3 className="text-base font-bold text-white mb-1.5">{sanitize(card.title)}</h3>
                    <p className="text-xs text-purple-200/80 leading-relaxed">{sanitize(card.description)}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 10 (EXISTING STRAPI): GOVERNANCE & COMPLIANCE (feature_cards)
          ════════════════════════════════════════════════════════════════════════ */}
      {featureCards.length > 0 && (
        <section id="workflow-control" className={SOLUTION_THEME.layout.sectionLight}>
          <div className={SOLUTION_THEME.layout.container}>
            <div className={SOLUTION_THEME.layout.headerWrapper}>
              <span className={SOLUTION_THEME.typography.eyebrowLight}>
                <ShieldCheck className="w-3.5 h-3.5 text-[#9a3f91]" />
                GOVERNANCE &amp; COMPLIANCE
              </span>
              <h2 className={SOLUTION_THEME.typography.h2Light}>{featureCardsHeading}</h2>
              {featureCardsDescription && (
                <p className={`${SOLUTION_THEME.typography.subtitleLight} max-w-2xl mx-auto`}>
                  {featureCardsDescription}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featureCards.map((card: any, idx: number) => (
                <div
                  key={card.id || idx}
                  className="rounded-2xl border border-purple-100/90 bg-[#faf8fd]/50 hover:bg-white p-6 shadow-xs hover:shadow-md hover:border-purple-200 transition-all duration-300 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#623f99] flex items-center justify-center flex-shrink-0 mt-0.5">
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
                      <CheckCircle2 className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#0a1f44] tracking-tight">
                      {sanitize(card.title)}
                    </h4>
                    {card.description && (
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                        {sanitize(card.description)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 11 (EXISTING): ADDITIONAL DYNAMIC STRAPI SECTIONS
          ════════════════════════════════════════════════════════════════════════ */}
      {additionalSections.length > 0 && (
        <section id="additional-sections" className="space-y-0">
          {additionalSections.map((sec, idx) => (
            <SectionRenderer key={sec.id || idx} section={sec} solution={solution} solutionSlug="dsa" index={idx} />
          ))}
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 12 (EXISTING STRAPI): FAQ ACCORDION
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="faq" aria-labelledby="faq-heading" className={SOLUTION_THEME.layout.sectionTint}>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={SOLUTION_THEME.typography.eyebrowLight}>
              <FileCheck className="w-3.5 h-3.5 text-[#9a3f91]" />
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 id="faq-heading" className={SOLUTION_THEME.typography.h2Light}>
              {faqTitle}
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq: any, fIdx: number) => {
              const isOpen = openFaqIndex === fIdx;
              return (
                <div
                  key={faq.id || fIdx}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "border-purple-300 bg-white shadow-md shadow-purple-950/5"
                      : "border-slate-200/80 bg-white hover:border-purple-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : fIdx)}
                    className="w-full py-5 px-6 sm:px-7 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <span className="font-semibold text-sm sm:text-base text-[#0a1f44]">
                      {sanitize(faq.question)}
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

      {/* ════════════════════════════════════════════════════════════════════════
          SECTION 13 (EXISTING): ENTERPRISE DEPLOYMENT CTA
          ════════════════════════════════════════════════════════════════════════ */}
      <section id="contact" aria-labelledby="cta-heading" className={SOLUTION_THEME.layout.sectionDark}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#7c3aed]/20 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-10 w-96 h-96 rounded-full bg-[#e51ede]/15 blur-[140px]"
        />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <span className={SOLUTION_THEME.typography.eyebrowDark}>
            <Sparkles className="w-3.5 h-3.5 text-purple-200" />
            ENTERPRISE DEPLOYMENT
          </span>

          <h2 id="cta-heading" className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.2] max-w-2xl mx-auto">
            Ready to Supercharge Your{" "}
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-transparent">
              DSA Business?
            </span>
          </h2>

          <p className={`${SOLUTION_THEME.typography.subtitleDark} max-w-2xl mx-auto`}>
            Connect your branch network, loan agents, and lender partners to iFLOW&apos;s intelligent
            DSA platform. Deploy in weeks with ready-to-use lender integrations and transparent
            commission tracking.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link href="/book-a-demo" className={SOLUTION_THEME.buttons.primary}>
              <span>Schedule a Platform Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#dsa-overview" className={SOLUTION_THEME.buttons.darkGhost}>
              <span>Explore Platform Features</span>
            </a>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-purple-200/80 font-mono">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Multi-Lender API Push</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Zero Lead Leakage</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Instant Payout Settlement</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
