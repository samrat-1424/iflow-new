import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchSolution } from "@/services/solutionsService";
import AiSuiteSubpageView from "@/components/sections/AiSuiteSubpageView";
import {
  AI_SUITE_SLUGS,
  AI_SUITE_SUBPAGES,
  getAiSuiteModelSlug,
} from "@/utils/aiSuiteSubpages";

interface AiSuiteModelPageProps {
  params: Promise<{ model: string }>;
}

export const dynamicParams = true;
export const revalidate = 60;

export async function generateStaticParams() {
  return AI_SUITE_SLUGS.map((model) => ({ model }));
}

export async function generateMetadata({
  params,
}: AiSuiteModelPageProps): Promise<Metadata> {
  const { model } = await params;
  const meta = AI_SUITE_SUBPAGES[model];
  if (!meta) {
    return { title: "Not Found" };
  }
  return {
    title: `${meta.title} | iFLOW`,
    alternates: {
      canonical: `/solutions/ai-intelligent-suite/${meta.slug}`,
    },
  };
}

export default async function AiSuiteModelPage({ params }: AiSuiteModelPageProps) {
  const { model } = await params;
  const meta = AI_SUITE_SUBPAGES[model];
  if (!meta) return notFound();

  let strapiName: string | undefined;
  try {
    const suiteSolution = await fetchSolution("ai-intelligent-suite");
    const sections: any[] = suiteSolution?.sections || [];
    const modelsSection = sections.find(
      (s) =>
        s?.__component === "solution.partnership-models-section" ||
        (Array.isArray(s?.models) && s.models.length > 0)
    );
    const models: any[] = modelsSection?.models || [];
    const matchedModel = models.find(
      (m) => getAiSuiteModelSlug(m?.name) === meta.slug
    );
    strapiName = matchedModel?.name;
  } catch {
    strapiName = undefined;
  }

  return <AiSuiteSubpageView meta={meta} strapiName={strapiName} />;
}
