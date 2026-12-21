import { render, screen } from "@testing-library/react";
import { Bot } from "lucide-react";
import { describe, expect, it } from "vitest";

import { Steps } from "@/components/marketing/steps";
import { axeViolations } from "@/test/axe";

import { AccentText } from "./accent-text";
import { FeatureList } from "./feature-list";

describe("AccentText", () => {
  it("sets the accent segment in its own span, keeping the text intact", () => {
    render(
      <h1>
        <AccentText text="Parlons de votre projet" accent="votre projet" />
      </h1>,
    );
    const heading = screen.getByRole("heading", { level: 1, name: "Parlons de votre projet" });
    expect(heading.querySelector("[data-slot=accent]")).toHaveTextContent("votre projet");
  });

  it("renders the plain title when the accent is missing or not found", () => {
    const { container, rerender } = render(<AccentText text="Nos réalisations" />);
    expect(container.querySelector("[data-slot=accent]")).toBeNull();
    rerender(<AccentText text="Nos réalisations" accent="introuvable" />);
    expect(container).toHaveTextContent("Nos réalisations");
    expect(container.querySelector("[data-slot=accent]")).toBeNull();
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
