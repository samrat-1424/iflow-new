"use client";

import React from "react";
import Link from "next/link";
import { SOLUTION_THEME } from "@/utils/solutionTheme";
import { ArrowRight, Zap } from "lucide-react";

function AgenticHubDiagram({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative w-full rounded-2xl border border-purple-100 bg-gradient-to-br from-[#faf8fd] via-white to-purple-50/70 shadow-sm flex items-center justify-center overflow-hidden ${
        compact ? "h-[165px] sm:h-[180px]" : "h-[260px] sm:h-[300px]"
      }`}
    >
      {/* Dashed Cross Connectors */}
      <svg
        viewBox="0 0 400 240"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <line
          x1="78"
          y1="52"
          x2="200"
          y2="120"
          stroke="#c4b5fd"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <line
          x1="322"
          y1="52"
          x2="200"
          y2="120"
          stroke="#c4b5fd"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <line
          x1="78"
          y1="188"
          x2="200"
          y2="120"
          stroke="#c4b5fd"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <line
          x1="322"
          y1="188"
          x2="200"
          y2="120"
          stroke="#c4b5fd"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      </svg>

      {/* 4 Satellite Nodes */}
      {[
        { label: "Credit", pos: "top-4 left-4 sm:top-5 sm:left-6" },
        { label: "Agents", pos: "top-4 right-4 sm:top-5 sm:right-6" },
        { label: "Voice", pos: "bottom-4 left-4 sm:bottom-5 sm:left-6" },
        { label: "GenAI", pos: "bottom-4 right-4 sm:bottom-5 sm:right-6" },
      ].map((node) => (
        <div
          key={node.label}
          className={`absolute ${node.pos} z-10 inline-flex items-center gap-1.5 rounded-xl border border-purple-100 bg-white shadow-sm ${
            compact ? "px-3 py-1.5 text-[10px]" : "px-3.5 py-2 text-xs"
          } font-semibold text-[#0a1f44]`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#9a3f91]" />
          <span>{node.label}</span>
        </div>
      ))}

      {/* Central iFLOW AI Core Badge */}
      <div
        className={`relative z-10 rounded-2xl ${SOLUTION_THEME.colors.surfaceDarkGradient} text-white flex flex-col items-center justify-center shadow-xl border border-purple-400/30 ${
          compact ? "w-20 h-20" : "w-24 h-24 sm:w-28 sm:h-28"
        }`}
      >
        <span
          className={`font-bold uppercase tracking-widest text-purple-200 ${
            compact ? "text-[8px]" : "text-[9px]"
          }`}
        >
          iFLOW
        </span>
        <span
          className={`font-extrabold tracking-tight text-white leading-none mt-1 ${
            compact ? "text-xl" : "text-2xl sm:text-3xl"
          }`}
        >
          AI
        </span>
      </div>
    </div>
  );
}

const CAPABILITIES = [
  {
    num: "01",
    title: "AI Credit Decisioning",
    desc: "Brings model outputs, policy rules and case information together to prepare recommendations and route exceptions.",
    showDiagram: true,
  },
  {
    num: "02",
    title: "Fraud Detection",
    desc: "Highlights configured identity, activity and anomaly risk indicators for review; an alert is not confirmation of fraud.",
    showDiagram: true,
  },
  {
    num: "03",
    title: "Underwriting Intelligence",
    desc: "Gathers relevant information, prepares case summaries and highlights missing information for reviewer attention.",
    showDiagram: false,
  },
  {
    num: "04",
    title: "Collection Orchestration",
    desc: "Coordinates prioritization, approved contact strategies, follow-ups and policy-aligned collection workflows.",
    showDiagram: false,
  },
  {
    num: "05",
    title: "Claims Triage",
    desc: "Supports intake, classification, routing and human review where covered by the applicable partnership scope.",
    showDiagram: false,
  },
  {
    num: "06",
    title: "Explainable AI",
    desc: "Presents model outputs and supporting factors to help authorized reviewers interpret AI-assisted recommendations.",
    showDiagram: false,
  },
  {
    num: "07",
    title: "Model Governance",
    desc: "Supports versioning, monitoring, performance review, and drift and bias assessment where implemented.",
    showDiagram: false,
  },
  {
    num: "08",
    title: "Maker-Checker Approvals",
    desc: "Adds controlled approvals for sensitive actions, model changes and production deployment.",
    showDiagram: false,
  },
  {
    num: "09",
    title: "Enterprise Analytics",
    desc: "Surfaces workflow progress, portfolio indicators, operational exceptions and performance.",
    showDiagram: false,
  },
  {
    num: "10",
    title: "Lineage Tracking",
    desc: "Creates traceability across relevant inputs, model versions, actions and recorded outcomes where supported.",
    showDiagram: false,
  },
];

