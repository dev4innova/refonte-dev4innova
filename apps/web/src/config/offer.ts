import {
  Bot,
  Boxes,
  BrainCircuit,
  Compass,
  FileStack,
  GraduationCap,
  Hammer,
  type LucideIcon,
  Rocket,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
  Workflow,
} from "lucide-react";

/*
 * The offer in three pillars (decision of 20/12/2026): structure in code, texts in
 * messages/{fr,en}.json (Solutions.pillars.<pillar>, Solutions.items.<slug>).
 * Services, articles, projects and pages come from the CMS (EPIC 06).
 */
export const PILLARS = [
  { key: "ai-solutions", numeral: "I", icon: BrainCircuit, status: "available" },
  { key: "saas", numeral: "II", icon: Boxes, status: "in-development" },
  { key: "academy", numeral: "III", icon: GraduationCap, status: "available" },
] as const satisfies readonly {
  key: string;
  numeral: string;
  icon: LucideIcon;
  status: "available" | "in-development";
}[];

export type PillarKey = (typeof PILLARS)[number]["key"];

/** Each offering belongs to a pillar; `illustration` names its drawing (illustrations/solutions). */
export const SOLUTIONS = [
  { slug: "business-process-automation", pillar: "ai-solutions", icon: Workflow, illustration: "ai-integration" },
  { slug: "customer-service", pillar: "ai-solutions", icon: Bot, illustration: "ai-assistants" },
  { slug: "ai-consulting", pillar: "ai-solutions", icon: Compass, illustration: "data-intelligence" },
  { slug: "retail-management", pillar: "saas", icon: Store, illustration: "retail" },
  { slug: "document-management", pillar: "saas", icon: FileStack, illustration: "document-automation" },
  { slug: "ai-for-executives", pillar: "academy", icon: Users, illustration: "executives" },
  { slug: "generative-ai-productivity", pillar: "academy", icon: Sparkles, illustration: "generative-content" },
] as const satisfies readonly {
  slug: string;
  pillar: PillarKey;
  icon: LucideIcon;
  illustration: string;
}[];

export type SolutionSlug = (typeof SOLUTIONS)[number]["slug"];
export type SolutionIllustrationKey = (typeof SOLUTIONS)[number]["illustration"];

export function isSolutionSlug(value: string): value is SolutionSlug {
  return SOLUTIONS.some((s) => s.slug === value);
}

export function pillarOf(slug: SolutionSlug) {
  const solution = SOLUTIONS.find((s) => s.slug === slug)!;
  return PILLARS.find((p) => p.key === solution.pillar)!;
}

export function solutionsOf(pillar: PillarKey) {
  return SOLUTIONS.filter((s) => s.pillar === pillar);
}

// Former solution slugs and where they now lead: src/config/legacy-redirects.ts.
export { LEGACY_SOLUTION_REDIRECTS } from "./legacy-redirects";

/** Icons an editor can pick for a service (CMS attribute `icon`). */
export const CONTENT_ICONS = {
  compass: Compass,
  hammer: Hammer,
  rocket: Rocket,
  "graduation-cap": GraduationCap,
  "server-cog": ServerCog,
  bot: Bot,
  sparkles: Sparkles,
  "brain-circuit": BrainCircuit,
  "shield-check": ShieldCheck,
  users: Users,
} as const satisfies Record<string, LucideIcon>;

export type ContentIconName = keyof typeof CONTENT_ICONS;

export function contentIcon(name: string | undefined): LucideIcon {
  return (name && name in CONTENT_ICONS ? CONTENT_ICONS[name as ContentIconName] : Sparkles);
}
