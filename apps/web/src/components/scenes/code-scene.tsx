import { SceneFrame } from "./scene-frame";

export type CodeSceneLabels = {
  title: string;
  badge: string;
  /** Pipeline checks shown once the code is written (lint, tests, deployment). */
  checks: [string, string, string];
};

type Token = [kind: "k" | "f" | "s" | "t" | "p" | "c", text: string];

/*
 * The snippet: an endpoint in the style of this platform's API (FastAPI, organization-scoped
 * query). Code is not translated, like product names.
 */
const CODE: Token[][] = [
  [["k", "@router"], ["p", ".post("], ["s", '"/requests"'], ["p", ")"]],
  [["k", "async def "], ["f", "route_request"], ["p", "("]],
  [["p", "    payload: "], ["t", "RequestIn"], ["p", ", org: "], ["t", "OrgContext"]],
  [["p", ") -> "], ["t", "RequestOut"], ["p", ":"]],
  [["p", "    intent = "], ["k", "await "], ["f", "agent.classify"], ["p", "(payload.text)"]],
  [["p", "    record = "], ["k", "await "], ["f", "crm.create"], ["p", "(org.id, intent)"]],
  [["k", "    return "], ["t", "RequestOut"], ["p", ".from_record(record)"]],
];

const COLORS: Record<Token[0], string> = {
  k: "text-primary-on-inverse",
  f: "text-inverse-foreground",
  s: "text-inverse-foreground/80",
  t: "text-inverse-foreground",
  p: "text-inverse-muted-foreground",
  c: "text-inverse-muted-foreground",
};

/** Engineering scene: production code typed line by line, then the pipeline goes green. */
export function CodeScene({ labels }: { labels: CodeSceneLabels }) {
  return (
    <SceneFrame title={labels.title} badge={labels.badge}>
      <pre className="overflow-hidden font-mono text-[11px] leading-6 sm:text-[13px]">
        {CODE.map((line, index) => (
          <span key={index} className="flex gap-4">
            <span className="w-4 shrink-0 text-right text-inverse-border select-none">{index + 1}</span>
            <span data-fx="type" data-at={0.3 + index * 0.55} className="whitespace-pre">
              {line.map(([kind, text], part) => (
                <span key={part} className={COLORS[kind]}>
                  {text}
                </span>
              ))}
            </span>
          </span>
        ))}
        <span className="scene-caret ml-8 inline-block h-4 w-2 translate-y-0.5 bg-primary" />
      </pre>
      <ul className="mt-5 flex list-none flex-wrap gap-2 p-0">
        {labels.checks.map((check, index) => (
          <li
            key={check}
            data-fx="pop"
            data-at={4.6 + index * 0.55}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-inverse-deep/70 px-3 py-1.5 font-mono text-[11px] text-inverse-foreground"
          >
            <span className="size-1.5 rounded-full bg-primary" />
            {check}
          </li>
        ))}
      </ul>
    </SceneFrame>
  );
}
