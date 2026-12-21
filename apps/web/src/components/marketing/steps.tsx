import { Reveal } from "@/components/studio/reveal";

export type Step = { key: string; title: string; text: string };

/**
 * Numbered process, as a real ordered list for assistive technologies: large mono numerals on
 * a rail that links the steps from 1024 px, each step arriving in turn (Reveal).
 */
export function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol
      data-slot="steps"
      className="relative grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-4 lg:before:absolute lg:before:top-9 lg:before:right-[12%] lg:before:left-[12%] lg:before:border-t lg:before:border-dashed lg:before:border-foreground/25"
    >
      {steps.map((step, index) => (
        <li key={step.key} className="relative flex">
          <Reveal step={index} className="flex w-full gap-4 lg:flex-col">
            <span
              aria-hidden="true"
              className="relative grid size-14 shrink-0 place-items-center self-start rounded-2xl bg-inverse font-mono text-lg font-medium text-primary-on-inverse shadow-card lg:size-18 lg:self-center lg:text-xl"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-2 lg:items-center lg:text-center">
              <h3 className="text-heading-sm font-semibold">{step.title}</h3>
              <p className="text-muted-foreground">{step.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
