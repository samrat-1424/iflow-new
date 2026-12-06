export interface AiSuiteSubpageMeta {
  slug: string;
  title: string;
}

export const AI_SUITE_SUBPAGES: Record<string, AiSuiteSubpageMeta> = {
  "ai-credit-score": {
    slug: "ai-credit-score",
    title: "AI Credit Score",
  },
  "agentic-ai-solutions": {
    slug: "agentic-ai-solutions",
    title: "Agentic AI Solutions",
  },
  "ai-voice-calling": {
    slug: "ai-voice-calling",
    title: "AI Voice Calling",
  },
  "generative-ai": {
    slug: "generative-ai",
    title: "Generative AI",
  },
};

export const AI_SUITE_SLUGS = Object.keys(AI_SUITE_SUBPAGES);

export function getAiSuiteModelSlug(name: string | null | undefined): string {
  const normalized = (name || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (normalized.includes("credit-score")) return "ai-credit-score";
  if (normalized.includes("agentic")) return "agentic-ai-solutions";
  if (normalized.includes("voice")) return "ai-voice-calling";
  if (normalized.includes("generative")) return "generative-ai";
  return normalized || "ai-credit-score";
}
