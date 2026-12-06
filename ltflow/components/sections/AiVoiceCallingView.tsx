"use client";

import React from "react";
import Link from "next/link";
import { SOLUTION_THEME } from "@/utils/solutionTheme";
import { ArrowRight, Zap } from "lucide-react";

const WAVEFORM_BARS = [14, 24, 38, 22, 44, 30, 52, 36, 48, 26, 40, 20, 32, 16];

function VoiceConversationCard({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`rounded-2xl border border-purple-100 bg-gradient-to-br from-[#faf8fd] via-white to-purple-50/70 shadow-sm ${
        compact ? "p-4 sm:p-5 space-y-3" : "p-5 sm:p-6 space-y-4"
      }`}
    >
      {/* Top Status Strip */}
      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
        <span className="font-medium text-slate-500">AI conversation</span>
        <span className="font-mono text-slate-400">02:14</span>
      </div>

      {/* Audio Waveform */}
      <div
        className={`flex items-center justify-center gap-1.5 ${
          compact ? "h-10" : "h-14"
        }`}
        aria-hidden="true"
      >
        {WAVEFORM_BARS.map((height, idx) => (
          <span
            key={idx}
            className="w-1 rounded-full bg-gradient-to-t from-[#623f99] to-[#9a3f91]"
            style={{ height: `${compact ? Math.round(height * 0.72) : height}px` }}
          />
        ))}
      </div>

      {/* Conversation Transcript Box */}
      <div
        className={`rounded-xl bg-white border border-purple-100/90 ${
          compact ? "p-3.5 space-y-2.5" : "p-4 space-y-3"
        }`}
      >
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#623f99] block">
            AI
          </span>
          <p className="text-xs text-[#0a1f44] font-medium">
            How may I help with your account today?
          </p>
        </div>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#9a3f91] block">
            Customer
          </span>
          <p className="text-xs text-slate-600">
            I would like to schedule a follow-up.
          </p>
        </div>
      </div>

      {/* Bottom Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px]">
        <span className="text-slate-400">Language: Confirm at deployment</span>
        <span className="font-semibold text-[#623f99]">Human handoff available</span>
      </div>
    </div>
  );
}

const VOICE_CAPABILITIES = [
  {
    num: "01",
    title: "Automated Payment Reminders",
    desc: "Schedule policy-aligned reminders and follow-ups for eligible customers.",
    showCard: true,
  },
  {
    num: "02",
    title: "Promise-to-Pay Capture",
    desc: "Capture a customer's stated payment intention for follow-up, where supported.",
    showCard: true,
  },
  {
    num: "04",
    title: "Conversation Outcome Recording",
    desc: "Structure outcomes for reporting and downstream collection workflows.",
    showCard: false,
  },
  {
    num: "05",
    title: "Multilingual Conversations",
    desc: "Engage in languages confirmed for the deployed solution; the final language list is configuration-dependent.",
    showCard: false,
  },
  {
    num: "06",
    title: "Human Escalation",
    desc: "Route complex, disputed or sensitive cases to the appropriate team.",
    showCard: false,
  },
];

const SPECIALIZED_AGENTS = [
  {
    num: "01",
    title: "Lead Warming Agent",
    desc: "Engage prospects, understand interest, capture qualification information and support follow-up before a sales representative.",
    flow: "Lead Received → Outreach → Intent Captured → Qualified → Follow-Up",
  },
  {
    num: "02",
    title: "Journey Orchestration Agent",
    desc: "Coordinate configured interactions and follow-ups across touchpoints using workflow rules and available context.",
    flow: "Customer Event → Journey Assessment → Next Best Action → Outcome",
  },
  {
    num: "03",
    title: "Revenue Assurance Agent",
    desc: "Identify relevant operational exceptions and coordinate follow-up for visibility and accountability.",
    flow: "Business Signals → Exception → Assignment → Monitoring → Outcome",
  },
];

const VOICE_WORKFLOW_STEPS = [
  { num: "01", title: "Eligible Customer or Lead" },
  { num: "02", title: "Approved Interaction" },
  { num: "03", title: "Supported Language Conversation" },
  { num: "04", title: "Intent & Response Capture" },
  { num: "05", title: "Action or Human Handoff" },
  { num: "06", title: "Outcome & Follow-up" },
];

const VOICE_BENEFITS = [
  {
    num: "01",
    title: "Consistent customer follow-ups",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "02",
    title: "Multilingual engagement",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "03",
    title: "Structured call outcomes",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "04",
    title: "Collection workflow support",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "05",
    title: "Customer request visibility",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
  {
    num: "06",
    title: "Routing unresolved cases",
    desc: "Supports a more structured, visible and consistent approach while keeping people and configured policy in control.",
  },
];

export default function AiVoiceCallingView() {
  return (
    <div
      className="min-h-screen bg-white text-[#0a1f44] antialiased selection:bg-purple-100 selection:text-[#3B1259]"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: HERO — Multilingual Conversational AI
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="voice-hero"
        aria-labelledby="voice-hero-heading"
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
                MULTILINGUAL CONVERSATIONAL AI
              </span>

              <h1
                id="voice-hero-heading"
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0a1f44] tracking-tight leading-[1.15]"
              >
                AI Voice Calling for{" "}
                <span className="bg-gradient-to-r from-[#623f99] to-[#9a3f91] bg-clip-text text-transparent">
                  Banks, NBFCs and Financial Services
                </span>
              </h1>

              <p className={SOLUTION_THEME.typography.bodyText}>
                Use multilingual AI voice agents to support collection recovery calls, customer
                service requests, lead engagement and structured customer follow-ups.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#voice-use-cases"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white font-bold text-xs sm:text-sm shadow-lg shadow-purple-950/20 hover:opacity-95 transition-opacity"
                >
                  <span>Explore Voice AI Use Cases</span>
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
                <VoiceConversationCard />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 2: SOLUTION OVERVIEW
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="voice-overview"
        aria-labelledby="voice-overview-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="text-center max-w-3xl mx-auto">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              SOLUTION OVERVIEW
            </span>
            <h2
              id="voice-overview-heading"
              className={`${SOLUTION_THEME.typography.h2Light} mb-4`}
            >
              One Voice AI Platform.{" "}
              <span className="text-[#9a3f91]">Multiple Engagement Use Cases.</span>
            </h2>
            <p className={SOLUTION_THEME.typography.subtitleLight}>
              AI voice calling supports approved customer conversations and configured workflows—from
              an eligible interaction through response capture, next action, human handoff and
              outcome recording.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 3: DETAILED CAPABILITIES (Collections & Recovery)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="voice-use-cases"
        aria-labelledby="voice-use-cases-heading"
        className={SOLUTION_THEME.layout.sectionTint}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-12">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              DETAILED CAPABILITIES
            </span>
            <h2 id="voice-use-cases-heading" className={SOLUTION_THEME.typography.h2Light}>
              AI Voice Calling for{" "}
              <span className="text-[#9a3f91]">Loan Collections and Recovery</span>
            </h2>
          </div>

          <div className="space-y-4">
            {VOICE_CAPABILITIES.map((cap) => (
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
                      <VoiceConversationCard compact />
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
          SECTION 4: EVITAR-INSPIRED AGENT SHOWCASE
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="agent-showcase"
        aria-labelledby="agent-showcase-heading"
        className={SOLUTION_THEME.layout.sectionDark}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-10 w-96 h-96 rounded-full bg-[#e51ede]/15 blur-[140px]"
        />
        <div className={`${SOLUTION_THEME.layout.container} relative z-10`}>
          <div className="max-w-3xl mb-12">
            <span className={`${SOLUTION_THEME.typography.eyebrowDark} mb-4`}>
              EVITAR-INSPIRED AGENT SHOWCASE
            </span>
            <h2 id="agent-showcase-heading" className={`${SOLUTION_THEME.typography.h2Dark} mb-3`}>
              Specialized AI Agents for Customer Engagement and Operations
            </h2>
            <p className="text-sm sm:text-base text-purple-100/85 leading-relaxed">
              The exact Evitar-powered functionality available through iFLOW must be confirmed
              before publication and follows approved partnership attribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPECIALIZED_AGENTS.map((agent) => (
              <div
                key={agent.num}
                className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2.5">
                  <span className="text-[11px] font-mono font-bold text-fuchsia-300 block">
                    {agent.num}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">{agent.title}</h3>
                  <p className="text-xs sm:text-sm text-purple-100/80 leading-relaxed">
                    {agent.desc}
                  </p>
                </div>

                <p className="text-[11px] font-mono font-semibold text-fuchsia-300 pt-3 border-t border-white/10 leading-relaxed">
                  {agent.flow}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 5: HOW IT WORKS (Controlled Workflow Input -> Outcome)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="voice-how-it-works"
        aria-labelledby="voice-how-it-works-heading"
        className={SOLUTION_THEME.layout.sectionLight}
      >
        <div className={SOLUTION_THEME.layout.container}>
          <div className="max-w-3xl mb-12">
            <span className={`${SOLUTION_THEME.typography.eyebrowLight} mb-4`}>
              HOW IT WORKS
            </span>
            <h2
              id="voice-how-it-works-heading"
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

          <div className="pt-8 border-t border-purple-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {VOICE_WORKFLOW_STEPS.map((step, idx) => (
              <div key={step.num} className="relative flex items-start justify-between gap-2">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono font-bold text-[#9a3f91] block">
                    {step.num}
                  </span>
                  <h3 className="text-sm font-bold text-[#0a1f44] leading-snug">{step.title}</h3>
                </div>
                {idx < VOICE_WORKFLOW_STEPS.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-[#623f99] shrink-0 mt-5 hidden lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 6: BUSINESS BENEFITS
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="voice-benefits"
        aria-labelledby="voice-benefits-heading"
        className={SOLUTION_THEME.layout.sectionDark}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 bottom-10 w-96 h-96 rounded-full bg-[#7c3aed]/20 blur-[140px]"
        />
        <div className={`${SOLUTION_THEME.layout.container} relative z-10`}>
          <div className="max-w-2xl mb-12">
            <span className={`${SOLUTION_THEME.typography.eyebrowDark} mb-4`}>
              BUSINESS BENEFITS
            </span>
            <h2 id="voice-benefits-heading" className={SOLUTION_THEME.typography.h2Dark}>
              Built for practical financial-services outcomes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {VOICE_BENEFITS.map((item) => (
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
          SECTION 7: ENTERPRISE DEPLOYMENT CTA
          ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="contact"
        aria-labelledby="voice-cta-heading"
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

          <h2 id="voice-cta-heading" className={SOLUTION_THEME.typography.h2Dark}>
            Scale Customer Engagement with{" "}
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-transparent">
              iFLOW AI Voice Calling
            </span>
          </h2>

          <p className={SOLUTION_THEME.typography.subtitleDark}>
            Deploy multilingual conversational voice agents integrated with collection follow-ups,
            onboarding journeys, and live human handoffs.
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
