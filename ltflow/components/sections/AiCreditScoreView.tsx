"use client";

import React from "react";
import Link from "next/link";
import { SOLUTION_THEME } from "@/utils/solutionTheme";
import {
  ArrowRight,
  Check,
  Layers,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

interface ScoreLayer {
  index: string;
  tag: string;
  title: string;
  description: string;
  bullets: string[];
}

const FIVE_SCORE_LAYERS: ScoreLayer[] = [
  {
    index: "01",
    tag: "RISK",
    title: "AI Credit Risk Score",
    description:
      "Predicts the probability of a borrower defaulting within a defined performance window. It evaluates relevant historical, behavioural, and financial information to assess delinquency likelihood, including outcomes such as 90+ DPD where that is the defined target.",
    bullets: [
      "Compare relative risk and identify applications requiring additional review",
      "Support approve, review, or reject pathways according to lender policy",
      "Segment applicants and strengthen portfolio-level risk monitoring",
    ],
  },
  {
    index: "02",
    tag: "CREDITWORTHINESS",
    title: "LT Credit Score",
    description:
      "Assesses overall creditworthiness using bureau information and relevant internal credit behaviour. It helps evaluate an applicant's established profile against lender-defined risk grades, eligibility criteria, and underwriting requirements.",
    bullets: [
      "Apply configurable credit policy thresholds and risk grades",
      "Review historical credit patterns and internal repayment behaviour",
      "Combine outputs with approved checks and business rules",
    ],
  },
  {
    index: "03",
    tag: "ALTERNATIVE DATA",
    title: "LT Social Score",
    description:
      "Uses relevant behavioural, demographic, and alternative indicators to complement conventional assessment, particularly for thin-file, new-to-credit, MSME, and other underserved segments.",
    bullets: [
      "Use only relevant, lawfully sourced information subject to consent and policy",
      "Add permitted financial patterns and behavioural indicators to underwriting",
      "Never assume social-media surveillance or sensitive attributes",
    ],
  },
  {
    index: "04",
    tag: "PROPENSITY",
    title: "AI Decile Score",
    description:
      "Estimates a customer's likelihood of converting into a loan borrower. A configurable decile framework groups customers into ten segments so sourcing teams can compare conversion potential and focus follow-up.",
    bullets: [
      "Prioritise leads and segment campaigns by predicted propensity",
      "Allocate acquisition effort and evaluate funnel quality",
      "Ranking direction is explicitly configured for each deployment",
    ],
  },
  {
    index: "05",
    tag: "AFFORDABILITY",
    title: "AI Loan Amount Prediction Score",
    description:
      "Recommends a suitable loan amount range using relevant risk and affordability indicators, alongside eligibility checks and credit policy—not in place of them.",
    bullets: [
      "Illustrative bands: below ₹50,000, ₹50,000–₹1,00,000, ₹1,00,000–₹2,50,000",
      "Align proposed exposure with affordability and risk indicators",
      "Higher bands and product limits remain lender-configured",
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Data ingestion",
    desc: "Bring in relevant bureau, application, repayment, income, employment, and other permitted sources.",
  },
  {
    num: "02",
    title: "Data preparation",
    desc: "Validate, standardise, and prepare relevant inputs.",
  },
  {
    num: "03",
    title: "Score generation",
    desc: "Apply the model designed for the intended decision objective.",
  },
  {
    num: "04",
    title: "Decision support",
    desc: "Present outputs and indicators to the configured decision process.",
  },
  {
    num: "05",
    title: "Policy evaluation",
    desc: "Apply lender thresholds, eligibility criteria, and business rules.",
  },
  {
    num: "06",
    title: "Decision routing",
    desc: "Support STP, additional review, or manual underwriting.",
  },
  {
    num: "07",
    title: "Monitoring",
    desc: "Track outcomes and review model performance where implemented.",
  },
];

const WORKFLOW_INPUTS = [
  "Bureau data",
  "Loan history",
  "Income & employment",
  "Permitted indicators",
];

const WORKFLOW_OUTPUTS = [
  "BRE / policy",
  "STP / STR",
  "Manual review",
  "Audit record",
];

const SYSTEM_CONNECTIVITY_INPUTS = [
  "LOS Applications",
  "LMS Repayment Tape",
  "Credit Bureaus & AA",
  "Trade & POS Data",
];

const SYSTEM_CONNECTIVITY_OUTPUTS = [
  "Scoring REST APIs",
  "Policy Thresholds",
  "Underwriting Queues",
  "Monitoring Feeds",
];

const GOVERNANCE_CONTROLS = [
  "Appropriate and permitted data use",
  "Model validation and performance review",
  "Configurable lender policy and authority",
  "Traceable inputs and decisions where implemented",
  "Fairness and bias assessment where applicable",
  "Human review and escalation",
];

const BUSINESS_VALUE_POINTS = [
  {
    num: "01",
    text: "Distinguish applicants by estimated repayment risk",
  },
  {
    num: "02",
    text: "Bring relevant indicators into underwriting",
  },
  {
    num: "03",
    text: "Prioritise acquisition outreach",
  },
  {
    num: "04",
    text: "Support suitable amount recommendations",
  },
  {
    num: "05",
    text: "Execute configured policy consistently",
  },
  {
    num: "06",
    text: "Assess relevant segments differently",
  },
];

const RISK_TREND_BARS = [42, 48, 44, 56, 50, 66, 62];

interface HubDiagramProps {
  leftItems: string[];
  rightItems: string[];
  centerTitle: string;
  centerSub: string;
}

function AiIntegrationHub({
  leftItems,
  rightItems,
  centerTitle,
  centerSub,
}: HubDiagramProps) {
  return (
    <div className="rounded-3xl border border-purple-100/90 bg-gradient-to-br from-[#faf8fd] via-white to-purple-50/60 p-5 sm:p-7 shadow-lg shadow-purple-950/5">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        {/* Inputs */}
        <div className="sm:col-span-4 space-y-2.5">
          {leftItems.map((label) => (
            <div
              key={label}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-purple-100 text-xs font-semibold text-[#0a1f44] text-center shadow-2xs"
            >
              {label}
            </div>
          ))}
        </div>

        {/* Center AI Layer */}
        <div className="sm:col-span-4 flex items-center justify-center py-2">
          <div className="w-36 h-36 rounded-full bg-gradient-to-br from-[#3B1259] via-[#501c78] to-[#2d0b47] text-white flex flex-col items-center justify-center text-center p-4 shadow-xl shadow-purple-950/25 ring-8 ring-purple-100/80">
            <Sparkles className="w-4 h-4 text-purple-200 mb-1.5" />
            <span className="text-xs sm:text-sm font-extrabold leading-tight">
              {centerTitle}
            </span>
            <span className="text-[10px] text-purple-200/85 mt-1 leading-tight">
              {centerSub}
            </span>
          </div>
        </div>

        {/* Outputs */}
        <div className="sm:col-span-4 space-y-2.5">
          {rightItems.map((label) => (
            <div
              key={label}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-purple-100 text-xs font-semibold text-[#0a1f44] text-center shadow-2xs"
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AiCreditScoreView() {
  return (
    <div
      className="min-h-screen bg-white text-[#0a1f44] antialiased selection:bg-purple-100 selection:text-[#3B1259]"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: HERO — Smarter Credit Decisions Start with Better Intelligence
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="ai-credit-score-hero"
        aria-labelledby="ai-credit-score-heading"
        className="relative pt-10 pb-16 lg:pt-14 lg:pb-20 px-6 sm:px-8 lg:px-16 bg-gradient-to-br from-[#faf8fd] via-white to-purple-50/60 border-b border-purple-100/80 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-purple-200/35 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 w-[400px] h-[400px] rounded-full bg-[#9a3f91]/10 blur-[120px]"
        />

        <div className={`${SOLUTION_THEME.layout.container} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#623f99]">
                AI-POWERED CREDIT INTELLIGENCE
              </span>

              <h1
                id="ai-credit-score-heading"
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0a1f44] tracking-tight leading-[1.15]"
              >
                Smarter Credit Decisions Start with{" "}
                <span className="bg-gradient-to-r from-[#623f99] to-[#9a3f91] bg-clip-text text-transparent">
                  Better Intelligence
                </span>
              </h1>

              <p className={SOLUTION_THEME.typography.bodyText}>
                Evaluate creditworthiness, understand repayment risk, identify high-potential
                borrowers, and recommend appropriate loan amounts using specialised AI-driven credit
                scores. Support faster, more consistent, and more informed lending decisions across
                customer segments.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/book-a-demo"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white font-bold text-xs sm:text-sm shadow-lg shadow-purple-950/20 hover:opacity-95 transition-opacity"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#five-scores"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-purple-200 text-[#0a1f44] font-semibold text-xs sm:text-sm hover:border-[#623f99] hover:text-[#623f99] transition-colors shadow-2xs"
                >
                  <span>Explore Our Five Scores</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Interactive-Style Credit Intelligence Dashboard Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-purple-200/80 bg-white p-5 sm:p-7 shadow-2xl shadow-purple-950/10 space-y-5">
                {/* Card Header */}
                <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
                      CREDIT INTELLIGENCE / APPLICATION 02841
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#623f99] bg-purple-50 px-2.5 py-1 rounded-full border border-purple-100">
                    ILLUSTRATIVE DATA
                  </span>
                </div>

                {/* Top Metric Panels */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-slate-200/80 bg-[#faf8fd]/70 p-4 space-y-2.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                      RISK ASSESSMENT
                    </span>
                    <div className="text-lg sm:text-xl font-extrabold text-[#0a1f44] leading-tight">
                      Low-moderate
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-emerald-500 via-amber-400 to-[#9a3f91]" />
                    </div>
                    <span className="text-[11px] text-slate-500 block">
                      Configurable threshold
                    </span>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-[#faf8fd]/70 p-4 space-y-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                      RECOMMENDED RANGE
                    </span>
                    <div className="text-lg sm:text-xl font-extrabold text-[#0a1f44] leading-tight">
                      ₹1.0L–₹2.5L
                    </div>
                    <span className="text-[11px] text-slate-500 block pt-1">
                      Subject to policy check
                    </span>
                  </div>
                </div>

                {/* Repayment Risk Trend */}
                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 space-y-3">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                    REPAYMENT RISK TREND
                  </span>
                  <div className="flex items-end gap-2 h-20 pt-2" aria-hidden="true">
                    {RISK_TREND_BARS.map((pct, idx) => (
                      <div
                        key={idx}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-[#623f99] to-[#9a3f91]/85 transition-all"
                        style={{ height: `${pct}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* AI Decision Support Callout */}
                <div className="rounded-2xl bg-purple-50/90 border border-purple-200/70 p-4 space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#623f99] block">
                    AI DECISION SUPPORT
                  </span>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0a1f44]">
                    <Sparkles className="w-4 h-4 text-[#623f99] flex-shrink-0" />
                    <span>Route for standard review</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Affordability indicator and bureau profile are aligned. Verify declared income.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 2: FIVE SPECIALISED SCORES
          "One Lending Journey. Five Layers of Credit Intelligence."
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="five-scores"
        aria-labelledby="five-scores-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-12 sm:mb-14 space-y-4">
            <span className={SOLUTION_THEME.typography.eyebrowLight}>
              <Layers className="w-3.5 h-3.5 text-[#9a3f91]" />
              FIVE SPECIALISED SCORES
            </span>
            <h2 id="five-scores-heading" className={SOLUTION_THEME.typography.h2Light}>
              One Lending Journey.{" "}
              <span className="bg-gradient-to-r from-[#623f99] to-[#9a3f91] bg-clip-text text-transparent">
                Five Layers of Credit Intelligence.
              </span>
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleLight}>
              A lending decision requires more than one number. iFLOW&apos;s framework brings
              distinct objectives together for underwriting, lead prioritisation, policy execution,
              and decision support—while keeping each score&apos;s purpose clear.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {FIVE_SCORE_LAYERS.map((layer, idx) => {
              const colSpan = idx < 3 ? "md:col-span-2" : "md:col-span-3";
              return (
                <div
                  key={layer.index}
                  className={`${colSpan} rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm hover:shadow-xl hover:shadow-purple-950/10 hover:border-purple-300 transition-all duration-300 flex flex-col justify-between`}
                >
                  <div className="space-y-3">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#623f99] block">
                      {layer.index} / {layer.tag}
                    </span>
                    <h3 className={SOLUTION_THEME.typography.h3Card}>{layer.title}</h3>
                    <p className={SOLUTION_THEME.typography.bodySmall}>{layer.description}</p>
                  </div>

                  <ul className="mt-6 pt-5 border-t border-purple-100/80 space-y-2.5">
                    {layer.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-purple-100 text-[#623f99] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 stroke-[2.75]" />
                        </span>
                        <span className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 3: HOW IT WORKS
          "From Borrower Data to Actionable Credit Intelligence"
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-heading"
        className={SOLUTION_THEME.layout.sectionDark}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#7c3aed]/25 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 w-96 h-96 rounded-full bg-[#e51ede]/15 blur-[140px]"
        />

        <div className={`${SOLUTION_THEME.layout.container} relative z-10`}>
          <div className="max-w-3xl mb-14 space-y-4">
            <span className={SOLUTION_THEME.typography.eyebrowDark}>
              HOW IT WORKS
            </span>
            <h2 id="how-it-works-heading" className={SOLUTION_THEME.typography.h2Dark}>
              From Borrower Data to Actionable Credit Intelligence
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleDark}>
              A score supports lender decisioning; it does not automatically replace policy or
              final credit approval.
            </p>
          </div>

          <div className="relative pt-8 border-t border-white/15">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-6">
              {WORKFLOW_STEPS.map((step) => (
                <div key={step.num} className="relative space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-300 ring-4 ring-purple-400/25" />
                    <span className="text-[11px] font-mono font-bold text-purple-200 tracking-wider">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-purple-100/80 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 4: DECISIONING INTEGRATION
          "Connect Credit Intelligence with the Lending Workflow"
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="decisioning-integration"
        aria-labelledby="decisioning-integration-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className={SOLUTION_THEME.typography.eyebrowLight}>
                DECISIONING INTEGRATION
              </span>

              <h2 id="decisioning-integration-heading" className={SOLUTION_THEME.typography.h2Light}>
                Connect Credit Intelligence with the Lending Workflow
              </h2>

              <p className={SOLUTION_THEME.typography.bodyText}>
                Possible inputs include bureau information such as CIBIL or Equifax where
                integrated, internal application data, EMI behaviour, financial and employment data,
                product details, approved digital indicators, and applicable trade or POS data
                including BICRI-related use cases.
              </p>
            </div>

            <div className="lg:col-span-6">
              <AiIntegrationHub
                leftItems={WORKFLOW_INPUTS}
                rightItems={WORKFLOW_OUTPUTS}
                centerTitle="iFLOW AI layer"
                centerSub="Configured to scope"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 5: SYSTEM CONNECTIVITY
          "Connect Intelligence with Existing Operations"
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="system-connectivity"
        aria-labelledby="system-connectivity-heading"
        className={SOLUTION_THEME.layout.sectionTintGradient}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <AiIntegrationHub
                leftItems={SYSTEM_CONNECTIVITY_INPUTS}
                rightItems={SYSTEM_CONNECTIVITY_OUTPUTS}
                centerTitle="iFLOW AI layer"
                centerSub="Configured to scope"
              />
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className={SOLUTION_THEME.typography.eyebrowLight}>
                SYSTEM CONNECTIVITY
              </span>

              <h2 id="system-connectivity-heading" className={SOLUTION_THEME.typography.h2Light}>
                Connect Intelligence with Existing Operations
              </h2>

              <p className={SOLUTION_THEME.typography.subtitleLight}>
                Integrations can be configured based on deployment scope.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 6: GOVERNANCE & OVERSIGHT
          "Explainable, Policy-Led Credit Decision Support"
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="governance-oversight"
        aria-labelledby="governance-oversight-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <span className={SOLUTION_THEME.typography.eyebrowLight}>
                <ShieldCheck className="w-3.5 h-3.5 text-[#9a3f91]" />
                GOVERNANCE &amp; OVERSIGHT
              </span>

              <h2 id="governance-oversight-heading" className={SOLUTION_THEME.typography.h2Light}>
                Explainable, Policy-Led Credit Decision Support
              </h2>

              <p className={SOLUTION_THEME.typography.bodyText}>
                Controls should be selected for the institution&apos;s deployment requirements, risk
                profile, and approval model. No AI layer removes the need for accountable human
                authority.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {GOVERNANCE_CONTROLS.map((control) => (
                <div
                  key={control}
                  className="rounded-2xl border border-purple-100/90 bg-white p-5 flex items-start gap-3 shadow-xs hover:border-purple-300 transition-colors"
                >
                  <span className="w-5 h-5 rounded-full bg-purple-100 text-[#623f99] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[2.75]" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#0a1f44] leading-snug">
                    {control}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 7: BUSINESS VALUE
          "Designed to Improve the Work, Not Inflate the Claims"
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="business-value"
        aria-labelledby="business-value-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-12 space-y-4">
            <span className={SOLUTION_THEME.typography.eyebrowLight}>
              BUSINESS VALUE
            </span>
            <h2 id="business-value-heading" className={SOLUTION_THEME.typography.h2Light}>
              Designed to Improve the Work, Not Inflate the Claims
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-purple-100">
            {BUSINESS_VALUE_POINTS.map((item) => (
              <div
                key={item.num}
                className="py-6 sm:pr-6 border-b border-purple-100 flex items-baseline gap-3"
              >
                <span className="text-xs font-mono font-bold text-[#623f99] flex-shrink-0">
                  {item.num}
                </span>
                <p className="text-sm sm:text-[15px] font-semibold text-[#0a1f44] leading-snug">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 8: ENTERPRISE DEPLOYMENT CTA (Website Standard)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="contact"
        aria-labelledby="credit-score-cta-heading"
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

          <h2 id="credit-score-cta-heading" className={SOLUTION_THEME.typography.h2Dark}>
            Deploy Policy-Led Intelligence with{" "}
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-transparent">
              iFLOW AI Credit Score
            </span>
          </h2>

          <p className={SOLUTION_THEME.typography.subtitleDark}>
            Unify risk, creditworthiness, alternative indicators, conversion propensity, and loan
            amount recommendations inside your underwriting and sourcing workflows.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link href="/book-a-demo" className={SOLUTION_THEME.buttons.primary}>
              <span>Schedule a Platform Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/solutions/ai-intelligent-suite" className={SOLUTION_THEME.buttons.darkGhost}>
              <span>Explore AI Intelligent Suite</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
