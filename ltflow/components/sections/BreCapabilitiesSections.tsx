"use client";

import React from "react";
import { SOLUTION_THEME } from "@/utils/solutionTheme";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  GitBranch,
  ShieldCheck,
} from "lucide-react";

const ASSESSMENT_FEATURES = [
  "Product-specific scorecards",
  "Weightage-based scoring",
  "Threshold and nested conditions",
  "Derived variables and formulas",
  "Configurable risk segmentation",
];

const SCORECARD_PARAMETERS = [
  { parameter: "Bureau & history", weight: "25%", status: "Passed", passed: true },
  { parameter: "FOIR / DTI", weight: "20%", status: "Passed", passed: true },
  { parameter: "Banking behaviour", weight: "20%", status: "Review", passed: false },
  { parameter: "Business vintage", weight: "15%", status: "Review", passed: false },
  { parameter: "Income stability", weight: "20%", status: "Passed", passed: true },
];

const EVALUATION_SUMMARY_METRICS = [
  { label: "Score output", value: "72", suffix: "/100*" },
  { label: "Eligible amount", value: "₹ 1.2M*", suffix: "" },
  { label: "Rules", value: "8", suffix: "passed" },
  { label: "Review items", value: "2", suffix: "flagged" },
];

const RULE_EXECUTION_TRAIL = [
  { title: "Data completeness", meta: "Passed · 10:42:18", passed: true },
  { title: "Minimum bureau score", meta: "Passed · 10:42:22", passed: true },
  { title: "FOIR condition", meta: "Passed · 10:42:26", passed: true },
  { title: "Business vintage", meta: "Review · 10:42:29", passed: false },
  { title: "Banking risk indicator", meta: "Passed · 10:42:32", passed: true },
  { title: "Final outcome", meta: "Referred · 10:42:35", passed: false },
];

const INPUT_SYSTEMS = [
  "Loan origination system",
  "Bureau & credit data",
  "Banking & transactions",
  "GST & business data",
  "Income & financial data",
];

const BRE_CORE_FEATURES = [
  "Data validation",
  "Parameter extraction",
  "No-code rule evaluation",
  "Scorecards & eligibility",
  "AI-assisted intelligence",
  "Decision routing",
];

const DECISION_OUTPUTS = [
  "Approve / reject / refer",
  "Underwriter review queue",
  "Approval workflows",
  "LOS / lending platform",
  "Decision reports & logs",
];

