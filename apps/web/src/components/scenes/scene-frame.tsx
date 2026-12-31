import type * as React from "react";

import { cn } from "@/lib/utils";

export type SceneFrameProps = {
  /** Mono label in the title bar (e.g. "workflow · devis-entrants"). */
  title: string;
  /** Caption pinned in the corner: what the viewer looks at (illustration, mock-up). */
  badge: string;
  className?: string;
  children: React.ReactNode;
};

/**
 * Window of a motion-design scene (doc 10): a dark elevated pane with a title bar, its loop
 * timeline set by CSS (`.scene`, src/app/globals.css). Scenes are decorative illustrations of
 * a pillar: hidden from assistive technologies, the text next to them says the same thing.
 * Their animations run only while `data-playing` is set on an ancestor (PlayInView, PillarStage).
 */
export function SceneFrame({ title, badge, className, children }: SceneFrameProps) {
  return (
    <div
      aria-hidden="true"
      data-slot="scene"
      className={cn(
        "scene relative flex w-full min-w-0 flex-col overflow-hidden rounded-[1.25rem] border border-white/10 bg-inverse-elevated/80 shadow-2xl backdrop-blur",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-primary" />
          <span className="size-2.5 rounded-full bg-inverse-border" />
          <span className="size-2.5 rounded-full bg-inverse-border" />
        </span>
        <span className="truncate font-mono text-[11px] tracking-wide text-inverse-muted-foreground">{title}</span>
        <span className="ml-auto shrink-0 rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] tracking-wider text-inverse-muted-foreground uppercase">
          {badge}
        </span>
      </div>
      <div className="relative min-w-0 flex-1 p-4 sm:p-6">{children}</div>
    </div>
  );
}
