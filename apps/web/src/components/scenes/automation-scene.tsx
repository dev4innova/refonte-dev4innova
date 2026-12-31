import { SceneFrame } from "./scene-frame";

export type AutomationSceneLabels = {
  title: string;
  badge: string;
  agent: string;
  inputs: [string, string, string];
  outputs: [string, string, string];
  /** Log lines, in the order they appear. */
  log: [string, string, string, string];
};

const ROWS = [44, 120, 196] as const;
const INPUT_PATHS = ROWS.map((y) => `M132 ${y} C 178 ${y}, 176 120, 206 120`);
const OUTPUT_PATHS = ROWS.map((y) => `M274 120 C 304 120, 302 ${y}, 348 ${y}`);

/**
 * Pillar I scene: requests come in (e-mail, form, document), an AI agent routes them, and the
 * business tools are updated while a log tells the story. Illustration, not a product.
 */
export function AutomationScene({ labels }: { labels: AutomationSceneLabels }) {
  return (
    <SceneFrame title={labels.title} badge={labels.badge}>
      <svg viewBox="0 0 480 240" className="h-auto w-full" fill="none">
        {[...INPUT_PATHS, ...OUTPUT_PATHS].map((d, index) => (
          <g key={d}>
            <path d={d} pathLength={1} className="scene-wire" data-fx="draw" data-at={0.2 + (index % 3) * 0.15} />
            <path
              d={d}
              pathLength={100}
              className="scene-packet"
              style={{ ["--d" as string]: `${(index < 3 ? 1.4 : 3.4) + (index % 3) * 0.35}s` }}
            />
          </g>
        ))}

        {labels.inputs.map((label, index) => (
          <g key={label} data-fx="pop" data-at={0.1 + index * 0.12}>
            <rect x="12" y={ROWS[index]! - 16} width="120" height="32" rx="9" className="scene-node" />
            <circle cx="28" cy={ROWS[index]} r="3.5" className="scene-dot" />
            <text x="40" y={ROWS[index]! + 4} className="scene-label">
              {label}
            </text>
          </g>
        ))}

        <g data-fx="pop" data-at={0.5}>
          <circle cx="240" cy="120" r="46" className="scene-pulse scene-ring" />
          <circle cx="240" cy="120" r="46" className="scene-pulse scene-ring" style={{ animationDelay: "1.2s" }} />
          <circle cx="240" cy="120" r="34" className="scene-core" />
          <text x="240" y="124" textAnchor="middle" className="scene-label scene-label-strong">
            {labels.agent}
          </text>
        </g>

        {labels.outputs.map((label, index) => (
          <g key={label} data-fx="pop" data-at={0.7 + index * 0.12}>
            <rect x="348" y={ROWS[index]! - 16} width="120" height="32" rx="9" className="scene-node" />
            <text x="362" y={ROWS[index]! + 4} className="scene-label">
              {label}
            </text>
            <path
              d={`M446 ${ROWS[index]! - 1} l4 4 l8 -8`}
              pathLength={1}
              className="scene-check"
              data-fx="draw"
              data-at={4.2 + index * 0.45}
            />
          </g>
        ))}
      </svg>

      <ol className="mt-4 flex list-none flex-col gap-1.5 rounded-xl border border-white/10 bg-inverse-deep/70 p-4 font-mono text-[11px] leading-relaxed sm:text-xs">
        {labels.log.map((line, index) => (
          <li
            key={line}
            data-fx="type"
            data-at={1.6 + index * 1.05}
            className={index >= 2 ? "text-inverse-foreground" : "text-inverse-muted-foreground"}
          >
            <span className="text-primary-on-inverse">{index >= 2 ? "✓" : "›"}</span> {line}
          </li>
        ))}
      </ol>
    </SceneFrame>
  );
}
