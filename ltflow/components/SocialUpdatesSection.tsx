import { FaLinkedinIn } from "react-icons/fa";
import { SocialFeedResult } from "@/utils/SocialPost";
import LinkedInPostCard from "@/components/LinkedInPostCard";

const IFLOW_LINKEDIN_URL = "https://www.linkedin.com/company/lflow/";

interface SocialUpdatesSectionProps {
  linkedInResult: SocialFeedResult;
}

export default function SocialUpdatesSection({
  linkedInResult,
}: SocialUpdatesSectionProps) {
  const { posts } = linkedInResult;

  return (
    <section
      aria-labelledby="latest-social-updates-heading"
      className="w-full py-14 bg-slate-50/70 border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#7c3aed] mb-2">
            Social Feed
          </p>
          <h2
            id="latest-social-updates-heading"
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3"
          >
            Latest Social{" "}
            <span className="text-[#9a3f91]">Updates</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Stay connected with iFLOW and discover our latest updates,
            innovations and insights.
          </p>
        </div>

        {/* LinkedIn Platform Block */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <span className="h-11 w-11 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center shadow-sm shrink-0">
                <FaLinkedinIn className="text-lg" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  LinkedIn Updates
                </h3>
                <p className="text-sm text-slate-500">
                  Official updates from iFLOW on LinkedIn
                </p>
              </div>
            </div>

            <a
              href={IFLOW_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A66C2] hover:bg-[#004182] text-white text-sm font-semibold transition-colors shadow-xs w-fit"
            >
              <FaLinkedinIn className="text-sm" />
              <span>Follow on LinkedIn</span>
            </a>
          </div>

          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {posts.map((post) => (
                <LinkedInPostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-8 text-center">
              <div className="h-12 w-12 rounded-xl bg-[#0A66C2]/10 text-[#0A66C2] flex items-center justify-center mx-auto mb-4">
                <FaLinkedinIn className="text-xl" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">
                Connect with iFLOW on LinkedIn
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
                Live posts will appear here automatically once LinkedIn API
                credentials or official post embeds are configured.
              </p>
              <a
                href={IFLOW_LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#623f99] hover:bg-[#581c87] text-white text-sm font-semibold transition-colors"
              >
                <FaLinkedinIn className="text-sm" />
                <span>Visit iFLOW on LinkedIn</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
