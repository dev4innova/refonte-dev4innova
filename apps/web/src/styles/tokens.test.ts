import { readFileSync } from "node:fs";
import path from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

/*
 * Reads src/styles/tokens.css (the single source of truth) and checks that every
 * foreground/background pairing used by the components meets WCAG 2.1 AA.
 */
const css = readFileSync(path.resolve(import.meta.dirname, "tokens.css"), "utf8");

function block(selector: RegExp): Map<string, string> {
  const match = selector.exec(css);
  if (!match) throw new Error(`No block ${selector}`);
  const body = css.slice(match.index + match[0].length, css.indexOf("}", match.index));
  return new Map(
    [...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name!, value!.trim()]),
  );
}

/* Light theme (:root) and the dark scope (.theme-inverse, header over a dark hero). */
const light = block(/:root\s*\{/);
const dark = new Map([...light, ...block(/\.theme-inverse,[^{]*\{/)]);
/* Dark theme of the public site: the dark scope, then .theme-site on top. */
const night = new Map([...dark, ...block(/\.theme-site\s*\{/)]);
let declarations = light;

function resolve(token: string): string {
  const value = declarations.get(token) ?? light.get(token);
  if (!value) throw new Error(`Unknown token ${token}`);
  const reference = /^var\((--[\w-]+)\)$/.exec(value);
  return reference ? resolve(reference[1]!) : value;
}

function luminance(hex: string): number {
  const channels = hex
    .replace("#", "")
    .match(/../g)!
    .map((c) => parseInt(c, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const [r, g, b] = channels as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground: string, background: string): number {
  const [light, dark] = [luminance(resolve(foreground)), luminance(resolve(background))].sort(
    (a, b) => b - a,
  ) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

const TEXT = 4.5; // normal text
const UI = 3; // large text, icons, borders of controls

describe("design tokens", () => {
  it("keeps the Creative Tech Studio palette", () => {
    expect(resolve("--primary")).toBe("#e11927");
    expect(resolve("--primary-ink")).toBe("#c8101e");
    expect(resolve("--foreground")).toBe("#141417");
    expect(resolve("--background")).toBe("#ffffff");
    expect(resolve("--inverse")).toBe("#141417");
    expect(resolve("--tint")).toBe("#eef2fa");
  });

  it.each([
    ["--foreground", "--background"],
    ["--foreground", "--card"],
    ["--primary-foreground", "--primary"],
    ["--primary-foreground", "--primary-hover"],
    ["--primary-ink", "--card"],
    ["--primary-ink", "--background"],
    ["--primary-ink-hover", "--background"],
    ["--secondary-foreground", "--secondary"],
    ["--secondary-foreground", "--secondary-hover"],
    ["--muted-foreground", "--card"],
    ["--muted-foreground", "--background"],
    ["--muted-foreground", "--muted"],
    ["--muted-foreground", "--tint"],
    ["--accent-foreground", "--accent"],
    ["--destructive", "--card"],
    ["--destructive-foreground", "--destructive"],
    ["--success", "--card"],
    ["--warning", "--card"],
    ["--tint-foreground", "--tint"],
    ["--tint-foreground", "--tint-subtle"],
    ["--inverse-foreground", "--inverse"],
    ["--inverse-foreground", "--inverse-elevated"],
    ["--inverse-foreground", "--inverse-deep"],
    ["--inverse-muted-foreground", "--inverse"],
    ["--inverse-muted-foreground", "--inverse-deep"],
    ["--primary-on-inverse", "--inverse"],
  ])("text %s on %s meets AA (4.5:1)", (fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(TEXT);
  });

  it.each([
    ["--input", "--card"],
    ["--input", "--background"],
    ["--ring", "--card"],
    ["--ring", "--background"],
    ["--primary", "--background"],
    ["--primary", "--card"],
    ["--primary-on-inverse", "--inverse"],
    ["--primary-on-inverse", "--inverse-elevated"],
    ["--primary", "--inverse"],
  ])("UI element or large text %s on %s meets AA non-text contrast (3:1)", (fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(UI);
  });

  it("documents where the signature red may be small text", () => {
    // #e11927 passes on the white background (4.81:1) but not on graphite: red text on dark
    // surfaces uses --primary-on-inverse, and --primary-ink stays the default for red text.
    expect(contrast("--primary", "--background")).toBeGreaterThanOrEqual(TEXT);
    expect(contrast("--primary", "--inverse")).toBeLessThan(TEXT);
  });

  describe("dark scope (.theme-inverse, header over a dark hero)", () => {
    beforeAll(() => {
      declarations = dark;
    });
    afterAll(() => {
      declarations = light;
    });

    it.each([
      ["--foreground", "--background"],
      ["--foreground", "--card"],
      ["--muted-foreground", "--background"],
      ["--primary-ink", "--background"],
      ["--primary-ink-hover", "--background"],
      ["--secondary-foreground", "--secondary"],
      ["--accent-foreground", "--accent"],
      ["--primary-foreground", "--primary"],
    ])("text %s on %s meets AA (4.5:1)", (fg, bg) => {
      expect(contrast(fg, bg)).toBeGreaterThanOrEqual(TEXT);
    });

    it.each([
      ["--ring", "--background"],
      ["--input", "--background"],
      ["--primary", "--background"],
    ])("UI element %s on %s meets 3:1", (fg, bg) => {
      expect(contrast(fg, bg)).toBeGreaterThanOrEqual(UI);
    });
  });

  describe("dark theme of the public site (.theme-site)", () => {
    beforeAll(() => {
      declarations = night;
    });
    afterAll(() => {
      declarations = light;
    });

    it("sits on the deepest graphite", () => {
      expect(resolve("--background")).toBe("#0e0e10");
    });

    it.each([
      ["--foreground", "--background"],
      ["--foreground", "--card"],
      ["--foreground", "--popover"],
      ["--muted-foreground", "--background"],
      ["--muted-foreground", "--card"],
      ["--muted-foreground", "--muted"],
      ["--muted-foreground", "--tint"],
      ["--primary-ink", "--background"],
      ["--primary-ink", "--card"],
      ["--accent-foreground", "--accent"],
      ["--destructive", "--background"],
      ["--destructive", "--card"],
      ["--destructive-foreground", "--destructive"],
      ["--success", "--card"],
      ["--warning", "--card"],
      ["--tint-foreground", "--tint"],
      ["--tint-foreground", "--tint-subtle"],
      ["--secondary-foreground", "--secondary"],
      ["--primary-foreground", "--primary"],
    ])("text %s on %s meets AA (4.5:1)", (fg, bg) => {
      expect(contrast(fg, bg)).toBeGreaterThanOrEqual(TEXT);
    });

    it.each([
      ["--ring", "--background"],
      ["--input", "--background"],
      ["--input", "--card"],
      ["--primary", "--background"],
    ])("UI element %s on %s meets 3:1", (fg, bg) => {
      expect(contrast(fg, bg)).toBeGreaterThanOrEqual(UI);
    });
  });
});
