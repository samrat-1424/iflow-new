export type SocialPlatform = "linkedin";

export type SocialMediaType = "TEXT" | "IMAGE" | "VIDEO" | "ARTICLE" | "EMBED";

export interface SocialPost {
  id: string;
  platform: SocialPlatform;
  caption: string;
  publishedAt: string;
  permalink: string;
  mediaType: SocialMediaType;
  mediaUrl?: string;
  thumbnailUrl?: string;
  embedUrl?: string;
}

export type SocialFeedSource = "api" | "embed" | "unconfigured" | "error";

export type SocialFeedErrorCode =
  | "missing_credentials"
  | "token_expired"
  | "rate_limited"
  | "api_error";

export interface SocialFeedResult {
  posts: SocialPost[];
  source: SocialFeedSource;
  errorCode?: SocialFeedErrorCode;
}
