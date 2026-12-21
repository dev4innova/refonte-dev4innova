/*
 * The technologies DEV4INNOVA builds with: those of this very platform (apps/web, apps/api)
 * and the AI providers its gateway supports. Product names, not translated.
 */
const STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Redis",
  "Docker",
  "OpenAI",
  "Anthropic Claude",
  "Google Gemini",
  "Playwright",
] as const;

/**
 * Endless band of the technology stack (CSS animation, two identical runs). Slows down on
 * hover; still under reduced motion. Decorative duplicate hidden from assistive technologies.
 */
export function TechMarquee({ label }: { label: string }) {
  return (
    <section aria-label={label} className="border-y border-border bg-card py-6">
      <p className="mx-auto mb-4 w-full max-w-site px-gutter font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
        {label}
      </p>
      <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track flex w-max">
          {[0, 1].map((run) => (
            <ul
              key={run}
              aria-hidden={run === 1 ? true : undefined}
              className="flex shrink-0 list-none items-center gap-3 p-0 pr-3"
            >
              {STACK.map((name) => (
                <li
                  key={name}
                  className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 font-mono text-sm whitespace-nowrap text-foreground"
                >
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
