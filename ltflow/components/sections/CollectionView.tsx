"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionRenderer from "@/components/SectionRenderer";
import { SOLUTION_THEME } from "@/utils/solutionTheme";
import {
  MapPin,
  Check,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Search,
  ShieldCheck,
  FileCheck,
  Clock,
  Scale,
  Smartphone,
  Sparkles,
  WifiOff,
  Wallet,
  Users,
  Navigation,
  MessageSquare,
  PhoneCall,
  Landmark,
  BarChart3,
} from "lucide-react";

interface CollectionViewProps {
  solution: any;
}

type LegalTabKey = "register" | "notices" | "proceedings";
type ChannelTabKey = "digital" | "calling" | "field" | "legal";

const BASE_IMG_URL = process.env.NEXT_PUBLIC_STRAPI_IMG_URL || "https://cms.ltflow.com";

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

const LEGAL_TABS: Record<
  LegalTabKey,
  {
    label: string;
    rows: {
      id: string;
      party: string;
      stage: string;
      status: string;
      statusTone: string;
      action: string;
    }[];
  }
> = {
  register: {
    label: "Case register",
    rows: [
      {
        id: "LC-1001",
        party: "Borrower A",
        stage: "Pre-litigation",
        status: "Dispatched",
        statusTone: "bg-emerald-50 text-emerald-700 border-emerald-200",
        action: "Follow-up →",
      },
      {
        id: "LC-1002",
        party: "Borrower B",
        stage: "Litigation",
        status: "In progress",
        statusTone: "bg-purple-50 text-[#623f99] border-purple-200",
        action: "Case update →",
      },
      {
        id: "LC-1003",
        party: "Borrower C",
        stage: "Notice review",
        status: "Pending",
        statusTone: "bg-amber-50 text-amber-700 border-amber-200",
        action: "Approval →",
      },
    ],
  },
  notices: {
    label: "Notice management",
    rows: [
      {
        id: "NTC-412",
        party: "Sec. 138 Demand Notice",
        stage: "Registered Post & WhatsApp",
        status: "Delivered",
        statusTone: "bg-emerald-50 text-emerald-700 border-emerald-200",
        action: "Download POD →",
      },
      {
        id: "NTC-413",
        party: "Loan Recall Notice",
        stage: "Awaiting Sign-off",
        status: "Pending review",
        statusTone: "bg-amber-50 text-amber-700 border-amber-200",
        action: "Approve dispatch →",
      },
      {
        id: "NTC-414",
        party: "Arbitration Intimation",
        stage: "Email & Speed Post",
        status: "Scheduled",
        statusTone: "bg-purple-50 text-[#623f99] border-purple-200",
        action: "Preview draft →",
      },
    ],
  },
  proceedings: {
    label: "Proceedings",
    rows: [
      {
        id: "ARB-209",
        party: "JCAM Online Arbitration",
        stage: "Hearing Scheduled · 18 Jun",
        status: "Active",
        statusTone: "bg-purple-50 text-[#623f99] border-purple-200",
        action: "View dossier →",
      },
      {
        id: "SAR-104",
        party: "SARFAESI Sec. 13(2)",
        stage: "60-Day Statutory Window",
        status: "Tracking",
        statusTone: "bg-amber-50 text-amber-700 border-amber-200",
        action: "Log response →",
      },
      {
        id: "ODR-318",
        party: "Conciliation Settlement",
        stage: "Revised Schedule Agreed",
        status: "Settled",
        statusTone: "bg-emerald-50 text-emerald-700 border-emerald-200",
        action: "Receipt linked →",
      },
    ],
  },
};

const CHANNEL_TABS: {
  key: ChannelTabKey;
  label: string;
  index: string;
  title: string;
  desc: string;
  bullets: string[];
  metricValue: string;
  metricLabel: string;
  icon: typeof MapPin;
}[] = [
  {
    key: "digital",
    label: "Digital",
    index: "01 / 04",
    title: "Engage borrowers across automated digital touchpoints",
    desc: "Trigger policy-driven WhatsApp, SMS, email and self-serve repayment links matched to DPD bucket and language preference.",
    bullets: [
      "Connected account context",
      "Real-time operational monitoring",
      "Configurable team workflows",
    ],
    metricValue: "4+",
    metricLabel: "integrated digital channels",
    icon: MessageSquare,
  },
  {
    key: "calling",
    label: "Calling",
    index: "02 / 04",
    title: "Improve calling productivity with connected workflows",
    desc: "Give agents borrower context, calling history, follow-ups, PTP actions and configured dialler tools.",
    bullets: [
      "Connected account context",
      "Real-time operational monitoring",
      "Configurable team workflows",
    ],
    metricValue: "Live",
    metricLabel: "performance visibility",
    icon: PhoneCall,
  },
  {
    key: "field",
    label: "Field",
    index: "03 / 04",
    title: "Run field operations with real-time visibility",
    desc: "Allocate location-aware visits and monitor agent location, activity, outcomes and pending amounts.",
    bullets: [
      "Connected account context",
      "Real-time operational monitoring",
      "Configurable team workflows",
    ],
    metricValue: "22+",
    metricLabel: "supported languages",
    icon: MapPin,
  },
  {
    key: "legal",
    label: "Legal",
    index: "04 / 04",
    title: "Manage legal recovery from one workspace",
    desc: "Coordinate notices, approvals, Proof of Dispatch, documents and case progression centrally.",
    bullets: [
      "Connected account context",
      "Real-time operational monitoring",
      "Configurable team workflows",
    ],
    metricValue: "360°",
    metricLabel: "case visibility",
    icon: Landmark,
  },
];

const BORROWER_INTERACTION_TIMELINE = [
  {
    title: "SMS reminder delivered",
    sub: "Borrower interaction recorded",
    time: "09:30",
    type: "message" as const,
  },
  {
    title: "WhatsApp payment link opened",
    sub: "Borrower interaction recorded",
    time: "10:12",
    type: "message" as const,
  },
  {
    title: "Email notification delivered",
    sub: "Borrower interaction recorded",
    time: "11:05",
    type: "message" as const,
  },
  {
    title: "IVR call completed · 1m 24s",
    sub: "Borrower interaction recorded",
    time: "12:40",
    type: "call" as const,
  },
];

const ACTIVE_FIELD_TEAM = [
  { initials: "AK", name: "Arjun K.", amount: "₹1.84L" },
  { initials: "NS", name: "Neha S.", amount: "₹1.28L" },
  { initials: "RP", name: "Ravi P.", amount: "₹96K" },
];

const REPORTING_MIS_CARDS = [
  {
    label: "DAILY COLLECTION",
    value: "₹1.84 Cr",
    sub: "Today",
    icon: BarChart3,
  },
  {
    label: "MONTHLY COLLECTION",
    value: "₹32.8 Cr",
    sub: "Jun 2025",
    icon: BarChart3,
  },
  {
    label: "PENDING COLLECTION",
    value: "₹15.4 Cr",
    sub: "8,344 accounts",
    icon: Clock,
  },
  {
    label: "COLLECTION EFFICIENCY",
    value: "82.4%",
    sub: "+4.2% MoM",
    icon: Clock,
  },
  {
    label: "FORECLOSURE",
    value: "₹2.18 Cr",
    sub: "124 accounts",
    icon: Wallet,
  },
  {
    label: "PENALTY COLLECTION",
    value: "₹48.2 L",
    sub: "782 records",
    icon: Wallet,
  },
];

