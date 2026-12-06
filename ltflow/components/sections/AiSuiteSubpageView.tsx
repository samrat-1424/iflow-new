"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AiSuiteSubpageMeta } from "@/utils/aiSuiteSubpages";
import AiCreditScoreView from "@/components/sections/AiCreditScoreView";
import AgenticAiSolutionsView from "@/components/sections/AgenticAiSolutionsView";
import AiVoiceCallingView from "@/components/sections/AiVoiceCallingView";
import GenerativeAiView from "@/components/sections/GenerativeAiView";

interface AiSuiteSubpageViewProps {
  meta: AiSuiteSubpageMeta;
  strapiName?: string;
}

export default function AiSuiteSubpageView({
  meta,
  strapiName,
}: AiSuiteSubpageViewProps) {
  if (meta.slug === "ai-credit-score") {
    return <AiCreditScoreView />;
  }
  if (meta.slug === "agentic-ai-solutions") {
    return <AgenticAiSolutionsView />;
  }
  if (meta.slug === "ai-voice-calling") {
    return <AiVoiceCallingView />;
  }
  if (meta.slug === "generative-ai") {
    return <GenerativeAiView />;
  }

  const title = strapiName?.trim() || meta.title;

  return (
    <div
      className="min-h-screen bg-white text-[#0a1f44]"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      <section className="pt-28 pb-16 px-6 sm:px-8 lg:px-16 bg-gradient-to-br from-[#3B1259] via-[#501c78] to-[#2d0b47] text-white">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/solutions/ai-intelligent-suite"
            className="inline-flex items-center gap-2 text-xs font-semibold text-purple-200 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to AI Intelligent Suite</span>
          </Link>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {title}
          </h1>
        </div>
      </section>

      <main className="py-20 px-6 sm:px-8 lg:px-16 max-w-7xl mx-auto" />
    </div>
  );
}