const BUSINESS_BENEFITS = [
  {
    num: "01",
    title: "Better workflow coordination",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "02",
    title: "Fewer manual handoffs",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "03",
    title: "Exception visibility",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "04",
    title: "Consistent configured processes",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "05",
    title: "Structured decision support",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "06",
    title: "Traceable AI-assisted actions",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
];

const WORKFLOW_STEPS = [
  { num: "01", title: "Data Sources" },
  { num: "02", title: "AI Models & Agents" },
  { num: "03", title: "Policy & Permission Checks" },
  { num: "04", title: "Connected Systems" },
  { num: "05", title: "Verification & Monitoring" },
  { num: "06", title: "Audit Trail" },
];

export default function AgenticAiSolutionsView() {
  return (
    <div
      className="min-h-screen bg-white text-[#0a1f44] antialiased selection:bg-purple-100 selection:text-[#3B1259]"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: HERO — Agentic AI Solutions for Intelligent Financial Workflows
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="agentic-hero"
        aria-labelledby="agentic-hero-heading"
        className="relative pt-28 pb-20 lg:pt-32 lg:pb-24 px-6 sm:px-8 lg:px-16 bg-gradient-to-br from-[#faf8fd] via-white to-purple-50/50 border-b border-purple-100/80 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-purple-200/35 blur-[120px]"
        />

        <div className={`${SOLUTION_THEME.layout.container} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#623f99]">
                AGENTIC AI FOR FINANCIAL SERVICES
              </span>

              <h1
                id="agentic-hero-heading"
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0a1f44] tracking-tight leading-[1.15]"
              >
                Agentic AI Solutions for{" "}
                <span className="bg-gradient-to-r from-[#623f99] to-[#9a3f91] bg-clip-text text-transparent">
                  Intelligent Financial Workflows
                </span>
              </h1>

              <p className={SOLUTION_THEME.typography.bodyText}>
                Support complex financial-services workflows with AI agents that interpret context,
                coordinate tasks, recommend next steps and perform permitted actions under
                configured business rules and oversight.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#detailed-capabilities"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white font-bold text-xs sm:text-sm shadow-lg shadow-purple-950/20 hover:opacity-95 transition-opacity"
                >
                  <span>Explore Agentic AI</span>
                </a>
                <Link
                  href="/book-a-demo"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-purple-200 text-[#0a1f44] font-semibold text-xs sm:text-sm hover:border-[#623f99] hover:text-[#623f99] transition-colors shadow-2xs"
                >
                  <span>Book a Demo</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-purple-100 bg-white p-4 sm:p-5 shadow-xl shadow-purple-950/10">
                <AgenticHubDiagram />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 2: SOLUTION OVERVIEW (Observe. Assess. Act Within Permission.)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="solution-overview"
        aria-labelledby="solution-overview-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="text-center max-w-3xl mx-auto">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              SOLUTION OVERVIEW
            </span>
            <h2
              id="solution-overview-heading"
              className={`${SOLUTION_THEME.typography.h2Light} mb-4`}
            >
              Observe. Assess.{" "}
              <span className="text-[#9a3f91]">Act Within Permission.</span>
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleLight}>
              Agentic AI coordinates multi-step work rather than only answering a prompt.
              Recommendations, policy-authorized actions and decisions requiring human approval
              remain clearly separated.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 3: DETAILED CAPABILITIES (01 – 10 Capabilities List)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="detailed-capabilities"
        aria-labelledby="detailed-capabilities-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-12">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              DETAILED CAPABILITIES
            </span>
            <h2
              id="detailed-capabilities-heading"
              className={SOLUTION_THEME.typography.h2Light}
            >
              Capabilities designed{" "}
              <span className="text-[#9a3f91]">around real work</span>
            </h2>
          </div>

          <div className="space-y-4">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="rounded-2xl border border-purple-100/90 bg-white p-6 sm:p-8 shadow-2xs"
              >
                {cap.showDiagram ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-6 space-y-2.5">
                      <span className="text-[11px] font-mono font-bold text-[#9a3f91] block">
                        {cap.num}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-[#0a1f44]">
                        {cap.title}
                      </h3>
                      <p className={SOLUTION_THEME.typography.bodySmall}>{cap.desc}</p>
                    </div>
                    <div className="lg:col-span-6">
                      <AgenticHubDiagram compact />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono font-bold text-[#9a3f91] block">
                      {cap.num}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0a1f44]">
                      {cap.title}
                    </h3>
                    <p className={SOLUTION_THEME.typography.bodySmall}>{cap.desc}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 3: BUSINESS BENEFITS (Built for practical outcomes)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="business-benefits"
        aria-labelledby="business-benefits-heading"
        className={SOLUTION_THEME.layout.sectionDark}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-10 w-96 h-96 rounded-full bg-[#e51ede]/15 blur-[140px]"
        />
        <div className={`${SOLUTION_THEME.layout.container} relative z-10`}>
          <div className="max-w-2xl mb-12">
            <span className={`${SOLUTION_THEME.typography.eyebrowDark} mb-4`}>
              BUSINESS BENEFITS
            </span>
            <h2 id="business-benefits-heading" className={SOLUTION_THEME.typography.h2Dark}>
              Built for practical financial-services outcomes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BUSINESS_BENEFITS.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm p-6 sm:p-7 space-y-3"
              >
                <span className="text-[11px] font-mono font-bold text-fuchsia-300 block">
                  {item.num}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-purple-100/80 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 4: HOW IT WORKS (Controlled Workflow Input -> Outcome)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-12">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              HOW IT WORKS
            </span>
            <h2 id="how-it-works-heading" className={`${SOLUTION_THEME.typography.h2Light} mb-3`}>
              A controlled workflow from{" "}
              <span className="text-[#9a3f91]">input to outcome</span>
            </h2>
            <p className={SOLUTION_THEME.typography.bodyText}>
              Exact integrations, model inputs, permitted actions and review steps depend on the
              confirmed implementation scope.
            </p>
          </div>

          <div className="pt-8 border-t border-purple-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {WORKFLOW_STEPS.map((step, idx) => (
              <div key={step.num} className="relative flex items-start justify-between gap-2">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono font-bold text-[#9a3f91] block">
                    {step.num}
                  </span>
                  <h3 className="text-sm font-bold text-[#0a1f44] leading-snug">{step.title}</h3>
                </div>
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-[#623f99] shrink-0 mt-5 hidden lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 5: ENTERPRISE DEPLOYMENT CTA
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="contact"
        aria-labelledby="agentic-cta-heading"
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

          <h2 id="agentic-cta-heading" className={SOLUTION_THEME.typography.h2Dark}>
            Orchestrate Financial Workflows with{" "}
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-transparent">
              iFLOW Agentic AI
            </span>
          </h2>

          <p className={SOLUTION_THEME.typography.subtitleDark}>
            Deploy policy-governed AI agents for underwriting support, exception routing, and
            controlled operational execution.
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
