"use client";

import React from "react";
import Link from "next/link";
import { SOLUTION_THEME } from "@/utils/solutionTheme";
import { ArrowRight, Zap } from "lucide-react";

function DocumentSummaryCard({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`rounded-2xl border border-purple-100 bg-gradient-to-br from-[#faf8fd] via-white to-purple-50/70 shadow-sm ${
        compact ? "p-4 sm:p-5" : "p-6 sm:p-8"
      }`}
    >
      <div className="grid grid-cols-12 gap-4 sm:gap-6 items-center">
        {/* Document Skeleton Card */}
        <div
          className={`col-span-5 rounded-xl bg-white border border-purple-100/90 shadow-xs ${
            compact ? "p-3.5 space-y-2" : "p-5 space-y-3"
          }`}
        >
          <div className="h-2.5 w-3/4 rounded-full bg-purple-100/90" />
          <div className="h-2 w-full rounded-full bg-slate-100" />
          <div className="h-2 w-5/6 rounded-full bg-slate-100" />
          <div className="h-2 w-4/5 rounded-full bg-purple-50" />
          <div className="h-2 w-2/3 rounded-full bg-slate-100" />
        </div>

        {/* Summary Output Panel */}
        <div className="col-span-7 space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#623f99] block">
            AI-ASSISTED SUMMARY
          </span>
          <h4
            className={`font-bold text-[#0a1f44] leading-snug ${
              compact ? "text-xs sm:text-sm" : "text-sm sm:text-base"
            }`}
          >
            Application information organized
          </h4>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Key fields extracted for reviewer verification.
          </p>
          <div className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200/80 text-[10px] font-semibold text-emerald-700 inline-block">
            Human review required
          </div>
        </div>
      </div>
    </div>
  );
}

const GENAI_CAPABILITIES = [
  {
    num: "01",
    title: "Explainable AI",
    desc: "Present relevant supporting factors in a form that helps users review model-assisted outputs, where supported.",
    showCard: true,
  },
  {
    num: "02",
    title: "Document Intelligence",
    desc: "Extract, classify and organize information into structured outputs for verification.",
    showCard: true,
  },
  {
    num: "03",
    title: "Conversational AI Assistance",
    desc: "Ask questions across approved knowledge sources and retrieve contextual answers.",
    showCard: false,
  },
  {
    num: "04",
    title: "AI-Assisted Underwriting",
    desc: "Prepare underwriting summaries from relevant application information, with human review.",
    showCard: false,
  },
  {
    num: "05",
    title: "Enterprise Knowledge Assistance",
    desc: "Search and summarize approved internal policies, product information and documentation.",
    showCard: false,
  },
  {
    num: "06",
    title: "AI-Generated Analytics Summaries",
    desc: "Turn selected operational data into concise narrative summaries and follow-up suggestions.",
    showCard: false,
  },
  {
    num: "07",
    title: "Governed AI Workflows",
    desc: "Apply access controls, review steps and escalation mechanisms to AI-assisted processes.",
    showCard: false,
  },
];

const GENAI_WORKFLOW_STEPS = [
  { num: "01", title: "Document or Business Information" },
  { num: "02", title: "AI Processing" },
  { num: "03", title: "Draft or Structured Output" },
  { num: "04", title: "Human Review" },
  { num: "05", title: "Approved Workflow" },
];

