"use client";

import React from "react";
import Link from "next/link";
import { SOLUTION_THEME } from "@/utils/solutionTheme";
import BreDualModesSection from "@/components/sections/BreDualModesSection";
import BreRuleStudioSection from "@/components/sections/BreRuleStudioSection";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  GitFork,
  ShieldCheck,
  Sparkles,
  Layers,
  BarChart3,
  FileCode,
  AlertCircle,
  Zap,
} from "lucide-react";

export default function AiCreditScoreView() {
  return (
    <div
      className="min-h-screen bg-white text-[#0a1f44] antialiased selection:bg-purple-100 selection:text-[#3B1259]"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: HERO — AI-Based Business Rule Engine & BRE Control Centre
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="bre-hero"
        aria-labelledby="bre-hero-heading"
        className="relative pt-28 pb-20 lg:pt-32 lg:pb-24 px-6 sm:px-8 lg:px-16 bg-gradient-to-br from-[#faf8fd] via-white to-purple-50/60 border-b border-purple-100/80 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-purple-200/35 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full bg-fuchsia-100/35 blur-[120px]"
        />

        <div className={`${SOLUTION_THEME.layout.container} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#623f99]">
                AI-POWERED CREDIT DECISIONING
              </span>

              <h1
                id="bre-hero-heading"
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0a1f44] tracking-tight leading-[1.15]"
              >
                AI-Based Business Rule Engine for{" "}
                <span className="bg-gradient-to-r from-[#623f99] to-[#9a3f91] bg-clip-text text-transparent">
                  Intelligent Credit Decisioning
                </span>
              </h1>

              <p className={SOLUTION_THEME.typography.bodyText}>
                Configure credit policies, automate underwriting workflows, calculate loan
                eligibility, and evaluate applications using a flexible rule engine designed for
                banks and NBFCs.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/book-a-demo"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white font-bold text-xs sm:text-sm shadow-lg shadow-purple-950/20 hover:opacity-95 transition-opacity"
                >
                  <span>Request a BRE Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#policy-operationalised"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-purple-200 text-[#0a1f44] font-semibold text-xs sm:text-sm hover:border-[#623f99] hover:text-[#623f99] transition-colors shadow-2xs"
                >
                  <span>Explore capabilities</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-slate-600 font-medium">
                {[
                  "No-code configuration",
                  "Automated evaluation",
                  "Explainable outcomes",
                ].map((pt) => (
                  <div key={pt} className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.6]" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right BRE Control Centre Console */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white border border-purple-200/80 shadow-2xl shadow-purple-950/15 overflow-hidden">
                {/* Window Bar */}
                <div className="px-5 py-3 border-b border-purple-100 bg-[#fcfaff] flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">•••</span>
                    <span className="font-semibold text-slate-600">BRE Control Centre</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    ILLUSTRATIVE DATA
                  </span>
                </div>

                {/* Inner Split */}
                <div className="grid grid-cols-12">
                  {/* Dark Sidebar */}
                  <div className="col-span-4 sm:col-span-3 bg-[#240a37] text-white p-3.5 space-y-3">
                    <span className="text-xs font-extrabold tracking-tight block px-1">iFLOW</span>
                    <div className="space-y-1 text-[10px]">
                      {[
                        { label: "Dashboard", active: true },
                        { label: "Partners", active: false },
                        { label: "Products", active: false },
                        { label: "Variables", active: false },
                        { label: "Rules", active: false },
                        { label: "Conditions", active: false },
                        { label: "Actions", active: false },
                        { label: "Applications", active: false },
                        { label: "Activity logs", active: false },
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

                  {/* Main Control Pane */}
                  <div className="col-span-8 sm:col-span-9 p-4 sm:p-5 bg-[#fcfaff] space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block">
                          DECISION OPERATIONS
                        </span>
                        <h2 className="text-sm sm:text-base font-bold text-[#0a1f44]">
                          Good morning, Credit Team
                        </h2>
                      </div>
                      <span className="w-6 h-6 rounded-full bg-purple-100 text-[#623f99] text-[10px] font-bold flex items-center justify-center">
                        C
                      </span>
                    </div>

                    {/* 7-Step Flow Strip */}
                    <div className="flex flex-wrap items-center gap-1.5 bg-white border border-purple-100 rounded-xl p-2 text-[9px]">
                      {[
                        { n: "1", l: "Partner", active: false },
                        { n: "2", l: "Product", active: false },
                        { n: "3", l: "Variables", active: false },
                        { n: "4", l: "Rules", active: false },
                        { n: "5", l: "Conditions", active: false },
                        { n: "6", l: "Actions", active: false },
                        { n: "7", l: "Execute", active: true },
                      ].map((step) => (
                        <span
                          key={step.n}
                          className={`px-2 py-1 rounded-lg font-medium ${
                            step.active
                              ? "bg-[#623f99] text-white font-bold"
                              : "text-slate-500 bg-[#faf8fd]"
                          }`}
                        >
                          {step.n} {step.l}
                        </span>
                      ))}
                    </div>

                    {/* 4 KPI Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { v: "08", l: "Configured partners" },
                        { v: "24", l: "Lending products" },
                        { v: "142", l: "Active rules" },
                        { v: "1,248", l: "Evaluations" },
                      ].map((kpi) => (
                        <div
                          key={kpi.l}
                          className="p-2.5 rounded-xl bg-white border border-purple-100 shadow-2xs"
                        >
                          <span className="text-base font-extrabold text-[#0a1f44] block">
                            {kpi.v}
                          </span>
                          <span className="text-[9px] text-slate-400 block truncate">{kpi.l}</span>
                        </div>
                      ))}
                    </div>

                    {/* Recent Applications + System Readiness */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <div className="sm:col-span-7 rounded-xl bg-white border border-purple-100 p-3 space-y-2">
                        <div className="flex justify-between text-[10px] font-bold text-[#0a1f44]">
                          <span>Recent applications</span>
                          <span className="text-[#623f99]">View all</span>
                        </div>
                        <div className="space-y-1.5 text-[10px]">
                          {[
                            {
                              id: "BRE-1048",
                              prod: "MSME Growth",
                              status: "Approved",
                              cls: "bg-emerald-50 text-emerald-700",
                            },
                            {
                              id: "BRE-1047",
                              prod: "Business Loan",
                              status: "Review",
                              cls: "bg-amber-50 text-amber-700",
                            },
                            {
                              id: "BRE-1046",
                              prod: "Personal Loan",
                              status: "Approved",
                              cls: "bg-emerald-50 text-emerald-700",
                            },
                            {
                              id: "BRE-1045",
                              prod: "LAP",
                              status: "Rejected",
                              cls: "bg-rose-50 text-rose-600",
                            },
                          ].map((r) => (
                            <div
                              key={r.id}
                              className="flex items-center justify-between py-1 border-t border-slate-100"
                            >
                              <span className="font-mono font-bold text-[#0a1f44]">{r.id}</span>
                              <span className="text-slate-500">{r.prod}</span>
                              <span className={`px-2 py-0.5 rounded-full font-semibold ${r.cls}`}>
                                • {r.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="sm:col-span-5 rounded-xl bg-white border border-purple-100 p-3 flex flex-col justify-between space-y-2">
                        <span className="text-[10px] font-bold text-[#0a1f44]">
                          System readiness
                        </span>
                        <div className="space-y-1.5 text-[10px]">
                          {[
                            { l: "Rule configuration", s: "Ready", c: "text-emerald-700 bg-emerald-50" },
                            { l: "AA connectivity", s: "Connected", c: "text-[#623f99] bg-purple-50" },
                            { l: "Evaluation service", s: "Ready", c: "text-emerald-700 bg-emerald-50" },
                          ].map((s) => (
                            <div key={s.l} className="flex items-center justify-between gap-1">
                              <span className="text-slate-600 truncate">{s.l}</span>
                              <span className={`px-2 py-0.5 rounded-full font-semibold ${s.c}`}>
                                • {s.s}
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="py-1.5 px-2.5 rounded-lg bg-[#faf8fd] border border-purple-100 text-[10px] font-semibold text-[#623f99] text-center">
                          Run readiness check →
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 2: POLICY, OPERATIONALISED (3 Connected Flow Steps)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="policy-operationalised"
        aria-labelledby="policy-ops-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              POLICY, OPERATIONALISED
            </span>
            <h2 id="policy-ops-heading" className={SOLUTION_THEME.typography.h2Light}>
              Turn Credit Policy Into{" "}
              <span className="text-[#9a3f91]">Configurable Decision Logic</span>
            </h2>
            <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
              Bring complex parameters, conditions, scorecards, eligibility calculations, and approval
              paths into one controlled framework.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative items-stretch">
            {[
              {
                num: "01",
                icon: Code2,
                title: "Define the policy",
                desc: "Set product parameters, thresholds, scoring logic, and approval requirements.",
              },
              {
                num: "02",
                icon: GitFork,
                title: "Evaluate the application",
                desc: "Validate data, execute applicable rules, calculate scores, and identify exceptions.",
              },
              {
                num: "03",
                icon: ShieldCheck,
                title: "Produce the decision",
                desc: "Return the configured outcome with context and controlled review routing.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.num}
                  className="rounded-3xl border border-purple-100 bg-white p-7 sm:p-8 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-mono font-bold text-slate-400 block mb-5">
                      {card.num}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-purple-50 border border-purple-200/70 flex items-center justify-center text-[#623f99] mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className={`${SOLUTION_THEME.typography.h3Card} text-lg mb-2`}>
                      {card.title}
                    </h3>
                    <p className={SOLUTION_THEME.typography.bodySmall}>{card.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 3: ONE ENGINE · TWO MODES (Integrated BreDualModesSection)
          ═══════════════════════════════════════════════════════════════════════ */}
      <BreDualModesSection />

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 4: SIGNATURE CAPABILITY (Integrated Interactive BreRuleStudioSection)
          ═══════════════════════════════════════════════════════════════════════ */}
      <BreRuleStudioSection />

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 5: CONFIGURABLE ASSESSMENT (Risk Scorecard Breakdown)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="configurable-assessment"
        aria-labelledby="scorecard-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
                  CONFIGURABLE ASSESSMENT
                </span>
                <h2 id="scorecard-heading" className={`${SOLUTION_THEME.typography.h2Light} mb-4`}>
                  Translate Credit Parameters Into{" "}
                  <span className="text-[#9a3f91]">Risk Assessments</span>
                </h2>
                <p className={SOLUTION_THEME.typography.bodyText}>
                  Evaluate relevant financial, banking, business, and credit parameters using
                  institution-specific scorecards and decision matrices.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  "Product-specific scorecards",
                  "Weightage-based scoring",
                  "Threshold and nested conditions",
                  "Derived variables and formulas",
                  "Configurable risk segmentation",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm font-medium text-[#0a1f44]">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[2.8]" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-950/10 overflow-hidden">
                <div className="px-6 py-5 border-b border-purple-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
                      MSME GROWTH · ASSESSMENT
                    </span>
                    <h3 className="text-lg font-bold text-[#0a1f44]">Risk scorecard</h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-purple-50 border border-purple-100 text-[10px] font-semibold text-slate-500">
                    Illustrative
                  </span>
                </div>

                <div className="p-6 sm:p-7 space-y-6">
                  <div className="flex flex-wrap items-center gap-6">
                    {/* Circular Ring Progress 72 */}
                    <div className="relative w-24 h-24 shrink-0">
                      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#ede9fe"
                          strokeWidth="10"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#623f99"
                          strokeWidth="10"
                          strokeDasharray="251.2"
                          strokeDashoffset="70.3"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-extrabold text-[#0a1f44] leading-none">
                          72
                        </span>
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-1">
                          OUTPUT
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-semibold">
                        • Manual review
                      </span>
                      <h4 className="text-lg font-bold text-[#0a1f44]">Moderate assessment</h4>
                      <p className="text-xs text-slate-500">
                        Configured policy conditions require review.
                      </p>
                    </div>
                  </div>

                  {/* Table Breakdown */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#faf8fd] border-y border-purple-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          <th className="py-2.5 px-3">Parameter</th>
                          <th className="py-2.5 px-3">Weight</th>
                          <th className="py-2.5 px-3 text-right">Evaluation</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-purple-100/70">
                        {[
                          { param: "Bureau & history", weight: "25%", res: "Passed", ok: true },
                          { param: "FOIR / DTI", weight: "20%", res: "Passed", ok: true },
                          { param: "Banking behaviour", weight: "20%", res: "Review", ok: false },
                          { param: "Business vintage", weight: "15%", res: "Review", ok: false },
                          { param: "Income stability", weight: "20%", res: "Passed", ok: true },
                        ].map((row) => (
                          <tr key={row.param}>
                            <td className="py-3 px-3 font-medium text-[#0a1f44]">{row.param}</td>
                            <td className="py-3 px-3 text-slate-500">{row.weight}</td>
                            <td className="py-3 px-3 text-right">
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                  row.ok
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-amber-50 text-amber-700"
                                }`}
                              >
                                • {row.res}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 6: EXPLAINABLE DECISIONING (Evaluation Report)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="explainable-decisioning"
        aria-labelledby="explainable-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              EXPLAINABLE DECISIONING
            </span>
            <h2 id="explainable-heading" className={SOLUTION_THEME.typography.h2Light}>
              Understand How Every Evaluated Application{" "}
              <span className="text-[#9a3f91]">Reached Its Outcome</span>
            </h2>
            <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
              Move beyond a final status with visibility into evaluated parameters, calculations,
              conditions, and reasons.
            </p>
          </div>

          <div className="rounded-3xl border border-purple-200/80 bg-white shadow-xl shadow-purple-950/10 overflow-hidden">
            {/* Report Header */}
            <div className="px-6 sm:px-8 py-4 border-b border-purple-100 bg-[#fcfaff] flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
                  APPLICATION EVALUATION REPORT
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#0a1f44]">
                  BRE-1047 · Business Growth Loan
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold">
                  • Referred for review
                </span>
                <span className="px-3.5 py-1.5 rounded-xl border border-purple-200 bg-white text-xs font-semibold text-[#623f99]">
                  Export report
                </span>
              </div>
            </div>

            {/* 3 Columns Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-purple-100">
              {/* Application summary */}
              <div className="lg:col-span-3 p-6 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Application summary
                </h4>
                <div className="divide-y divide-purple-100 text-xs space-y-3">
                  {[
                    { k: "Requested amount", v: "₹ 1,500,000*" },
                    { k: "Product", v: "MSME Growth" },
                    { k: "Business vintage", v: "2.8 years*" },
                    { k: "Evaluation ID", v: "EV-9821047" },
                  ].map((item) => (
                    <div key={item.k} className="pt-2.5 first:pt-0">
                      <span className="text-[11px] text-slate-400 block">{item.k}</span>
                      <span className="text-sm font-bold text-[#0a1f44]">{item.v}</span>
                    </div>
                  ))}
                </div>
                <span className="text-[10px] text-slate-400 block">* Synthetic data</span>
              </div>

              {/* Evaluation summary */}
              <div className="lg:col-span-5 p-6 space-y-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Evaluation summary
                </h4>
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="p-4 rounded-2xl border border-purple-100 bg-[#fcfaff]">
                    <span className="text-[10px] text-slate-400 block mb-1">Score output</span>
                    <span className="text-2xl font-extrabold text-[#0a1f44]">
                      72<span className="text-xs font-normal text-slate-400">/100*</span>
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl border border-purple-100 bg-[#fcfaff]">
                    <span className="text-[10px] text-slate-400 block mb-1">Eligible amount</span>
                    <span className="text-2xl font-extrabold text-[#0a1f44]">₹ 1.2M*</span>
                  </div>
                  <div className="p-4 rounded-2xl border border-purple-100 bg-[#fcfaff]">
                    <span className="text-[10px] text-slate-400 block mb-1">Rules</span>
                    <span className="text-2xl font-extrabold text-[#0a1f44]">
                      8 <span className="text-xs font-normal text-slate-500">passed</span>
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl border border-purple-100 bg-[#fcfaff]">
                    <span className="text-[10px] text-slate-400 block mb-1">Review items</span>
                    <span className="text-2xl font-extrabold text-[#0a1f44]">
                      2 <span className="text-xs font-normal text-slate-500">flagged</span>
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-amber-50/90 border border-amber-200 p-4 flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-amber-900 block">
                      Decision context
                    </span>
                    <p className="text-[11px] text-amber-800/90 mt-0.5">
                      Business vintage and banking indicator require authorised review under the
                      configured policy.
                    </p>
                  </div>
                </div>
              </div>

              {/* Rule execution trail */}
              <div className="lg:col-span-4 p-6 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Rule execution trail
                </h4>
                <div className="space-y-3.5 text-xs">
                  {[
                    { step: "Data completeness", meta: "Passed • 10:42:20", ok: true },
                    { step: "Minimum bureau score", meta: "Passed • 10:42:22", ok: true },
                    { step: "FOIR condition", meta: "Passed • 10:42:24", ok: true },
                    { step: "Business vintage", meta: "Review • 10:42:29", ok: false },
                    { step: "Banking risk indicator", meta: "Passed • 10:42:32", ok: true },
                    { step: "Final outcome", meta: "Referred • 10:42:35", ok: false },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-3">
                      {item.ok ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <span className="font-bold text-[#0a1f44] block">{item.step}</span>
                        <span className="text-[10px] text-slate-400">{item.meta}</span>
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
          SECTION 7: CONNECTED DECISIONING (LOS + iFLOW BRE Core + Outputs)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="connected-decisioning"
        aria-labelledby="connected-decisioning-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              CONNECTED DECISIONING
            </span>
            <h2
              id="connected-decisioning-heading"
              className={SOLUTION_THEME.typography.h2Light}
            >
              Connect Credit Decisioning With{" "}
              <span className="text-[#9a3f91]">Your Existing Lending Ecosystem</span>
            </h2>
            <p className={`mt-3 ${SOLUTION_THEME.typography.subtitleLight}`}>
              Operate as a decisioning layer integrated with an existing LOS using APIs or configured
              data integrations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Input Systems */}
            <div className="lg:col-span-4 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-2">
                INPUT SYSTEMS
              </span>
              {[
                "Loan origination system",
                "Bureau & credit data",
                "Banking & transactions",
                "GST & business data",
                "Income & financial data",
              ].map((item) => (
                <div
                  key={item}
                  className="px-4 py-3.5 rounded-xl bg-white border border-purple-100 flex items-center justify-between text-xs sm:text-sm font-medium text-[#0a1f44] shadow-2xs"
                >
                  <span>{item}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#623f99]" />
                </div>
              ))}
            </div>

            {/* Central Dark Core Card */}
            <div className="lg:col-span-4">
              <div
                className={`rounded-3xl ${SOLUTION_THEME.colors.surfaceDarkGradient} text-white p-7 sm:p-8 shadow-2xl border border-purple-400/20 space-y-5`}
              >
                <div className="flex items-center gap-3 pb-4 border-b border-white/15">
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-fuchsia-300">
                    <GitFork className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white">iFLOW BRE</h3>
                    <span className="text-[10px] uppercase tracking-widest text-purple-200 block">
                      DECISION CORE
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm text-purple-100">
                  {[
                    "Data validation",
                    "Parameter extraction",
                    "No-code rule evaluation",
                    "Scorecards & eligibility",
                    "AI-assisted intelligence",
                    "Decision routing",
                  ].map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-fuchsia-300 shrink-0 stroke-[2.5]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Decision Outputs */}
            <div className="lg:col-span-4 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-2">
                DECISION OUTPUTS
              </span>
              {[
                "Approve / reject / refer",
                "Underwriter review queue",
                "Approval workflows",
                "LOS / lending platform",
                "Decision reports & logs",
              ].map((item) => (
                <div
                  key={item}
                  className="px-4 py-3.5 rounded-xl bg-white border border-purple-100 flex items-center gap-3 text-xs sm:text-sm font-medium text-[#0a1f44] shadow-2xs"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#623f99] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-8 text-center text-[11px] text-slate-400">
            Illustrative architecture. Data sources, integrations, outputs, and deployment patterns
            depend on system compatibility and agreed implementation scope.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 8: BUILT FOR LENDING TEAMS (6 Capability Cards Matrix)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="built-for-lending-teams"
        aria-labelledby="lending-teams-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              BUILT FOR LENDING TEAMS
            </span>
            <h2 id="lending-teams-heading" className={SOLUTION_THEME.typography.h2Light}>
              Designed to Improve the{" "}
              <span className="text-[#9a3f91]">Control and Consistency of Credit Decisioning</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-purple-100 rounded-3xl overflow-hidden bg-white shadow-sm">
            {[
              {
                num: "01",
                icon: GitFork,
                title: "Faster loan approvals",
                desc: "Automate configured underwriting decisions and reduce avoidable manual steps.",
              },
              {
                num: "02",
                icon: Layers,
                title: "Business-led configuration",
                desc: "Maintain product-specific logic through a structured, no-code interface.",
              },
              {
                num: "03",
                icon: ShieldCheck,
                title: "Standardised governance",
                desc: "Apply consistent rules while preserving controlled review and approval paths.",
              },
              {
                num: "04",
                icon: BarChart3,
                title: "Explainable decisioning",
                desc: "Inspect parameters, rules, scores, eligibility, and decision context.",
              },
              {
                num: "05",
                icon: Sparkles,
                title: "AI-assisted analysis",
                desc: "Complement deterministic rules with contextual summaries where supported.",
              },
              {
                num: "06",
                icon: FileCode,
                title: "Integration-ready layer",
                desc: "Connect with an existing LOS through APIs and configured data integrations.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.num}
                  className="p-7 sm:p-8 border-b border-r border-purple-100/80 flex flex-col justify-between bg-white"
                >
                  <div>
                    <div className="flex items-start justify-between mb-5">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200/70 flex items-center justify-center text-[#623f99]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-300">{card.num}</span>
                    </div>
                    <h3 className={`${SOLUTION_THEME.typography.h3Card} text-lg mb-2`}>
                      {card.title}
                    </h3>
                    <p className={`${SOLUTION_THEME.typography.bodySmall} mb-5`}>{card.desc}</p>
                  </div>
                  <Link
                    href="/book-a-demo"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#623f99] hover:text-[#3B1259] transition-colors"
                  >
                    <span>Explore capability</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 9: ENTERPRISE DEPLOYMENT CTA
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="contact"
        aria-labelledby="ai-credit-cta-heading"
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
            <Zap className="w-3.5 h-3.5 text-fuchsia-300" />
            ENTERPRISE DEPLOYMENT
          </span>

          <h2 id="ai-credit-cta-heading" className={SOLUTION_THEME.typography.h2Dark}>
            Deploy Explainable Credit Decisioning with{" "}
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-transparent">
              iFLOW AI Credit Score &amp; BRE
            </span>
          </h2>

          <p className={SOLUTION_THEME.typography.subtitleDark}>
            Combine deterministic credit policies with adaptive AI scoring models to automate
            approvals and scale across MSME and retail portfolios.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link href="/book-a-demo" className={SOLUTION_THEME.buttons.primary}>
              <span>Schedule a Platform Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