export default function BreCapabilitiesSections() {
  const circumference = 2 * Math.PI * 36;
  const strokeDashoffset = circumference * (1 - 0.72);

  return (
    <div style={{ fontFamily: "var(--font-poppins), sans-serif" }}>
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION A: CONFIGURABLE ASSESSMENT — Risk Scorecard
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="configurable-assessment"
        aria-labelledby="configurable-assessment-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-5">
              <span className={SOLUTION_THEME.typography.eyebrowLight}>
                CONFIGURABLE ASSESSMENT
              </span>

              <h2
                id="configurable-assessment-heading"
                className={SOLUTION_THEME.typography.h2Light}
              >
                Translate Credit Parameters Into Risk Assessments
              </h2>

              <p className={SOLUTION_THEME.typography.subtitleLight}>
                Evaluate relevant financial, banking, business, and credit parameters using
                institution-specific scorecards and decision matrices.
              </p>

              <div className="space-y-3 pt-2">
                {ASSESSMENT_FEATURES.map((feat) => (
                  <div key={feat} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-purple-100 text-[#623f99] flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 stroke-[2.75]" />
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#0a1f44]">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Scorecard Mockup */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-purple-100/90 bg-white p-6 sm:p-8 shadow-xl shadow-purple-950/8">
                {/* Card Header */}
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      MSME GROWTH · ASSESSMENT
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0a1f44]">
                      Risk scorecard
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#faf8fd] border border-purple-100 text-[11px] font-medium text-[#623f99]">
                    Illustrative
                  </span>
                </div>

                {/* Donut Output + Summary */}
                <div className="py-6 flex flex-col sm:flex-row sm:items-center gap-6">
                  <div className="relative w-24 h-24 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-24 h-24 -rotate-90" viewBox="0 0 88 88" aria-hidden="true">
                      <circle
                        cx="44"
                        cy="44"
                        r="36"
                        fill="none"
                        stroke="#ede9fe"
                        strokeWidth="8"
                      />
                      <circle
                        cx="44"
                        cy="44"
                        r="36"
                        fill="none"
                        stroke="url(#breScoreGradient)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                      />
                      <defs>
                        <linearGradient id="breScoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#623f99" />
                          <stop offset="100%" stopColor="#9a3f91" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-2xl font-extrabold text-[#0a1f44] leading-none">
                        72
                      </span>
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400 mt-1">
                        OUTPUT
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-semibold text-amber-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      Manual review
                    </span>
                    <div className="text-base sm:text-lg font-bold text-[#0a1f44]">
                      Moderate assessment
                    </div>
                    <p className="text-xs text-slate-500">
                      Configured policy conditions require review.
                    </p>
                  </div>
                </div>

                {/* Parameters Table */}
                <div className="rounded-2xl border border-slate-100 overflow-hidden">
                  <div className="grid grid-cols-12 px-4 py-2.5 bg-[#faf8fd] text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    <span className="col-span-6">Parameter</span>
                    <span className="col-span-3">Weight</span>
                    <span className="col-span-3 text-right">Evaluation</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {SCORECARD_PARAMETERS.map((row) => (
                      <div
                        key={row.parameter}
                        className="grid grid-cols-12 items-center px-4 py-3 text-xs sm:text-[13px]"
                      >
                        <span className="col-span-6 font-medium text-[#0a1f44]">
                          {row.parameter}
                        </span>
                        <span className="col-span-3 font-semibold text-slate-600">{row.weight}</span>
                        <div className="col-span-3 flex justify-end">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                              row.passed
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-amber-50 text-amber-700 border-amber-200"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                row.passed ? "bg-emerald-500" : "bg-amber-500"
                              }`}
                            />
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
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION B: EXPLAINABLE DECISIONING — Application Evaluation Report
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="explainable-decisioning"
        aria-labelledby="explainable-decisioning-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={SOLUTION_THEME.typography.eyebrowLight}>
              EXPLAINABLE DECISIONING
            </span>
            <h2
              id="explainable-decisioning-heading"
              className={SOLUTION_THEME.typography.h2Light}
            >
              Understand How Every Evaluated Application Reached Its Outcome
            </h2>
            <p className={`${SOLUTION_THEME.typography.subtitleLight} max-w-2xl mx-auto`}>
              Move beyond a final status with visibility into evaluated parameters, calculations,
              conditions, and reasons.
            </p>
          </div>

          <div className="rounded-3xl border border-purple-100/90 bg-white shadow-xl shadow-purple-950/8 overflow-hidden">
            {/* Report Header */}
            <div className="px-6 sm:px-8 py-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  APPLICATION EVALUATION REPORT
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#0a1f44]">
                  BRE-1047 · Business Growth Loan
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  Referred for review
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0a1f44]">
                  <Download className="w-3.5 h-3.5 text-[#623f99]" />
                  <span>Export report</span>
                </span>
              </div>
            </div>

            {/* 3-Column Report Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Application summary */}
              <div className="lg:col-span-3 p-6 sm:p-7 border-b lg:border-b-0 lg:border-r border-slate-100 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-[#0a1f44] uppercase tracking-wider">
                    Application summary
                  </h4>

                  <div className="divide-y divide-slate-100 text-xs">
                    <div className="py-3">
                      <span className="text-[11px] text-slate-400 block mb-0.5">
                        Requested amount
                      </span>
                      <span className="font-bold text-[#0a1f44]">₹ 1,500,000*</span>
                    </div>
                    <div className="py-3">
                      <span className="text-[11px] text-slate-400 block mb-0.5">Product</span>
                      <span className="font-bold text-[#0a1f44]">MSME Growth</span>
                    </div>
                    <div className="py-3">
                      <span className="text-[11px] text-slate-400 block mb-0.5">
                        Business vintage
                      </span>
                      <span className="font-bold text-[#0a1f44]">2.8 years*</span>
                    </div>
                    <div className="py-3">
                      <span className="text-[11px] text-slate-400 block mb-0.5">
                        Evaluation ID
                      </span>
                      <span className="font-bold text-[#0a1f44]">EV-9821047</span>
                    </div>
                  </div>
                </div>

                <span className="text-[11px] text-slate-400 block">* Synthetic data</span>
              </div>

              {/* Center Column: Evaluation summary */}
              <div className="lg:col-span-6 p-6 sm:p-7 border-b lg:border-b-0 lg:border-r border-slate-100 space-y-5">
                <h4 className="text-xs font-bold text-[#0a1f44] uppercase tracking-wider">
                  Evaluation summary
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {EVALUATION_SUMMARY_METRICS.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-purple-100/80 bg-[#faf8fd]/80 p-4 space-y-1.5"
                    >
                      <span className="text-[11px] text-slate-500 block">{item.label}</span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-extrabold text-[#0a1f44] tracking-tight">
                          {item.value}
                        </span>
                        {item.suffix && (
                          <span className="text-xs font-medium text-slate-500">{item.suffix}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-amber-50/90 border border-amber-200/80 p-4 flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-amber-800 block">
                      Decision context
                    </span>
                    <p className="text-xs text-amber-900/80 leading-relaxed">
                      Business vintage and banking indicator require authorised review under the
                      configured policy.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Rule execution trail */}
              <div className="lg:col-span-3 p-6 sm:p-7 space-y-5">
                <h4 className="text-xs font-bold text-[#0a1f44] uppercase tracking-wider">
                  Rule execution trail
                </h4>

                <div className="space-y-4">
                  {RULE_EXECUTION_TRAIL.map((step) => (
                    <div key={step.title} className="flex items-start gap-3">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 border ${
                          step.passed
                            ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                            : "bg-amber-50 text-amber-600 border-amber-200"
                        }`}
                      >
                        {step.passed ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <AlertCircle className="w-3.5 h-3.5" />
                        )}
                      </span>
                      <div>
                        <span className="text-xs font-bold text-[#0a1f44] block leading-snug">
                          {step.title}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono block mt-0.5">
                          {step.meta}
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
          SECTION C: CONNECTED DECISIONING — Input Systems -> iFLOW BRE -> Outputs
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="connected-decisioning"
        aria-labelledby="connected-decisioning-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className={SOLUTION_THEME.layout.headerWrapper}>
            <span className={SOLUTION_THEME.typography.eyebrowLight}>
              CONNECTED DECISIONING
            </span>
            <h2
              id="connected-decisioning-heading"
              className={SOLUTION_THEME.typography.h2Light}
            >
              Connect Credit Decisioning With Your Existing Lending Ecosystem
            </h2>
            <p className={`${SOLUTION_THEME.typography.subtitleLight} max-w-2xl mx-auto`}>
              Operate as a decisioning layer integrated with an existing LOS using APIs or
              configured data integrations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: INPUT SYSTEMS */}
            <div className="lg:col-span-4 space-y-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-slate-400 block mb-2">
                INPUT SYSTEMS
              </span>
              {INPUT_SYSTEMS.map((input) => (
                <div
                  key={input}
                  className="px-4 py-3.5 rounded-xl bg-white border border-purple-100/90 shadow-2xs flex items-center justify-between gap-3 text-xs sm:text-sm font-medium text-[#0a1f44] hover:border-purple-300 transition-colors"
                >
                  <span>{input}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#623f99] flex-shrink-0" />
                </div>
              ))}
            </div>

            {/* Center: iFLOW BRE DECISION CORE */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-gradient-to-br from-[#3B1259] via-[#501c78] to-[#2d0b47] text-white p-7 sm:p-8 shadow-2xl shadow-purple-950/30 border border-white/15">
                <div className="flex items-center gap-3.5 pb-5 border-b border-white/15">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-purple-200 flex-shrink-0">
                    <GitBranch className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-white tracking-tight leading-tight">
                      iFLOW BRE
                    </h3>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-purple-200/80 block mt-0.5">
                      DECISION CORE
                    </span>
                  </div>
                </div>

                <div className="pt-6 space-y-3.5">
                  {BRE_CORE_FEATURES.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-purple-50">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: DECISION OUTPUTS */}
            <div className="lg:col-span-4 space-y-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-slate-400 block mb-2">
                DECISION OUTPUTS
              </span>
              {DECISION_OUTPUTS.map((output) => (
                <div
                  key={output}
                  className="px-4 py-3.5 rounded-xl bg-white border border-purple-100/90 shadow-2xs flex items-center gap-3 text-xs sm:text-sm font-medium text-[#0a1f44] hover:border-purple-300 transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#623f99] flex-shrink-0" />
                  <span>{output}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
