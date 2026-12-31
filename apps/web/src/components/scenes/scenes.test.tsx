import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HorizontalGallery, trackOffset } from "@/components/motion/horizontal-gallery";
import { ScrollWords } from "@/components/motion/scroll-words";

import { AutomationScene } from "./automation-scene";
import { activeStep, PillarStage } from "./pillar-stage";
import { cueIsOn, SceneClock } from "./scene-clock";

const automation = {
  title: "workflow",
  badge: "Illustration",
  agent: "Agent IA",
  inputs: ["E-mail", "Formulaire", "Document"],
  outputs: ["CRM", "ERP", "Support"],
  log: ["reçu", "classé", "mis à jour", "répondu"],
} as const satisfies Parameters<typeof AutomationScene>[0]["labels"];

describe("scene timeline", () => {
  it("turns a cue on from its time until its end", () => {
    expect(cueIsOn(0.5, 1, 8)).toBe(false);
    expect(cueIsOn(1, 1, 8)).toBe(true);
    expect(cueIsOn(7.99, 1, 8)).toBe(true);
    expect(cueIsOn(8, 1, 8)).toBe(false);
  });

  it("leaves every cue in its final state when motion is not allowed (no clock)", () => {
    const { container } = render(
      <SceneClock>
        <AutomationScene labels={automation} />
      </SceneClock>,
    );
    const clock = container.querySelector("[data-slot=scene-clock]")!;
    expect(clock.hasAttribute("data-clock")).toBe(false);
    expect(clock.hasAttribute("data-playing")).toBe(false);
    expect(container.querySelectorAll("[data-at]").length).toBeGreaterThan(10);
  });

  it("keeps scenes out of the accessibility tree (the text beside them says the same)", () => {
    render(<AutomationScene labels={automation} />);
    expect(screen.queryByText("Agent IA")?.closest("[aria-hidden=true]")).not.toBeNull();
  });
});

describe("offer stage", () => {
  it("plays the scene of the last step whose top passed the middle of the viewport", () => {
    expect(activeStep([300, 1200, 2100], 800)).toBe(0);
    expect(activeStep([-500, 350, 1250], 800)).toBe(1);
    expect(activeStep([-1500, -600, 200], 800)).toBe(2);
    expect(activeStep([900, 1800, 2700], 800)).toBe(0);
  });

  it("shows the first scene before any scroll", () => {
    const { container } = render(<PillarStage scenes={[<p key="a">A</p>, <p key="b">B</p>]} markers={["I", "II"]} />);
    const scenes = container.querySelectorAll("[data-stage-scene]");
    expect(scenes[0]!.hasAttribute("data-current")).toBe(true);
    expect(scenes[1]!.hasAttribute("data-current")).toBe(false);
  });
});

describe("horizontal gallery", () => {
  it("maps the vertical progress to a clamped horizontal offset", () => {
    expect(trackOffset(0, 1200)).toBe(-0);
    expect(trackOffset(0.5, 1200)).toBe(-600);
    expect(trackOffset(2, 1200)).toBe(-1200);
    expect(trackOffset(-1, 1200)).toBe(-0);
  });

  it("is a named, keyboard-reachable scroller without motion", () => {
    render(
      <HorizontalGallery label="Nos produits">
        <article data-gallery-item="">Produit</article>
      </HorizontalGallery>,
    );
    const region = screen.getByRole("region", { name: "Nos produits" });
    expect(region).toHaveAttribute("tabindex", "0");
  });
});

describe("scroll words", () => {
  it("keeps the statement as plain text, one span per word", () => {
    const { container } = render(
      <ScrollWords segments={[{ text: "Une seule " }, { text: "équipe", accent: true }, { text: " d'experts." }]} />,
    );
    expect(container.querySelector("p")).toHaveTextContent("Une seule équipe d'experts.");
    expect(container.querySelectorAll(".sw")).toHaveLength(4);
    expect(container.querySelector(".sw.accent-serif")).toHaveTextContent("équipe");
  });
});