export default function CollectionView({ solution }: CollectionViewProps) {
  const [activeLegalTab, setActiveLegalTab] = useState<LegalTabKey>("register");
  const [activeChannelTab, setActiveChannelTab] = useState<ChannelTabKey>("field");
  const [channelLegalTab, setChannelLegalTab] = useState<LegalTabKey>("register");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState<string>("");

  const sections: any[] = (solution?.sections || []).filter(
    (s: any) => s?.display_location !== "only_main"
  );

  // Field Command Centre Metrics & Live Activity (previously standalone FieldCommandCentreSection)
  const fieldStats = [
    { value: "58", label: "Active agents" },
    { value: "184", label: "Visits complete" },
    { value: "88", label: "Visits pending" },
    { value: "₹12.8L", label: "Collected" },
  ];

  const liveActivities = [
    { text: "Arjun started visit · Andheri", time: "2m" },
    { text: "Neha recorded ₹28,400", time: "4m" },
    { text: "Ravi completed visit · Powai", time: "7m" },
  ];

  // Dynamic Strapi FAQs
  const faqTitle = sanitize(solution?.faq_section?.title) || "You Ask. We Answer!";
  const defaultFaqs = [
    {
      id: 1,
      question: "What is a loan collections management system?",
      answer:
        "A loan collections management system helps lenders and recovery teams track overdue accounts, automate reminders, manage agent field visits, coordinate legal workflows, and reconcile digital repayments from a unified platform.",
    },
    {
      id: 2,
      question: "How does the collections system help reduce loan defaults?",
      answer:
        "By combining early warning signals, AI recovery scoring, automated omnichannel nudges, and geo-tracked field execution, teams intervene early on high-risk buckets and prioritize high-probability recoveries.",
    },
    {
      id: 3,
      question: "Can the collections module support multiple repayment channels?",
      answer:
        "Yes. Borrowers can repay via personalized UPI links, dynamic QR codes, NEFT, or field collection workflows with instant digital receipts and LMS reconciliation.",
    },
    {
      id: 4,
      question: "Does the system provide real-time delinquency monitoring?",
      answer:
        "Yes. Supervisors monitor DPD buckets, live field visits, collection MTD targets, and strategy segment distribution in real time.",
    },
    {
      id: 5,
      question: "Can collection activities be assigned to field agents?",
      answer:
        "Yes. Cases are automatically allocated by pincode, bucket priority, and branch hierarchy directly to the dedicated mobile field app with offline outcome capture.",
    },
  ];

  const dynamicFaqs =
    solution?.faq_section?.faqs && solution.faq_section.faqs.length > 0
      ? solution.faq_section.faqs.map((f: any) => ({
          id: f.id,
          question: sanitize(f.question),
          answer: sanitize(f.answer),
        }))
      : defaultFaqs;

  const filteredFaqs = dynamicFaqs.filter((f: any) => {
    if (!faqSearch.trim()) return true;
    const query = faqSearch.toLowerCase();
    return (
      f.question.toLowerCase().includes(query) || f.answer.toLowerCase().includes(query)
    );
  });

  const activeLegalRows = LEGAL_TABS[activeLegalTab].rows;
  const activeChannel =
    CHANNEL_TABS.find((tab) => tab.key === activeChannelTab) || CHANNEL_TABS[2];
  const ActiveChannelIcon = activeChannel.icon;

  return (
    <div
      className="min-h-screen bg-white text-[#0a1f44] antialiased selection:bg-purple-100 selection:text-[#3B1259]"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: REAL-TIME FIELD COLLECTION MOBILE APP (5 Screens Showcase)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="field-collections-app"
        aria-labelledby="field-app-heading"
        className={SOLUTION_THEME.layout.sectionDark}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 w-96 h-96 rounded-full bg-[#7c3aed]/20 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-10 w-96 h-96 rounded-full bg-[#e51ede]/15 blur-[140px]"
        />

        <div className={`${SOLUTION_THEME.layout.container} relative z-10`}>
          {/* Top Split Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-8">
              <span className={`${SOLUTION_THEME.typography.eyebrowDark} mb-4`}>
                FIELD COLLECTIONS · KEY DIFFERENTIATOR
              </span>
              <h2 id="field-app-heading" className={`${SOLUTION_THEME.typography.h2Dark} mb-4`}>
                Real-time field collection management with a dedicated mobile app
              </h2>
              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-2xl">
                Empower field agents with every account, visit and payment detail they need—while
                managers gain a live operational view of locations, activity and pending collections.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-fuchsia-300 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">
                    Live location visibility
                  </span>
                  <span className="text-[11px] text-purple-200/80 block">
                    Subject to permissions &amp; configuration
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Mobile Screens Carousel / Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-start mb-14">
            {/* 01 · DASHBOARD */}
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-purple-200/80 mb-3">
                01 · DASHBOARD
              </span>
              <div className="w-full max-w-[235px] rounded-[26px] border-[5px] border-[#1f0830] bg-white text-[#0a1f44] shadow-2xl overflow-hidden p-3.5 space-y-3">
                <div className="flex items-center justify-between text-[10px]">
                  <div>
                    <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400 block">
                      iFLOW FIELD
                    </span>
                    <span className="font-bold text-[#0a1f44]">Good morning, Arjun</span>
                  </div>
                  <span className="w-6 h-6 rounded-full bg-purple-100 text-[#623f99] font-bold flex items-center justify-center text-[9px]">
                    AK
                  </span>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-[#623f99] to-[#9a3f91] text-white p-3">
                  <span className="text-[8px] uppercase tracking-wider text-purple-200 block">
                    TODAY&apos;S COLLECTION
                  </span>
                  <span className="text-base font-extrabold block mt-0.5">₹1,84,500</span>
                  <span className="text-[9px] text-purple-100 block mt-0.5">
                    68% of ₹2,70,000 target
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 text-center">
                  {[
                    { v: "18", l: "Assigned" },
                    { v: "11", l: "Complete" },
                    { v: "7", l: "Pending" },
                  ].map((k) => (
                    <div
                      key={k.l}
                      className="rounded-lg bg-[#faf8fd] border border-purple-100 py-2 px-1"
                    >
                      <span className="text-xs font-extrabold text-[#0a1f44] block">{k.v}</span>
                      <span className="text-[8px] text-slate-400 block">{k.l}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-purple-100 p-2.5 space-y-2">
                  <span className="text-[8px] uppercase text-[#9a3f91] font-bold block">
                    NEXT VISIT · 10:30 AM
                  </span>
                  <span className="text-[11px] font-bold text-[#0a1f44] block">Rohan Mehta</span>
                  <span className="text-[9px] text-slate-400 block">Andheri East • 1.8 km</span>
                  <div className="w-full py-1.5 rounded-lg bg-[#623f99] text-white text-[10px] font-semibold text-center">
                    Start visit
                  </div>
                </div>
              </div>
            </div>

            {/* 02 · ASSIGNED CASES */}
            <div className="flex flex-col items-center lg:mt-4">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-purple-200/80 mb-3">
                02 · ASSIGNED CASES
              </span>
              <div className="w-full max-w-[235px] rounded-[26px] border-[5px] border-[#1f0830] bg-white text-[#0a1f44] shadow-2xl overflow-hidden p-3.5 space-y-3 min-h-[295px]">
                <div className="flex items-center justify-between text-[10px]">
                  <div>
                    <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400 block">
                      iFLOW FIELD
                    </span>
                    <span className="font-bold text-[#0a1f44] text-xs">Assigned cases</span>
                  </div>
                  <span className="w-6 h-6 rounded-full bg-purple-100 text-[#623f99] font-bold flex items-center justify-center text-[9px]">
                    AK
                  </span>
                </div>

                <div className="space-y-2">
                  {[
                    { init: "R", name: "Rohan Mehta", sub: "LN-4821 • 42 DPD • 1.8 km", amt: "₹42,800" },
                    { init: "A", name: "Ananya Shah", sub: "LN-4890 • 19 DPD • 2.4 km", amt: "₹28,400" },
                    { init: "D", name: "Dev Patel", sub: "LN-4912 • 61 DPD • 3.9 km", amt: "₹56,900" },
                  ].map((c) => (
                    <div
                      key={c.name}
                      className="rounded-xl border border-purple-100 bg-[#fcfaff] p-2.5 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-6 h-6 rounded-full bg-purple-100 text-[#623f99] text-[9px] font-bold flex items-center justify-center shrink-0">
                          {c.init}
                        </span>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold text-[#0a1f44] block truncate">
                            {c.name}
                          </span>
                          <span className="text-[8px] text-slate-400 block truncate">{c.sub}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-[#623f99] shrink-0">
                        {c.amt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 03 · LIVE VISIT */}
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-purple-200/80 mb-3">
                03 · LIVE VISIT
              </span>
              <div className="w-full max-w-[235px] rounded-[26px] border-[5px] border-[#1f0830] bg-white text-[#0a1f44] shadow-2xl overflow-hidden p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-[10px]">
                  <div>
                    <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400 block">
                      iFLOW FIELD
                    </span>
                    <span className="font-bold text-[#0a1f44] text-xs">Live field visit</span>
                  </div>
                  <span className="w-6 h-6 rounded-full bg-purple-100 text-[#623f99] font-bold flex items-center justify-center text-[9px]">
                    AK
                  </span>
                </div>

                {/* Mini Map Box */}
                <div className="relative h-28 rounded-xl bg-[#f3eef9] border border-purple-100 overflow-hidden">
                  <svg viewBox="0 0 200 110" className="w-full h-full" aria-hidden="true">
                    <path d="M 0 30 L 200 75" stroke="#ffffff" strokeWidth="7" fill="none" />
                    <path d="M 110 0 L 70 110" stroke="#ffffff" strokeWidth="7" fill="none" />
                    <path
                      d="M 55 32 Q 95 45, 138 62"
                      stroke="#623f99"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                      fill="none"
                    />
                  </svg>
                  <div className="absolute top-6 left-11 w-6 h-6 rounded-full bg-[#623f99] text-white flex items-center justify-center shadow">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <div className="absolute bottom-6 right-10 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow">
                    <Navigation className="w-3 h-3" />
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-semibold">
                  ● GPS verified
                </span>

                <div>
                  <span className="text-xs font-bold text-[#0a1f44] block">Rohan Mehta</span>
                  <span className="text-[9px] text-slate-400 block">Marol, Andheri East</span>
                </div>

                <div className="flex justify-between text-[10px] pt-1 border-t border-slate-100">
                  <div>
                    <span className="text-[8px] text-slate-400 uppercase block">DISTANCE</span>
                    <span className="font-bold">1.8 km</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-slate-400 uppercase block">ETA</span>
                    <span className="font-bold">8 min</span>
                  </div>
                </div>

                <div className="w-full py-1.5 rounded-lg bg-[#623f99] text-white text-[10px] font-semibold text-center">
                  Navigate to borrower
                </div>
              </div>
            </div>

            {/* 04 · COLLECTION */}
            <div className="flex flex-col items-center lg:mt-4">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-purple-200/80 mb-3">
                04 · COLLECTION
              </span>
              <div className="w-full max-w-[235px] rounded-[26px] border-[5px] border-[#1f0830] bg-white text-[#0a1f44] shadow-2xl overflow-hidden p-3.5 space-y-3">
                <div className="flex items-center justify-between text-[10px]">
                  <div>
                    <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400 block">
                      iFLOW FIELD
                    </span>
                    <span className="font-bold text-[#0a1f44] text-xs">Record collection</span>
                  </div>
                  <span className="w-6 h-6 rounded-full bg-purple-100 text-[#623f99] font-bold flex items-center justify-center text-[9px]">
                    AK
                  </span>
                </div>

                <div className="rounded-xl border border-purple-100 bg-[#fcfaff] p-3 text-center">
                  <span className="text-[8px] uppercase text-slate-400 block">PAYMENT AMOUNT</span>
                  <span className="text-lg font-extrabold text-[#0a1f44] block mt-0.5">
                    ₹ 24,500
                  </span>
                  <span className="text-[8px] text-slate-400 block">Outstanding: ₹42,800</span>
                </div>

                <div>
                  <span className="text-[8px] uppercase text-slate-400 block mb-1.5">
                    PAYMENT METHOD
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 text-[9px] font-bold text-center">
                    <span className="py-1.5 rounded-lg border border-[#623f99] bg-purple-50 text-[#623f99]">
                      UPI
                    </span>
                    <span className="py-1.5 rounded-lg border border-slate-200 text-slate-500">
                      QR
                    </span>
                    <span className="py-1.5 rounded-lg border border-slate-200 text-slate-500">
                      NEFT
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <span className="text-[9px] font-bold text-emerald-800 block">
                      Payment collected
                    </span>
                    <span className="text-[8px] text-slate-500 block">
                      Digital confirmation required
                    </span>
                  </div>
                </div>

                <div className="w-full py-1.5 rounded-lg bg-[#623f99] text-white text-[10px] font-semibold text-center">
                  Confirm collection
                </div>
              </div>
            </div>

            {/* 05 · RECEIPT */}
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-purple-200/80 mb-3">
                05 · RECEIPT
              </span>
              <div className="w-full max-w-[235px] rounded-[26px] border-[5px] border-[#1f0830] bg-white text-[#0a1f44] shadow-2xl overflow-hidden p-3.5 space-y-3">
                <div className="flex items-center justify-between text-[10px]">
                  <div>
                    <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400 block">
                      iFLOW FIELD
                    </span>
                    <span className="font-bold text-[#0a1f44] text-xs">Digital receipt</span>
                  </div>
                  <span className="w-6 h-6 rounded-full bg-purple-100 text-[#623f99] font-bold flex items-center justify-center text-[9px]">
                    AK
                  </span>
                </div>

                <div className="text-center py-2">
                  <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-2">
                    <Check className="w-5 h-5 stroke-[2.6]" />
                  </div>
                  <span className="text-xs font-bold text-[#0a1f44] block">Payment recorded</span>
                  <span className="text-[9px] text-slate-400 block">
                    Receipt shared with borrower
                  </span>
                </div>

                <div className="rounded-xl border border-purple-100 bg-[#fcfaff] p-3 text-center">
                  <span className="text-[8px] uppercase text-slate-400 block">AMOUNT RECEIVED</span>
                  <span className="text-base font-extrabold text-[#0a1f44] block mt-0.5">
                    ₹24,500
                  </span>
                </div>

                <div className="space-y-1.5 text-[9px] pt-1 border-t border-slate-100">
                  {[
                    { k: "Borrower", v: "Rohan Mehta" },
                    { k: "Account", v: "LN-••••-4821" },
                    { k: "Transaction ID", v: "IFL8829182" },
                    { k: "Date & time", v: "14 Jun · 11:42" },
                  ].map((r) => (
                    <div key={r.k} className="flex justify-between">
                      <span className="text-slate-400">{r.k}</span>
                      <span className="font-semibold text-[#0a1f44]">{r.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 4 Numbered Capabilities */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-white/15">
            {[
              {
                num: "01",
                icon: Users,
                title: "Smart case allocation",
                desc: "Map agents by pincode and assign cases by location, priority and operational plan.",
              },
              {
                num: "02",
                icon: MapPin,
                title: "GPS-enabled visits",
                desc: "See agent location, assigned case status, completed visits and pending amounts.",
              },
              {
                num: "03",
                icon: WifiOff,
                title: "Offline outcome capture",
                desc: "Record visit outcomes without connectivity and sync through the configured workflow.",
              },
              {
                num: "04",
                icon: Wallet,
                title: "Payments & receipts",
                desc: "Support UPI, QR and NEFT flows and issue digital receipts for supported payments.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.num} className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-fuchsia-300">
                    <span>{item.num}</span>
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-purple-200/80 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1B: CONNECTED CAPABILITIES (Digital, Calling, Field, Legal Tabs)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="connected-capabilities"
        aria-labelledby="connected-capabilities-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-10 sm:mb-12 space-y-4">
            <span className={SOLUTION_THEME.typography.eyebrowLight}>
              CONNECTED CAPABILITIES
            </span>
            <h2 id="connected-capabilities-heading" className={SOLUTION_THEME.typography.h2Light}>
              One integrated platform across every collection channel
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleLight}>
              Move from fragmented tools to coordinated borrower engagement, field execution and
              legal workflows.
            </p>
          </div>

          <div className="rounded-3xl border border-purple-100/90 bg-white shadow-[0_18px_50px_rgba(98,63,153,0.08)] overflow-hidden">
            {/* 4-Channel Tabs Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-purple-100/90 bg-white">
              {CHANNEL_TABS.map((tab) => {
                const TabIcon = tab.icon;
                const isSelected = tab.key === activeChannelTab;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveChannelTab(tab.key)}
                    className={`cursor-pointer py-4 px-5 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold border-b-2 transition-all ${
                      isSelected
                        ? "border-[#623f99] text-[#623f99] bg-purple-50/40"
                        : "border-transparent text-slate-500 hover:text-[#0a1f44] hover:bg-slate-50/70"
                    }`}
                  >
                    <TabIcon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Channel Detail Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Copy Column */}
              <div className="lg:col-span-5 p-7 sm:p-9 lg:p-10 flex flex-col justify-between bg-white border-b lg:border-b-0 lg:border-r border-purple-100/80">
                <div className="space-y-5">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 text-[#623f99] flex items-center justify-center">
                    <ActiveChannelIcon className="w-5 h-5" />
                  </div>

                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#9a3f91] tracking-wider block mb-2">
                      {activeChannel.index}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#0a1f44] leading-[1.3] mb-3">
                      {activeChannel.title}
                    </h3>
                    <p className={SOLUTION_THEME.typography.bodySmall}>{activeChannel.desc}</p>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    {activeChannel.bullets.map((bullet) => (
                      <div key={bullet} className="flex items-center gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-purple-100 text-[#623f99] flex items-center justify-center flex-shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[2.75]" />
                        </span>
                        <span className="text-xs sm:text-[13px] text-slate-700 font-medium">
                          {bullet}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-purple-100/80 flex items-center gap-3">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#623f99] tracking-tight">
                    {activeChannel.metricValue}
                  </span>
                  <span className="text-xs text-slate-500 leading-tight max-w-[120px]">
                    {activeChannel.metricLabel}
                  </span>
                </div>
              </div>

              {/* Right Channel Visual Preview */}
              <div className="lg:col-span-7 bg-[#faf8fd] p-6 sm:p-8 lg:p-10 flex items-center justify-center">
                {activeChannelTab === "field" ? (
                  <div className="w-full max-w-2xl rounded-2xl border border-purple-100 bg-white shadow-lg shadow-purple-950/5 overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                    {/* Territory Map Grid */}
                    <div className="sm:col-span-7 relative min-h-[240px] bg-[#f4effa] overflow-hidden">
                      <svg
                        className="absolute inset-0 w-full h-full opacity-70"
                        viewBox="0 0 360 260"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <defs>
                          <pattern
                            id="col-grid-diag"
                            width="48"
                            height="48"
                            patternUnits="userSpaceOnUse"
                          >
                            <path
                              d="M 0 24 L 24 0 L 48 24 L 24 48 Z"
                              fill="none"
                              stroke="#ddd3ee"
                              strokeWidth="1"
                            />
                          </pattern>
                        </defs>
                        <rect width="360" height="260" fill="url(#col-grid-diag)" />
                      </svg>
                      <span className="absolute top-[22%] left-[22%] w-7 h-7 rounded-full bg-[#623f99] text-white flex items-center justify-center shadow-md ring-4 ring-purple-200/70">
                        <MapPin className="w-3.5 h-3.5" />
                      </span>
                      <span className="absolute top-[36%] left-[72%] w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md ring-4 ring-emerald-100">
                        <MapPin className="w-3.5 h-3.5" />
                      </span>
                      <span className="absolute top-[60%] left-[48%] w-7 h-7 rounded-full bg-[#9a3f91] text-white flex items-center justify-center shadow-md ring-4 ring-purple-200/70">
                        <MapPin className="w-3.5 h-3.5" />
                      </span>
                      <span className="absolute top-[74%] left-[18%] w-7 h-7 rounded-full bg-[#623f99] text-white flex items-center justify-center shadow-md ring-4 ring-purple-200/70">
                        <MapPin className="w-3.5 h-3.5" />
                      </span>
                      <span className="absolute top-[76%] left-[80%] w-7 h-7 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-md ring-4 ring-amber-100">
                        <MapPin className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    {/* Active Field Team Card */}
                    <div className="sm:col-span-5 p-5 bg-white flex flex-col justify-between space-y-4">
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1">
                          ACTIVE FIELD TEAM
                        </span>
                        <div className="text-2xl font-extrabold text-[#0a1f44] leading-none">
                          42 / 58
                        </div>
                        <span className="text-[11px] font-semibold text-emerald-600 block mt-1.5">
                          68% visits completed
                        </span>
                      </div>

                      <div className="divide-y divide-slate-100">
                        {ACTIVE_FIELD_TEAM.map((member) => (
                          <div
                            key={member.name}
                            className="py-2.5 flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="w-6 h-6 rounded-full bg-purple-50 text-[#623f99] font-bold text-[10px] flex items-center justify-center border border-purple-100">
                                {member.initials}
                              </span>
                              <span className="font-semibold text-[#0a1f44]">{member.name}</span>
                            </div>
                            <span className="font-bold text-[#0a1f44]">{member.amount}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : activeChannelTab === "legal" ? (
                  <div className="w-full max-w-2xl rounded-2xl border border-purple-100 bg-white shadow-lg shadow-purple-950/5 overflow-hidden">
                    <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#0a1f44]">
                        <Landmark className="w-4 h-4 text-[#623f99]" />
                        <span>Legal Operations</span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[10px] font-semibold text-amber-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        7 actions due
                      </span>
                    </div>

                    <div className="p-5 space-y-4">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                          { label: "Pre-litigation", value: "184" },
                          { label: "Notices sent", value: "96" },
                          { label: "Pending approval", value: "21" },
                          { label: "Active cases", value: "72" },
                        ].map((k) => (
                          <div
                            key={k.label}
                            className="rounded-xl border border-slate-200/80 bg-[#faf8fd]/50 p-3"
                          >
                            <span className="text-[10px] text-slate-400 block mb-1">
                              {k.label}
                            </span>
                            <span className="text-lg font-extrabold text-[#0a1f44] leading-none">
                              {k.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-5 border-b border-slate-100 text-xs font-semibold">
                        {(["register", "notices", "proceedings"] as LegalTabKey[]).map((key) => {
                          const active = channelLegalTab === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setChannelLegalTab(key)}
                              className={`cursor-pointer pb-2.5 border-b-2 transition-colors ${
                                active
                                  ? "border-[#623f99] text-[#0a1f44]"
                                  : "border-transparent text-slate-400 hover:text-[#623f99]"
                              }`}
                            >
                              {LEGAL_TABS[key].label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="divide-y divide-slate-100 text-xs">
                        <div className="grid grid-cols-12 pb-2 text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">
                          <span className="col-span-4">CASE ID / BORROWER</span>
                          <span className="col-span-3">LEGAL STAGE</span>
                          <span className="col-span-3">NOTICE</span>
                          <span className="col-span-2 text-right">NEXT ACTION</span>
                        </div>
                        {LEGAL_TABS[channelLegalTab].rows.map((row) => (
                          <div
                            key={row.id}
                            className="grid grid-cols-12 items-center py-2.5 gap-2"
                          >
                            <div className="col-span-4">
                              <span className="font-bold text-[#0a1f44] block">{row.id}</span>
                              <span className="text-[10px] text-slate-400 block">{row.party}</span>
                            </div>
                            <span className="col-span-3 text-[11px] text-slate-600">
                              {row.stage}
                            </span>
                            <div className="col-span-3">
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${row.statusTone}`}
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                {row.status}
                              </span>
                            </div>
                            <span className="col-span-2 text-right text-[11px] font-semibold text-[#623f99]">
                              {row.action}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full max-w-xl rounded-2xl border border-purple-100 bg-white p-6 shadow-lg shadow-purple-950/5">
                    <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-full bg-purple-50 text-[#623f99] font-bold text-xs flex items-center justify-center border border-purple-100">
                          RM
                        </span>
                        <div>
                          <span className="text-sm font-bold text-[#0a1f44] block leading-tight">
                            Rohan Mehta
                          </span>
                          <span className="text-[11px] text-slate-400 block">
                            LN •••• 4821 · 62 DPD
                          </span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-[10px] font-semibold text-rose-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                        High priority
                      </span>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {BORROWER_INTERACTION_TIMELINE.map((item) => (
                        <div
                          key={item.title}
                          className="py-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                              {item.type === "call" ? (
                                <PhoneCall className="w-3.5 h-3.5" />
                              ) : (
                                <MessageSquare className="w-3.5 h-3.5" />
                              )}
                            </span>
                            <div>
                              <span className="text-xs sm:text-[13px] font-bold text-[#0a1f44] block leading-snug">
                                {item.title}
                              </span>
                              <span className="text-[11px] text-slate-400 block">{item.sub}</span>
                            </div>
                          </div>
                          <span className="text-[11px] font-mono text-slate-400 flex-shrink-0">
                            {item.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 2: COLLECTION INTELLIGENCE (AI Recovery Insights Dashboard)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="collection-intelligence"
        aria-labelledby="collection-intelligence-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              COLLECTION INTELLIGENCE
            </span>
            <h2
              id="collection-intelligence-heading"
              className={SOLUTION_THEME.typography.h2Light}
            >
              AI-powered insights for better recovery decisions
            </h2>
            <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
              Turn borrower and portfolio signals into illustrative strategy segments that help teams
              decide the next best action.
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-950/10 overflow-hidden">
            {/* Top 4 KPI Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-purple-100 border-b border-purple-100">
              {[
                { label: "TOTAL OUTSTANDING", val: "₹184.6 Cr", sub: "↑ 8.4% vs last month" },
                { label: "OVERDUE AMOUNT", val: "₹48.2 Cr", sub: "↑ 8.4% vs last month" },
                { label: "COLLECTED MTD", val: "₹32.8 Cr", sub: "↑ 8.4% vs last month" },
                { label: "EFFICIENCY", val: "82.4%", sub: "↑ 8.4% vs last month" },
              ].map((kpi) => (
                <div key={kpi.label} className="p-5 sm:p-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1.5">
                    {kpi.label}
                  </span>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0a1f44]">
                    {kpi.val}
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-600 mt-1 block">
                    {kpi.sub}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom 3 Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-purple-100">
              {/* Predictive Signals */}
              <div className="lg:col-span-4 p-6 sm:p-7 space-y-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0a1f44]">
                  Predictive collection insights
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "Intent to pay", score: 78 },
                    { label: "Recoverability", score: 64 },
                    { label: "Reachability", score: 86 },
                    { label: "Bounce risk", score: 38 },
                    { label: "Recovery score", score: 72 },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 text-xs">
                      <span className="w-28 text-slate-600 shrink-0">{item.label}</span>
                      <div className="flex-1 h-2 rounded-full bg-purple-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#623f99] to-[#9a3f91]"
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                      <span className="w-6 text-right font-bold text-[#0a1f44]">
                        {item.score}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Daily Collection Trend */}
              <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0a1f44] mb-4">
                  Daily collection trend
                </h3>
                <div className="w-full py-2">
                  <svg viewBox="0 0 320 140" className="w-full h-36" aria-hidden="true">
                    <g stroke="#f3eef9" strokeWidth="1">
                      <line x1="0" y1="25" x2="320" y2="25" />
                      <line x1="0" y1="65" x2="320" y2="65" />
                      <line x1="0" y1="105" x2="320" y2="105" />
                    </g>
                    <path
                      d="M 10 120 Q 45 70, 75 90 T 145 55 T 215 80 T 275 45 T 310 20"
                      fill="none"
                      stroke="#623f99"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Strategy Segments */}
              <div className="lg:col-span-4 p-6 sm:p-7 space-y-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0a1f44]">
                  Strategy segments
                </h3>
                <div className="divide-y divide-purple-100">
                  {[
                    { label: "Digital engagement suitable", count: "8,420", bar: "bg-[#623f99]" },
                    { label: "Calling follow-up required", count: "6,184", bar: "bg-amber-500" },
                    { label: "Field intervention required", count: "4,092", bar: "bg-[#9a3f91]" },
                    { label: "Legal escalation review", count: "1,246", bar: "bg-[#3B1259]" },
                  ].map((seg) => (
                    <div
                      key={seg.label}
                      className="py-3 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-1.5 h-6 rounded-full ${seg.bar} shrink-0`} />
                        <span className="text-slate-700 font-medium">{seg.label}</span>
                      </div>
                      <span className="font-bold text-[#0a1f44]">{seg.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 3: FIELD COMMAND CENTRE (Integrated Territory Vector Map Dashboard)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="field-command-centre"
        aria-label="Field Command Centre"
        className="relative py-20 lg:py-24 px-6 sm:px-8 lg:px-16 bg-gradient-to-b from-white via-[#faf7fd] to-white overflow-hidden border-b border-purple-100/70"
      >
        <div
          className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[520px] h-[520px] bg-purple-100/40 rounded-full blur-[110px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/3 right-10 w-[420px] h-[420px] bg-fuchsia-100/30 rounded-full blur-[100px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="mb-3 sm:mb-4">
                <span className={SOLUTION_THEME.typography.eyebrowLight}>
                  <MapPin className="w-3.5 h-3.5 text-[#9a3f91]" />
                  FIELD COMMAND CENTRE
                </span>
              </div>

              <h2 className={`${SOLUTION_THEME.typography.h2Light} mb-4`}>
                See every team, territory and visit in real time
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal max-w-lg mb-7">
                Give collection managers a live view of operational coverage, agent activity, case
                allocation and collection progress.
              </p>

              <div className="space-y-3.5">
                {[
                  "Agent-wise location markers and status",
                  "Visits completed, pending and rescheduled",
                  "Collections recorded versus pending amount",
                  "Allocation by region, branch and pincode",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 group">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 transition-colors duration-200 group-hover:bg-emerald-200">
                      <Check className="w-3 h-3 stroke-[2.8]" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-700 font-medium leading-tight">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 flex justify-center items-center">
              <div className="relative w-full max-w-[620px] rounded-3xl bg-[#f5f2fb] border border-purple-200/90 shadow-[0_22px_55px_rgba(98,63,153,0.12)] p-4 sm:p-6 overflow-hidden select-none">
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 620 400"
                  preserveAspectRatio="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="620" height="400" fill="#f6f3fc" />
                  <path
                    d="M -30,170 C 110,150 210,230 340,195 C 450,165 520,225 650,190 L 650,235 C 520,265 450,205 340,235 C 210,270 110,190 -30,210 Z"
                    fill="#e9e1f5"
                    opacity="0.85"
                  />
                  <polygon
                    points="50,20 220,15 250,150 70,165"
                    fill="#7c3aed"
                    fillOpacity="0.035"
                    stroke="#7c3aed"
                    strokeOpacity="0.22"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <polygon
                    points="265,25 560,20 590,160 330,165"
                    fill="#06b6d4"
                    fillOpacity="0.03"
                    stroke="#06b6d4"
                    strokeOpacity="0.2"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <polygon
                    points="180,245 590,210 580,380 230,385"
                    fill="#9a3f91"
                    fillOpacity="0.03"
                    stroke="#9a3f91"
                    strokeOpacity="0.2"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <g stroke="#e2d8ee" strokeWidth="0.9" opacity="0.75">
                    <line x1="60" y1="0" x2="60" y2="400" strokeDasharray="3 4" />
                    <line x1="130" y1="0" x2="130" y2="400" strokeDasharray="3 4" />
                    <line x1="200" y1="0" x2="200" y2="400" strokeDasharray="3 4" />
                    <line x1="270" y1="0" x2="270" y2="400" strokeDasharray="3 4" />
                    <line x1="340" y1="0" x2="340" y2="400" strokeDasharray="3 4" />
                    <line x1="410" y1="0" x2="410" y2="400" strokeDasharray="3 4" />
                    <line x1="480" y1="0" x2="480" y2="400" strokeDasharray="3 4" />
                    <line x1="550" y1="0" x2="550" y2="400" strokeDasharray="3 4" />
                    <line x1="0" y1="60" x2="620" y2="60" strokeDasharray="3 4" />
                    <line x1="0" y1="120" x2="620" y2="120" strokeDasharray="3 4" />
                    <line x1="0" y1="180" x2="620" y2="180" strokeDasharray="3 4" />
                    <line x1="0" y1="240" x2="620" y2="240" strokeDasharray="3 4" />
                    <line x1="0" y1="300" x2="620" y2="300" strokeDasharray="3 4" />
                    <line x1="0" y1="360" x2="620" y2="360" strokeDasharray="3 4" />
                  </g>
                  <path
                    d="M -20,110 Q 180,140 360,90 T 640,120"
                    fill="none"
                    stroke="#cebddf"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M -20,110 Q 180,140 360,90 T 640,120"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.95"
                  />
                  <path
                    d="M 170,-10 Q 230,170 360,250 T 570,390"
                    fill="none"
                    stroke="#cebddf"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 170,-10 Q 230,170 360,250 T 570,390"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    opacity="0.95"
                  />
                  <path
                    d="M 143,115 C 190,170 240,210 316,252"
                    fill="none"
                    stroke="#7c3aed"
                    strokeWidth="2.5"
                    strokeDasharray="5 5"
                    strokeOpacity="0.75"
                  />
                  <path
                    d="M 384,180 C 430,150 480,130 520,112"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    strokeOpacity="0.7"
                  />
                  <text x="80" y="85" fill="#a48fc5" fontSize="9" fontWeight="700" letterSpacing="1.5">
                    NORTH DISTRICT
                  </text>
                  <text x="440" y="75" fill="#a48fc5" fontSize="9" fontWeight="700" letterSpacing="1.5">
                    METRO CORRIDOR
                  </text>
                  <text x="380" y="340" fill="#a48fc5" fontSize="9" fontWeight="700" letterSpacing="1.5">
                    SOUTH INDUSTRIAL HUB
                  </text>
                </svg>

                {/* Top Stats Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 mb-5 relative z-10">
                  {fieldStats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="bg-white/95 backdrop-blur-md rounded-xl p-2.5 sm:p-3 shadow-[0_4px_14px_rgba(98,63,153,0.06)] border border-purple-100/90 flex flex-col justify-center"
                    >
                      <span className="text-lg sm:text-xl font-extrabold text-[#0a1f44] tracking-tight leading-none mb-1">
                        {stat.value}
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-500 leading-tight">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Territory Map Markers & Live Activity Overlay */}
                <div className="relative h-[230px] sm:h-[260px] w-full">
                  <div className="absolute top-[12%] left-[23%] z-10 -translate-x-1/2 -translate-y-1/2">
                    <span className="absolute -inset-1.5 rounded-full bg-purple-500/30 animate-ping pointer-events-none" />
                    <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#623f99] to-[#4c2d7c] text-white shadow-[0_6px_18px_rgba(98,63,153,0.45)] ring-4 ring-purple-200/60 flex items-center justify-center">
                      <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white/20" />
                    </div>
                  </div>
                  <div className="absolute top-[45%] left-[62%] z-10 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#06b6d4] to-[#0891b2] text-white shadow-[0_6px_18px_rgba(6,182,212,0.45)] ring-4 ring-cyan-100 flex items-center justify-center">
                      <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white/20" />
                    </div>
                  </div>
                  <div className="absolute top-[28%] left-[84%] z-10 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#6d28d9] text-white shadow-[0_6px_18px_rgba(124,58,237,0.45)] ring-4 ring-purple-100 flex items-center justify-center">
                      <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white/20" />
                    </div>
                  </div>
                  <div className="absolute top-[63%] left-[51%] z-10 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#9a3f91] to-[#7f2f76] text-white shadow-[0_6px_18px_rgba(154,63,145,0.45)] ring-4 ring-fuchsia-100 flex items-center justify-center">
                      <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white/20" />
                    </div>
                  </div>
                  <div className="absolute top-[78%] left-[90%] z-10 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#10b981] to-[#059669] text-white shadow-[0_6px_18px_rgba(16,185,129,0.45)] ring-4 ring-emerald-100 flex items-center justify-center">
                      <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white/20" />
                    </div>
                  </div>

                  <div className="absolute bottom-1.5 left-1.5 sm:bottom-2.5 sm:left-2.5 z-20 w-[185px] sm:w-[210px] bg-white/95 backdrop-blur-md rounded-xl p-2.5 sm:p-3 shadow-[0_10px_26px_rgba(98,63,153,0.14)] border border-purple-100/90">
                    <div className="flex items-center justify-between mb-1.5">
                      <h4 className="text-xs font-bold text-[#0a1f44] tracking-tight">
                        Live activity
                      </h4>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                    <div className="space-y-1">
                      {liveActivities.map((act, idx) => (
                        <div key={idx}>
                          <div className="flex items-center justify-between text-[10px] sm:text-[11px] leading-tight">
                            <span className="text-slate-700 font-medium truncate max-w-[130px] sm:max-w-[150px]">
                              {act.text}
                            </span>
                            <span className="text-purple-600 font-semibold ml-1.5 flex-shrink-0 text-[9px] sm:text-[10px]">
                              {act.time}
                            </span>
                          </div>
                          {idx < liveActivities.length - 1 && (
                            <div className="border-b border-purple-50 my-1" />
                          )}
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

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 4: LEGAL RECOVERY & LITIGATION (Interactive 3-Tab Console)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="legal-recovery"
        aria-labelledby="legal-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-12">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              LEGAL RECOVERY &amp; LITIGATION
            </span>
            <h2 id="legal-heading" className={`${SOLUTION_THEME.typography.h2Light} mb-3`}>
              Manage pre-litigation, notices and proceedings through one platform
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleLight}>
              Coordinate collection and legal teams, documents, approvals, dispatch records and
              case progression—without losing account context.
            </p>
          </div>

          {/* Legal Operations Card */}
          <div className="rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-950/10 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Scale className="w-5 h-5 text-[#623f99]" />
                <h3 className="text-base sm:text-lg font-bold text-[#0a1f44]">Legal Operations</h3>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold">
                • 7 actions due
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Pre-litigation", val: "184" },
                { label: "Notices sent", val: "96" },
                { label: "Pending approval", val: "21" },
                { label: "Active cases", val: "72" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl border border-purple-100 bg-[#fcfaff]"
                >
                  <span className="text-[11px] text-slate-400 block mb-1">{stat.label}</span>
                  <span className="text-2xl font-extrabold text-[#0a1f44]">{stat.val}</span>
                </div>
              ))}
            </div>

            {/* Interactive Legal Subtabs */}
            <div
              role="tablist"
              aria-label="Legal operations views"
              className="flex flex-wrap gap-6 border-b border-purple-100"
            >
              {(Object.keys(LEGAL_TABS) as LegalTabKey[]).map((key) => {
                const isSelected = activeLegalTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveLegalTab(key)}
                    className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                      isSelected
                        ? "border-[#623f99] text-[#0a1f44]"
                        : "border-transparent text-slate-400 hover:text-[#623f99]"
                    }`}
                  >
                    {LEGAL_TABS[key].label}
                  </button>
                );
              })}
            </div>

            {/* Case Rows */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="text-[10px] font-bold uppercase tracking-widest text-slate-400 border-b border-purple-100">
                    <th className="py-3 pr-4">CASE ID / MATTER</th>
                    <th className="py-3 px-4">LEGAL STAGE</th>
                    <th className="py-3 px-4">STATUS</th>
                    <th className="py-3 pl-4 text-right">NEXT ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-100/70 text-xs sm:text-sm">
                  {activeLegalRows.map((row) => (
                    <tr key={row.id} className="hover:bg-purple-50/30 transition-colors">
                      <td className="py-4 pr-4">
                        <span className="font-bold text-[#0a1f44] block">{row.id}</span>
                        <span className="text-xs text-slate-400">{row.party}</span>
                      </td>
                      <td className="py-4 px-4 text-slate-600">{row.stage}</td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold ${row.statusTone}`}
                        >
                          • {row.status}
                        </span>
                      </td>
                      <td className="py-4 pl-4 text-right font-semibold text-[#623f99]">
                        {row.action}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 5: DIGITAL PAYMENTS & RECONCILIATION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="digital-payments"
        aria-labelledby="digital-payments-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left 5 Cols */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
                  DIGITAL PAYMENTS &amp; RECONCILIATION
                </span>
                <h2
                  id="digital-payments-heading"
                  className={`${SOLUTION_THEME.typography.h2Light} mb-4`}
                >
                  Turn every repayment into a visible, traceable transaction
                </h2>
                <p className={SOLUTION_THEME.typography.bodyText}>
                  Connect payment journeys to collection records—from personalised link or QR through
                  confirmation, reconciliation and loan account update.
                </p>
              </div>

              {/* 6 Step Flow Pills */}
              <div className="grid grid-cols-6 gap-2 py-2 text-center">
                {[
                  { n: "1", label: "Reminder" },
                  { n: "2", label: "Link / QR" },
                  { n: "3", label: "Payment" },
                  { n: "4", label: "Confirm" },
                  { n: "5", label: "Reconcile" },
                  { n: "6", label: "Update" },
                ].map((s) => (
                  <div key={s.n} className="flex flex-col items-center gap-1.5">
                    <span className="w-8 h-8 rounded-full bg-purple-100/90 border border-purple-200 text-[#623f99] text-xs font-bold flex items-center justify-center">
                      {s.n}
                    </span>
                    <span className="text-[10px] font-medium text-slate-600">{s.label}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                Payment initiation is distinct from confirmed settlement and reconciliation. Methods
                depend on configured integrations.
              </p>
            </div>

            {/* Right 7 Cols: MTD Collections Widget */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-[#f5f2fa] border border-purple-200/80 p-6 sm:p-8 space-y-4 shadow-sm">
                {/* Dark Purple Summary Banner */}
                <div
                  className={`rounded-2xl ${SOLUTION_THEME.colors.surfaceDarkGradient} text-white p-6 flex items-center justify-between gap-4 shadow-lg`}
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-purple-200 block mb-1">
                      DIGITAL COLLECTIONS · MTD
                    </span>
                    <div className="text-3xl sm:text-4xl font-extrabold text-white">
                      ₹12.84 Cr
                    </div>
                    <span className="text-xs font-semibold text-emerald-300 block mt-1.5">
                      ↑ 14.2% from last month
                    </span>
                  </div>

                  <div className="w-20 h-20 rounded-full border-[6px] border-fuchsia-300 border-t-white/20 flex flex-col items-center justify-center shrink-0">
                    <span className="text-base font-extrabold leading-none">92%</span>
                    <span className="text-[10px] text-purple-200 mt-0.5">settled</span>
                  </div>
                </div>

                {/* 3 Channel Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {[
                    { name: "UPI", sub: "56% of digital", amt: "₹7.24 Cr" },
                    { name: "QR", sub: "25% of digital", amt: "₹3.18 Cr" },
                    { name: "NEFT", sub: "19% of digital", amt: "₹2.42 Cr" },
                  ].map((ch) => (
                    <div
                      key={ch.name}
                      className="rounded-2xl bg-white border border-purple-100 p-4 shadow-2xs"
                    >
                      <span className="text-sm font-bold text-[#0a1f44] block">{ch.name}</span>
                      <span className="text-[11px] text-slate-400 block mb-3">{ch.sub}</span>
                      <span className="text-lg font-extrabold text-[#0a1f44]">{ch.amt}</span>
                    </div>
                  ))}
                </div>

                {/* Awaiting Reconciliation Notice */}
                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-white border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-[#0a1f44] block">
                      42 transactions awaiting match
                    </span>
                    <span className="text-[11px] text-slate-500 block">
                      ₹8.64 lakh pending reconciliation
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 5B: REPORTING & MIS (Daily Activity to Portfolio MIS KPIs)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="reporting-mis"
        aria-labelledby="reporting-mis-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-10 sm:mb-12 space-y-4">
            <span className={SOLUTION_THEME.typography.eyebrowLight}>
              REPORTING &amp; MIS
            </span>
            <h2 id="reporting-mis-heading" className={SOLUTION_THEME.typography.h2Light}>
              Complete collection visibility, from daily activity to portfolio MIS
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleLight}>
              Filter by institution, product, period, DPD bucket, branch or region—and move from
              summary to account detail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REPORTING_MIS_CARDS.map((card) => {
              const CardIcon = card.icon;
              return (
                <div
                  key={card.label}
                  className="rounded-2xl border border-purple-100/90 bg-white p-6 sm:p-7 shadow-xs hover:shadow-xl hover:shadow-purple-950/5 hover:border-purple-300 transition-all duration-300 flex flex-col justify-between space-y-6"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 text-[#623f99] flex items-center justify-center">
                    <CardIcon className="w-4 h-4" />
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                      {card.label}
                    </span>
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#0a1f44] tracking-tight">
                      {card.value}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 text-xs">
                    <span className="text-slate-500 font-medium">{card.sub}</span>
                    <a
                      href="#collection-intelligence"
                      className="inline-flex items-center gap-1 font-semibold text-[#623f99] hover:text-[#9a3f91] transition-colors"
                    >
                      <span>View report</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 6: DYNAMIC STRAPI SECTIONS (Collection Modules Grid & More)
          ═══════════════════════════════════════════════════════════════════════ */}
      {sections.length > 0 && (
        <div id="strapi-collection-sections" className="space-y-0">
          {sections.map((section: any, index: number) => (
            <SectionRenderer
              key={`col-sec-${section.id || index}`}
              section={section}
              solution={solution}
              index={index}
              solutionSlug={solution?.slug || "collection"}
            />
          ))}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 7: STRAPI FEATURE CARDS (If Configured in Strapi)
          ═══════════════════════════════════════════════════════════════════════ */}
      {solution?.feature_cards && solution.feature_cards.length > 0 && (
        <section className="relative py-20 sm:py-24 px-6 sm:px-8 lg:px-16 bg-white border-b border-purple-100/70 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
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
                  <p className={SOLUTION_THEME.typography.bodyText}>
                    {solution.feature_cards_description}
                  </p>
                )}
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {solution.feature_cards.map((card: any, cIdx: number) => {
                  const iconUrl = card.icon?.url
                    ? card.icon.url.startsWith("http")
                      ? card.icon.url
                      : `${BASE_IMG_URL}${card.icon.url}`
                    : null;

                  return (
                    <div
                      key={card.id || cIdx}
                      className="rounded-2xl p-5 sm:p-6 bg-[#faf8fd] border border-purple-100/90 flex items-start gap-3.5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#623f99] flex items-center justify-center shrink-0">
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
          SECTION 8: DYNAMIC STRAPI FREQUENTLY ASKED QUESTIONS
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="faq" className={SOLUTION_THEME.layout.sectionLight}>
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
                placeholder="Search collection questions..."
                aria-label="Search collection frequently asked questions"
                className="w-full pl-11 pr-4 py-3 rounded-full border border-purple-200/80 bg-[#faf8fd] text-sm text-[#0a1f44] placeholder:text-slate-400 focus:outline-none focus:border-[#623f99] focus:bg-white transition-colors"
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
                        isOpen ? "bg-[#623f99] text-white rotate-180" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-7 pb-6 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-purple-100/60">
                      <p className="whitespace-pre-line">{faq.answer}</p>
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

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 9: ENTERPRISE CALL TO ACTION (iFLOW Collection Cloud)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="contact"
        aria-labelledby="collection-cta-heading"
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
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-300" />
            ENTERPRISE DEPLOYMENT
          </span>

          <h2 id="collection-cta-heading" className={SOLUTION_THEME.typography.h2Dark}>
            Accelerate Debt Resolution with{" "}
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-transparent">
              iFLOW Collection Cloud
            </span>
          </h2>

          <p className={SOLUTION_THEME.typography.subtitleDark}>
            Automate delinquency bucketing, omni-channel borrower nudges, field agent tracking, and
            pre-legal resolution with complete regulatory audit trails.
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
