export type Platform =
  | "tiktok"
  | "instagram"
  | "linkedin"
  | "x"
  | "xiaohongshu"
  | "facebook"
  | "youtube";

export type ContentStatus = "draft" | "approved" | "published";

export type ProjectStatus = "active" | "paused" | "completed" | "archived";

export interface LocalizedText {
  text: string;
  charCount: number;
}

export interface ContentItem {
  id: string;
  platform: Platform;
  type: "post" | "story" | "reel" | "video" | "article";
  status: ContentStatus;
  en: LocalizedText;
  cn: LocalizedText;
  image?: string;
  pillar?: string;
  notes?: string;
  videoProposal?: string;
  imageProposal?: string;
}

export interface BrandColors {
  primary: string;
  secondary: string;
  accent: string;
}

export interface Brand {
  name: string;
  tagline: string;
  colors: BrandColors;
  voice: string[];
}

export interface StrategyAudience {
  segment: string;
  description: string;
  platforms: Platform[];
}

export interface Strategy {
  summary: string;
  audiences: StrategyAudience[];
  positioning: string;
  channels: string[];
  doc?: string;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  status: ProjectStatus;
  created: string;
  updated?: string;
  brand: Brand;
  content: ContentItem[];
  strategy: Strategy;
}

export interface ProjectSummary {
  id: string;
  name: string;
  client: string;
  status: ProjectStatus;
  contentCount: number;
  updated: string;
  brand: Brand;
}
