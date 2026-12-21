import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { axeViolations } from "@/test/axe";

vi.mock("@/i18n/navigation", async () => {
  const { mockI18nNavigation } = await import("@/test/i18n-navigation");
  return mockI18nNavigation(() => "/");
});

import { ProductCarousel, type ProductSlide } from "./product-carousel";

const slides: ProductSlide[] = ["Diagnostic", "Outils IA", "Portail"].map((title, index) => ({
  key: String(index),
  kicker: "Pilier",
  title,
  url: "dev4innova.com",
  href: "/contact",
  image: { src: `/captures/${index}.webp`, alt: `Capture ${title}`, width: 1600, height: 1000 },
}));
const labels = {
  region: "Nos produits",
  previous: "Produit précédent",
  next: "Produit suivant",
  slide: "Produit [current] sur [total]",
  demo: "Démonstration",
  open: "Découvrir",
};

function frontTitle() {
  return document.querySelector('[data-depth="0"] h3')?.textContent;
}

describe("ProductCarousel", () => {
  it("is an accessible carousel: one slide exposed at a time, with its position", async () => {
    const { container } = render(<ProductCarousel slides={slides} labels={labels} interval={0} />);
    expect(screen.getByRole("region", { name: "Nos produits" })).toHaveAttribute("aria-roledescription", "carousel");
    expect(screen.getByRole("group", { name: "Produit 1 sur 3" })).toBeInTheDocument();
    // Cards behind the front one are hidden from assistive technologies and inert.
    expect(screen.getAllByRole("group")).toHaveLength(1);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("moves with the arrows and the keyboard, and loops", async () => {
    render(<ProductCarousel slides={slides} labels={labels} interval={0} />);
    await userEvent.click(screen.getByRole("button", { name: "Produit suivant" }));
    expect(frontTitle()).toBe("Outils IA");
    await userEvent.click(screen.getByRole("button", { name: "Produit précédent" }));
    await userEvent.click(screen.getByRole("button", { name: "Produit précédent" }));
    expect(frontTitle()).toBe("Portail");
    fireEvent.keyDown(screen.getByRole("region"), { key: "ArrowRight" });
    expect(frontTitle()).toBe("Diagnostic");
  });

  it("advances on its own, and stops while hovered", () => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: false }));
    render(<ProductCarousel slides={slides} labels={labels} interval={1000} />);
    act(() => vi.advanceTimersByTime(1000));
    expect(frontTitle()).toBe("Outils IA");
    fireEvent.mouseEnter(screen.getByRole("region"));
    act(() => vi.advanceTimersByTime(3000));
    expect(frontTitle()).toBe("Outils IA");
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
});
