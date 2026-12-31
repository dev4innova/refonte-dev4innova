import { SceneFrame } from "./scene-frame";

export type SaasSceneLabels = {
  title: string;
  badge: string;
  /** Navigation of the mock-up (e.g. sales, stock, documents). */
  nav: [string, string, string];
  chart: string;
  documents: string;
  /** Tags the AI assigns to incoming documents. */
  tags: [string, string, string];
};

/* Relative bar heights of the mock-up chart: shapes, not figures (no axis, no values). */
const BARS = [38, 52, 46, 64, 58, 76, 70, 88] as const;

/**
 * Pillar II scene: a business application assembling itself, a chart and a document inbox
 * sorted by the AI. A design mock-up of products in development (badge), not a capture.
 */
export function SaasScene({ labels }: { labels: SaasSceneLabels }) {
  return (
    <SceneFrame title={labels.title} badge={labels.badge}>
      <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 sm:grid-cols-[7rem_minmax(0,1fr)]">
        <ul className="flex list-none flex-col gap-2 p-0">
          {labels.nav.map((item, index) => (
            <li
              key={item}
              data-at={0.15 + index * 0.1}
              className={
                index === 0
                  ? "rounded-lg bg-primary/20 px-2.5 py-2 text-[11px] font-medium text-inverse-foreground"
                  : "rounded-lg px-2.5 py-2 text-[11px] text-inverse-muted-foreground"
              }
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="flex min-w-0 flex-col gap-4">
          <div className="grid grid-cols-3 gap-2.5">
            {[0, 1, 2].map((tile) => (
              <div key={tile} data-at={0.4 + tile * 0.12} className="rounded-xl border border-white/10 bg-inverse-deep/60 p-3">
                <div className="h-1.5 w-1/2 rounded-full bg-inverse-border" />
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-inverse-border">
                  <div
                    data-fx="grow-x"
                    data-at={1 + tile * 0.25}
                    className="h-full origin-left rounded-full bg-primary"
                    style={{ width: `${[72, 54, 86][tile]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div data-at={0.8} className="rounded-xl border border-white/10 bg-inverse-deep/60 p-3">
            <p className="text-[11px] text-inverse-muted-foreground">{labels.chart}</p>
            <div className="mt-3 flex h-20 items-end gap-1.5 sm:h-24">
              {BARS.map((height, index) => (
                <div
                  key={index}
                  data-fx="grow-y"
                  data-at={1.3 + index * 0.12}
                  className={
                    index === BARS.length - 1
                      ? "flex-1 origin-bottom rounded-t-md bg-primary"
                      : "flex-1 origin-bottom rounded-t-md bg-inverse-foreground/25"
                  }
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>

          <div data-at={2.6} className="relative overflow-hidden rounded-xl border border-white/10 bg-inverse-deep/60 p-3">
            <p className="text-[11px] text-inverse-muted-foreground">{labels.documents}</p>
            <ul className="mt-2 flex list-none flex-col gap-2 p-0">
              {labels.tags.map((tag, index) => (
                <li key={tag} data-at={3 + index * 0.6} className="flex items-center gap-3">
                  <span className="h-6 w-5 shrink-0 rounded-[3px] border border-white/15 bg-inverse-elevated" />
                  <span className="h-1.5 flex-1 rounded-full bg-inverse-border" />
                  <span
                    data-fx="pop"
                    data-at={3.5 + index * 0.6}
                    className="rounded-full border border-primary/50 bg-primary/15 px-2 py-0.5 font-mono text-[10px] text-inverse-foreground"
                  >
                    {tag}
                  </span>
                </li>
              ))}
            </ul>
            <span className="scene-scan pointer-events-none absolute inset-x-0 top-0 h-10" />
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}
