import { z } from "zod";

export const GenerationVersion = z.enum(["V1", "V2"]);
export const GenerationMigration = z.enum(["READY", "MIGRATING", "ROLLING_BACK", "REVIEW"]);
export const GenerationPreferences = z
  .object({
    headings: z.union([z.number().int().min(3).max(8), z.literal(12), z.literal(18)]),
    placement: z.enum(["spread", "beforeMain", "afterMain", "beforeAll", "afterAll"]).optional(),
    outlineInstructions: z.string().trim().max(600).optional(),
    research: z.boolean(),
    domainMode: z.enum(["ANY", "ALLOW", "EXCLUDE"]),
    domains: z.array(z.string().trim().min(1).max(253)).max(100),
    featured: z.boolean(),
    inline: z.number().int().min(0).max(18),
    style: z.string().max(200),
    guidance: z.string().max(600),
    aspect: z.enum(["SQUARE", "LANDSCAPE", "PORTRAIT"]),
    allowNoResearch: z.boolean(),
    allowNoImages: z.boolean(),
  })
  .strict();

export type GenerationPreferences = z.infer<typeof GenerationPreferences>;
export function generationDefaults(words?: number | null): GenerationPreferences {
  return {
    headings: !words ? 5 : words <= 700 ? 3 : words <= 1200 ? 5 : words <= 1600 ? 7 : 8,
    research: false,
    domainMode: "ANY",
    domains: [],
    featured: false,
    inline: 0,
    style: "",
    guidance: "",
    aspect: "LANDSCAPE",
    allowNoResearch: false,
    allowNoImages: false,
  };
}

export type Units = { posts: number; images: number; research: number };
export type GenerationAccess = {
  version: z.infer<typeof GenerationVersion>;
  revision: number;
  migration: z.infer<typeof GenerationMigration>;
  eligible: boolean;
  sections: boolean;
  manual: boolean;
  research: boolean;
  images: boolean;
  limits: Units;
  remaining: Units;
  held: Units;
  committed: number;
  resetAt: string;
};
export type GenerationSource = "dashboard" | "editor" | "upcoming" | "schedule";
export type GenerationJobSummary = {
  id: string;
  blogId: string;
  source: GenerationSource;
  title: string;
  stage: string;
  status:
    | "queued"
    | "running"
    | "paused"
    | "review"
    | "uncertain"
    | "complete"
    | "cancelled"
    | "blocked";
  reason?: string;
  units: Units;
  draft: boolean;
  articleId?: string;
  section: number;
  headings: number;
  warnings: string[];
};
export type GenerationQuote = {
  id: string;
  title: string;
  draft: boolean;
  units: Units;
  remaining: Units;
  replaces?: { blogId: string; name: string; at: string };
  expiresAt: string;
};
