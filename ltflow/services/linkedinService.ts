import { SocialFeedResult, SocialMediaType, SocialPost } from "@/utils/SocialPost";

const LINKEDIN_API_BASE = "https://api.linkedin.com/rest";
const DEFAULT_API_VERSION = "202606";
const CACHE_TTL_MS = 15 * 60 * 1000;
const STALE_FALLBACK_TTL_MS = 24 * 60 * 60 * 1000;
const RATE_LIMIT_COOLDOWN_MS = 5 * 60 * 1000;
const MAX_POSTS = 3;

interface CacheEntry {
  result: SocialFeedResult;
  fetchedAt: number;
}

interface LinkedInRawPost {
  id?: string;
  commentary?: string;
  publishedAt?: number;
  createdAt?: number;
  lastModifiedAt?: number;
  visibility?: string;
  lifecycleState?: string;
  content?: {
    media?: {
      id?: string;
      title?: string;
    };
    multiImage?: {
      images?: Array<{ id?: string }>;
    };
    article?: {
      source?: string;
      thumbnail?: string;
      title?: string;
      description?: string;
    };
  };
}

let cachedFeed: CacheEntry | null = null;
let rateLimitedUntil = 0;

function normalizeOrganizationUrn(rawOrgId: string): string | null {
  const trimmed = rawOrgId.trim();
  if (!trimmed) return null;
  if (/^urn:li:organization:\d+$/.test(trimmed)) return trimmed;
  if (/^\d+$/.test(trimmed)) return `urn:li:organization:${trimmed}`;
  return null;
}