const GENAI_BENEFITS = [
  {
    num: "01",
    title: "Faster information review",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "02",
    title: "Structured document outputs",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "03",
    title: "Contextual assistance",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "04",
    title: "Knowledge access",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "05",
    title: "Clearer analytics narratives",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "06",
    title: "Governed AI workflows",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
];

export default function GenerativeAiView() {
  return (
    <div
      className="min-h-screen bg-white text-[#0a1f44] antialiased selection:bg-purple-100 selection:text-[#3B1259]"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: HERO — Generative AI for Smarter Financial Workflows
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="genai-hero"
        aria-labelledby="genai-hero-heading"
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
                GENERATIVE AI FOR FINANCIAL SERVICES
              </span>

              <h1
                id="genai-hero-heading"
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0a1f44] tracking-tight leading-[1.15]"
              >
                Generative AI for{" "}
                <span className="bg-gradient-to-r from-[#623f99] to-[#9a3f91] bg-clip-text text-transparent">
                  Smarter Financial Workflows
                </span>
              </h1>

              <p className={SOLUTION_THEME.typography.bodyText}>
                Help financial teams understand information, prepare contextual responses, summarize
                documents and support knowledge-intensive operations with appropriate review and
                governance.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#generative-capabilities"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white font-bold text-xs sm:text-sm shadow-lg shadow-purple-950/20 hover:opacity-95 transition-opacity"
                >
                  <span>Explore Generative AI</span>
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
                <DocumentSummaryCard />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 2: SOLUTION OVERVIEW
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="genai-overview"
        aria-labelledby="genai-overview-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="text-center max-w-3xl mx-auto">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              SOLUTION OVERVIEW
            </span>
            <h2
              id="genai-overview-heading"
              className={`${SOLUTION_THEME.typography.h2Light} mb-4`}
            >
              Turn Financial Information into{" "}
              <span className="text-[#9a3f91]">Actionable Insights</span>
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleLight}>
              Generative AI can support document-heavy work by summarizing information, assisting
              with responses and organizing approved content. Assistance is not a verified decision
              or authorized action.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 3: DETAILED CAPABILITIES (01 – 07 Capabilities List)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="generative-capabilities"
        aria-labelledby="genai-capabilities-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-12">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              DETAILED CAPABILITIES
            </span>
            <h2 id="genai-capabilities-heading" className={SOLUTION_THEME.typography.h2Light}>
              Capabilities designed{" "}
              <span className="text-[#9a3f91]">around real work</span>
            </h2>
          </div>

          <div className="space-y-4">
            {GENAI_CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="rounded-2xl border border-purple-100/90 bg-white p-6 sm:p-8 shadow-2xs"
              >
                {cap.showCard ? (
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
                      <DocumentSummaryCard compact />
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
          SECTION 4: HOW IT WORKS (Controlled Workflow Input -> Outcome)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="genai-how-it-works"
        aria-labelledby="genai-how-it-works-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-12">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              HOW IT WORKS
            </span>
            <h2
              id="genai-how-it-works-heading"
              className={`${SOLUTION_THEME.typography.h2Light} mb-3`}
            >
              A controlled workflow from{" "}
              <span className="text-[#9a3f91]">input to outcome</span>
            </h2>
            <p className={SOLUTION_THEME.typography.bodyText}>
              Exact integrations, model inputs, permitted actions and review steps depend on the
              confirmed implementation scope.
            </p>
          </div>

          <div className="pt-8 border-t border-purple-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {GENAI_WORKFLOW_STEPS.map((step, idx) => (
              <div key={step.num} className="relative flex items-start justify-between gap-2">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono font-bold text-[#9a3f91] block">
                    {step.num}
                  </span>
                  <h3 className="text-sm font-bold text-[#0a1f44] leading-snug">{step.title}</h3>
                </div>
                {idx < GENAI_WORKFLOW_STEPS.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-[#623f99] shrink-0 mt-5 hidden lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 5: BUSINESS BENEFITS
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="genai-benefits"
        aria-labelledby="genai-benefits-heading"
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
            <h2 id="genai-benefits-heading" className={SOLUTION_THEME.typography.h2Dark}>
              Built for practical financial-services outcomes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GENAI_BENEFITS.map((item) => (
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
          SECTION 6: ENTERPRISE DEPLOYMENT CTA
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="contact"
        aria-labelledby="genai-cta-heading"
        className={`${SOLUTION_THEME.layout.sectionDark} border-t border-white/10`}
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

          <h2 id="genai-cta-heading" className={SOLUTION_THEME.typography.h2Dark}>
            Accelerate Document Intelligence with{" "}
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-transparent">
              iFLOW Generative AI
            </span>
          </h2>

          <p className={SOLUTION_THEME.typography.subtitleDark}>
            Transform document analysis, underwriting summaries, and enterprise knowledge access
            under configurable human review and governance guardrails.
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
