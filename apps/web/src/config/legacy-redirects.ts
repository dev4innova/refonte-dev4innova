/*
 * Former solution pages (before the three pillars of 20/12/2026), redirected to the closest
 * offering. Dependency-free: next.config.ts imports it.
 */
export const LEGACY_SOLUTION_REDIRECTS = {
  "ai-assistants": "customer-service",
  "document-automation": "document-management",
  "data-intelligence": "ai-consulting",
  "generative-content": "generative-ai-productivity",
  "ai-integration": "business-process-automation",
} as const;
