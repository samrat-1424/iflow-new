"use client";

import { useState } from "react";
import { FaLinkedinIn, FaPlay } from "react-icons/fa";
import { SocialPost } from "@/utils/SocialPost";
import { formatBlogDisplayDate } from "@/utils/blogHelpers";

interface LinkedInPostCardProps {
  post: SocialPost;
}

const CAPTION_PREVIEW_LIMIT = 155;

export default function LinkedInPostCard({ post }: LinkedInPostCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (post.mediaType === "EMBED" && post.embedUrl) {
    return (
      <article className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-950/10 hover:border-purple-300 transition-all duration-300 flex flex-col h-full">
        <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <span className="h-8 w-8 rounded-lg bg-[#0A66C2]/10 text-[#0A66C2] flex items-center justify-center">
              <FaLinkedinIn className="text-sm" />
            </span>
            <span className="text-xs font-bold tracking-wider uppercase text-slate-700">
              iFLOW · LinkedIn
            </span>
          </div>
        </div>

        <div className="w-full bg-slate-50 flex-1 min-h-[380px]">
          <iframe
            src={post.embedUrl}
            title={`iFLOW LinkedIn post ${post.id}`}
            className="w-full h-[380px] border-0"
            loading="lazy"
            allowFullScreen
          />
        </div>

        <div className="px-5 py-4 border-t border-slate-100 mt-auto">
          <a
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#623f99] hover:text-[#7c3aed] transition-colors"
          >
            <span>View on LinkedIn</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>
    );
  }

  const imageSrc = !imgError ? post.thumbnailUrl || post.mediaUrl : undefined;
  const formattedDate = formatBlogDisplayDate(post.publishedAt);
  const hasLongCaption = post.caption.length > CAPTION_PREVIEW_LIMIT;
  const displayedCaption =
    expanded || !hasLongCaption
      ? post.caption
      : `${post.caption.slice(0, CAPTION_PREVIEW_LIMIT).trimEnd()}...`;

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-950/10 hover:border-purple-300 transition-all duration-300 flex flex-col h-full">
      {imageSrc && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
          <img
            src={imageSrc}
            alt="iFLOW LinkedIn post media"
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
          />
          {post.mediaType === "VIDEO" && (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[11px] font-semibold backdrop-blur-xs">
              <FaPlay className="text-[9px]" />
              Video
            </span>
          )}
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-8 w-8 rounded-lg bg-[#0A66C2]/10 text-[#0A66C2] flex items-center justify-center shrink-0">
              <FaLinkedinIn className="text-sm" />
            </span>
            <span className="text-xs font-bold tracking-wider uppercase text-[#0A66C2]">
              LinkedIn
            </span>
          </div>
          {formattedDate && (
            <time
              dateTime={post.publishedAt}
              className="text-xs font-semibold text-slate-400 tracking-wider uppercase"
            >
              {formattedDate}
            </time>
          )}
        </div>

        {post.caption ? (
          <div className="mb-5 flex-1">
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {displayedCaption}
            </p>
            {hasLongCaption && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-2 text-xs font-bold text-[#623f99] hover:text-[#7c3aed] transition-colors cursor-pointer"
              >
                {expanded ? "Show less" : "Read More"}
              </button>
            )}
          </div>
        ) : (
          <p className="text-sm text-slate-500 italic mb-5 flex-1">
            View full update on iFLOW&apos;s official LinkedIn page.
          </p>
        )}

        <div className="pt-4 border-t border-slate-100 mt-auto">
          <a
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#0A66C2]/8 text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <FaLinkedinIn className="text-xs" />
            <span>View on LinkedIn</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </article>
  );
}
