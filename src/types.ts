export const RELEASE_TYPES = [
  "demo",
  "browser",
  "early-private",
  "full",
] as const;

export const PLATFORMS = [
  "steam",
  "itch",
  "spawn",
  "vibe-coding",
  "web",
  "other",
] as const;

export type ReleaseType = (typeof RELEASE_TYPES)[number];
export type Platform = (typeof PLATFORMS)[number];

export type Game = {
  id: string;
  title: string;
  url: string;
  releaseType: ReleaseType;
  platform: Platform;
  genre: string;
  description: string;
  creatorName: string;
  creatorBio: string;
  creatorUrl: string;
  thumbnailUrl: string;
  sourceUrl: string;
  sourceLabel: string;
  spottedAt: string;
};

export type GamesFile = {
  updatedAt: string;
  isSampleData: boolean;
  games: Game[];
};

export const RELEASE_LABELS: Record<ReleaseType, string> = {
  demo: "Demo",
  browser: "Browser",
  "early-private": "Early / Private",
  full: "Full Release",
};

export const PLATFORM_LABELS: Record<Platform, string> = {
  steam: "Steam",
  itch: "itch.io",
  spawn: "Spawn",
  "vibe-coding": "Vibe-Coding",
  web: "Web",
  other: "Other",
};
