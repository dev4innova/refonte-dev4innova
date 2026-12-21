import { render, screen } from "@testing-library/react";
import { Bot } from "lucide-react";
import { describe, expect, it } from "vitest";

import { Steps } from "@/components/marketing/steps";
import { SplitWords, accentSegments } from "@/components/motion/split-words";
import { axeViolations } from "@/test/axe";

import { FeatureList } from "./feature-list";

describe("SplitWords", () => {
  it("splits a title into masked words, the accent set apart, with a plain accessible name", () => {
    render(
      <h1>
        <SplitWords segments={accentSegments("Parlons de votre projet", "votre projet")} play="load" />
      </h1>,
    );
    const heading = screen.getByRole("heading", { level: 1, name: "Parlons de votre projet" });
    const words = heading.querySelectorAll(".split-word");
    expect([...words].map((word) => word.textContent)).toEqual(["Parlons", "de", "votre", "projet"]);
    expect(heading.querySelectorAll(".accent-serif")).toHaveLength(2);
    expect(heading.querySelector(".split-load")).not.toBeNull();
  });

  it("keeps a non-breaking space inside its word and ignores a missing accent", () => {
    expect(accentSegments("Nos réalisations", "introuvable")).toEqual([{ text: "Nos réalisations" }]);
    render(<p>{<SplitWords segments={[{ text: "Une idée à tester\u00a0?" }]} />}</p>);
    const words = [...document.querySelectorAll(".split-word")].map((word) => word.textContent);
    expect(words.at(-1)).toBe("tester\u00a0?");
  });
});

describe("FeatureList", () => {
  it("lists features as h3 cards with a decorative index", async () => {
    const { container } = render(
      <section aria-labelledby="t">
        <h2 id="t">Ce que nous explorons</h2>
        <FeatureList
          items={[
            { key: "a", title: "Agents autonomes", text: "Sous contrôle humain.", icon: Bot },
            { key: "b", title: "IA multimodale", text: "Texte, images et audio." },
          ]}
        />
      </section>,
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByRole("heading", { level: 3, name: "Agents autonomes" })).toBeInTheDocument();
    expect(screen.getByText("02")).toHaveAttribute("aria-hidden", "true");
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("Steps", () => {
  it("is an ordered list whose only children are list items", async () => {
    const { container } = render(
      <Steps
        steps={[
          { key: "a", title: "Cadrage", text: "La question à résoudre." },
          { key: "b", title: "Prototype", text: "Une première version." },
        ]}
      />,
    );
    const list = screen.getByRole("list");
    expect(list.tagName).toBe("OL");
    expect([...list.children].every((child) => child.tagName === "LI")).toBe(true);
    expect(await axeViolations(container)).toEqual([]);
  });
});
