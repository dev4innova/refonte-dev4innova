import { Award, Check } from "lucide-react";

import { SceneFrame } from "./scene-frame";

export type AcademySceneLabels = {
  title: string;
  badge: string;
  course: string;
  /** Modules of the example course, completed one after the other. */
  modules: [string, string, string, string];
  certificate: string;
  verified: string;
};

/**
 * Pillar III scene: a learner goes through the modules of a course, the progress ring fills,
 * then the certificate appears. Illustration of the Academy flow, no learner data.
 */
export function AcademyScene({ labels }: { labels: AcademySceneLabels }) {
  return (
    <SceneFrame title={labels.title} badge={labels.badge}>
      <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_11rem]">
        <div className="flex flex-col gap-3">
          <p data-at={0.2} className="font-heading text-heading-sm font-semibold text-inverse-foreground">
            {labels.course}
          </p>
          <ol className="flex list-none flex-col gap-2 p-0">
            {labels.modules.map((module, index) => (
              <li
                key={module}
                data-at={0.4 + index * 0.12}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-inverse-deep/60 px-3 py-2.5"
              >
                <span className="relative grid size-6 shrink-0 place-items-center rounded-full border border-white/20">
                  <span
                    data-fx="pop"
                    data-at={1.4 + index * 0.9}
                    className="absolute inset-0 grid place-items-center rounded-full bg-primary"
                  >
                    <Check className="size-3.5 text-primary-foreground" strokeWidth={3} />
                  </span>
                </span>
                <span className="text-xs text-inverse-foreground">{module}</span>
                <span className="ml-auto font-mono text-[10px] text-inverse-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div data-at={0.6} className="relative size-36">
            <svg viewBox="0 0 120 120" className="size-full -rotate-90" fill="none">
              <circle cx="60" cy="60" r="50" className="scene-track" />
              <circle cx="60" cy="60" r="50" pathLength={1} className="scene-progress" data-fx="draw" data-at={1.2} style={{ ["--dur" as string]: "3.6s" }} />
            </svg>
            <span
              data-fx="pop"
              data-at={4.9}
              className="absolute inset-0 m-auto grid size-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg"
            >
              <Award className="size-8" strokeWidth={1.5} />
            </span>
          </div>
          <div data-at={5.3} className="text-center">
            <p className="font-heading text-sm font-semibold text-inverse-foreground">{labels.certificate}</p>
            <p className="mt-1 rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-inverse-muted-foreground">
              {labels.verified}
            </p>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}