function unescapeLinkedInText(text: string): string {
  return text.replace(/\\([\\@_\[\]{}()<>#*|~])/g, "$1").trim();
}

function isSafeHttpsUrl(value: unknown): value is string {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function getLinkedInHeaders(token: string): Record<string, string> {
  return {
    Authorization: `Bearer ${token}`,
    "Linkedin-Version": process.env.LINKEDIN_API_VERSION?.trim() || DEFAULT_API_VERSION,
    "X-Restli-Protocol-Version": "2.0.0",
  };
}

async function resolveImageDownloadUrl(
  imageUrn: string,
  headers: Record<string, string>
): Promise<string | undefined> {
  try {
    const res = await fetch(
      `${LINKEDIN_API_BASE}/images/${encodeURIComponent(imageUrn)}`,
      { headers, next: { revalidate: 600 } }
    );
    if (!res.ok) return undefined;
    const data = (await res.json()) as {
      downloadUrl?: string;
      downloadUrlExpiresAt?: number;
    };
    if (!isSafeHttpsUrl(data.downloadUrl)) return undefined;
    if (
      typeof data.downloadUrlExpiresAt === "number" &&
      data.downloadUrlExpiresAt <= Date.now()
    ) {
      return undefined;
    }
    return data.downloadUrl;
  } catch {
    return undefined;
  }
}

async function resolveVideoThumbnailUrl(
  videoUrn: string,
  headers: Record<string, string>
): Promise<string | undefined> {
  try {
    const res = await fetch(
      `${LINKEDIN_API_BASE}/videos/${encodeURIComponent(videoUrn)}`,
      { headers, next: { revalidate: 600 } }
    );
    if (!res.ok) return undefined;
    const data = (await res.json()) as {
      status?: string;
      thumbnail?: string;
    };
    if (data.status && data.status !== "AVAILABLE") return undefined;
    return isSafeHttpsUrl(data.thumbnail) ? data.thumbnail : undefined;
  } catch {
    return undefined;
  }
}

async function mapLinkedInPost(
  raw: LinkedInRawPost,
  headers: Record<string, string>
): Promise<SocialPost | null> {
  const id = raw.id?.trim();
  if (!id) return null;

  const timestampMs = raw.publishedAt ?? raw.createdAt ?? raw.lastModifiedAt;
  if (!timestampMs) return null;

  const caption = raw.commentary ? unescapeLinkedInText(raw.commentary) : "";
  const safePathId = /^urn:li:[a-zA-Z]+:\d+$/.test(id) ? id : encodeURIComponent(id);
  const permalink = `https://www.linkedin.com/feed/update/${safePathId}/`;

  let mediaType: SocialMediaType = "TEXT";
  let thumbnailUrl: string | undefined;

  const primaryMediaId = raw.content?.media?.id;
  const multiImageId = raw.content?.multiImage?.images?.[0]?.id;
  const articleThumb = raw.content?.article?.thumbnail;

  if (primaryMediaId?.startsWith("urn:li:video:")) {
    mediaType = "VIDEO";
    thumbnailUrl = await resolveVideoThumbnailUrl(primaryMediaId, headers);
  } else if (primaryMediaId?.startsWith("urn:li:image:")) {
    mediaType = "IMAGE";
    thumbnailUrl = await resolveImageDownloadUrl(primaryMediaId, headers);
  } else if (multiImageId?.startsWith("urn:li:image:")) {
    mediaType = "IMAGE";
    thumbnailUrl = await resolveImageDownloadUrl(multiImageId, headers);
  } else if (raw.content?.article) {
    mediaType = "ARTICLE";
    if (articleThumb?.startsWith("urn:li:image:")) {
      thumbnailUrl = await resolveImageDownloadUrl(articleThumb, headers);
    } else if (isSafeHttpsUrl(articleThumb)) {
      thumbnailUrl = articleThumb;
    }
  }

  return {
    id,
    platform: "linkedin",
    caption,
    publishedAt: new Date(timestampMs).toISOString(),
    permalink,
    mediaType,
    thumbnailUrl,
  };
}

/**
 * Parses comma-separated official LinkedIn post URNs or embed/feed URLs
 * into validated official embed cards when API credentials are unavailable.
 */
export function parseLinkedInEmbedFallback(
  rawList = process.env.LINKEDIN_EMBED_URLS || ""
): SocialPost[] {
  if (!rawList.trim()) return [];

  const posts: SocialPost[] = [];
  const entries = rawList
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  for (const entry of entries) {
    if (posts.length >= MAX_POSTS) break;

    let urn: string | null = null;
    const directUrnMatch = entry.match(/^urn:li:(share|ugcPost|activity):\d+$/);
    if (directUrnMatch) {
      urn = entry;
    } else {
      try {
        const parsed = new URL(entry);
        const host = parsed.hostname.toLowerCase();
        if (parsed.protocol === "https:" && (host === "linkedin.com" || host === "www.linkedin.com")) {
          const urlUrnMatch = parsed.pathname.match(/urn:li:(share|ugcPost|activity):\d+/);
          if (urlUrnMatch) {
            urn = urlUrnMatch[0];
          }
        }
      } catch {
        urn = null;
      }
    }

    if (!urn) continue;

    posts.push({
      id: urn,
      platform: "linkedin",
      caption: "",
      publishedAt: "",
      permalink: `https://www.linkedin.com/feed/update/${urn}/`,
      mediaType: "EMBED",
      embedUrl: `https://www.linkedin.com/embed/feed/update/${urn}`,
    });
  }

  return posts;
}

function getFallbackOrStale(
  errorCode: SocialFeedResult["errorCode"],
  source: SocialFeedResult["source"]
): SocialFeedResult {
  if (
    cachedFeed &&
    cachedFeed.result.posts.length > 0 &&
    Date.now() - cachedFeed.fetchedAt < STALE_FALLBACK_TTL_MS
  ) {
    return cachedFeed.result;
  }

  const embedPosts = parseLinkedInEmbedFallback();
  if (embedPosts.length > 0) {
    return { posts: embedPosts, source: "embed", errorCode };
  }

  return { posts: [], source, errorCode };
}

export async function getLinkedInPosts(): Promise<SocialFeedResult> {
  const now = Date.now();
  if (cachedFeed && now - cachedFeed.fetchedAt < CACHE_TTL_MS) {
    return cachedFeed.result;
  }

  const orgUrn = normalizeOrganizationUrn(
    process.env.LINKEDIN_ORGANIZATION_ID || ""
  );
  const accessToken = (process.env.LINKEDIN_ACCESS_TOKEN || "").trim();

  if (!orgUrn || !accessToken) {
    return getFallbackOrStale("missing_credentials", "unconfigured");
  }

  if (now < rateLimitedUntil) {
    return getFallbackOrStale("rate_limited", "error");
  }

  const headers = getLinkedInHeaders(accessToken);
  const endpoint = `${LINKEDIN_API_BASE}/posts?author=${encodeURIComponent(
    orgUrn
  )}&q=author&count=6&sortBy=LAST_MODIFIED`;

  try {
    const response = await fetch(endpoint, {
      headers,
      next: { revalidate: 900 },
    });

    if (response.status === 401 || response.status === 403) {
      console.error(`LinkedIn API auth error (${response.status}). Check token/scopes.`);
      return getFallbackOrStale("token_expired", "error");
    }

    if (response.status === 429) {
      const retryHeader = Number(response.headers.get("retry-after"));
      const cooldownMs =
        Number.isFinite(retryHeader) && retryHeader > 0
          ? retryHeader * 1000
          : RATE_LIMIT_COOLDOWN_MS;
      rateLimitedUntil = Date.now() + cooldownMs;
      console.warn("LinkedIn API rate limit reached; serving cached/fallback data.");
      return getFallbackOrStale("rate_limited", "error");
    }

    if (!response.ok) {
      console.error(`LinkedIn API returned HTTP ${response.status}`);
      return getFallbackOrStale("api_error", "error");
    }

    const data = (await response.json()) as { elements?: LinkedInRawPost[] };
    const publicElements = (data.elements || [])
      .filter((item) => {
        const isPublished =
          !item.lifecycleState || item.lifecycleState === "PUBLISHED";
        const isPublic = !item.visibility || item.visibility === "PUBLIC";
        return isPublished && isPublic;
      })
      .sort((a, b) => {
        const timeA = a.publishedAt ?? a.createdAt ?? a.lastModifiedAt ?? 0;
        const timeB = b.publishedAt ?? b.createdAt ?? b.lastModifiedAt ?? 0;
        return timeB - timeA;
      })
      .slice(0, MAX_POSTS);

    const settled = await Promise.allSettled(
      publicElements.map((item) => mapLinkedInPost(item, headers))
    );

    const posts = settled
      .filter(
        (res): res is PromiseFulfilledResult<SocialPost | null> =>
          res.status === "fulfilled"
      )
      .map((res) => res.value)
      .filter((post): post is SocialPost => post !== null);

    const result: SocialFeedResult = { posts, source: "api" };
    cachedFeed = { result, fetchedAt: Date.now() };
    return result;
  } catch (err) {
    console.error("Failed to fetch LinkedIn posts:", err instanceof Error ? err.message : err);
    return getFallbackOrStale("api_error", "error");
  }
}
