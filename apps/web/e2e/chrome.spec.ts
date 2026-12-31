import { expect, test } from "@playwright/test";

/* Site chrome of the Creative Tech Studio redesign: header (overlay variant, active link,
 * narrow phones) and footer (contact routes). Run once, on the desktop project. */

test.beforeEach(({}, testInfo) => {
  test.skip(
    testInfo.project.name !== "desktop",
    "viewports are set by each test",
  );
});

for (const width of [320, 1024, 1920]) {
  test(`no horizontal scroll at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      "/fr",
      "/en",
      "/fr/contact",
      "/fr/design-system",
      "/fr/connexion",
      "/fr/inscription",
    ]) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
}

test("the header turns graphite over a dark hero, light otherwise", async ({
  page,
}) => {
  // A page without a dark header (sign-in marks its own, checked below).
  await page.goto("/fr/design-system");
  const header = page.getByRole("banner");
  const bar = header.locator('[data-slot="header-bar"]');
  const background = () =>
    bar.evaluate((el) => getComputedStyle(el).backgroundColor);
  const light = await background();

  // A page opts in by marking its hero; the header follows with CSS only.
  await page.evaluate(() => {
    const hero = document.createElement("div");
    hero.setAttribute("data-header-overlay", "");
    document.querySelector("main")?.prepend(hero);
  });
  const dark = await background();
  expect(dark).not.toBe(light);
  // Graphite #141417, translucent.
  expect(dark).toMatch(/^(oklab|rgba?|color)\(/);
  // The header scope swaps the semantic tokens: ivory text, light red focus ring.
  const tokens = await header.evaluate((el) => {
    const style = getComputedStyle(el);
    return [
      style.getPropertyValue("--foreground"),
      style.getPropertyValue("--ring"),
    ].map((v) => v.trim().toLowerCase());
  });
  expect(tokens).toEqual(["#f7f7f5", "#ff4757"]);
  // Nearly opaque graphite: it stays graphite above the ivory page background.
  expect(await background()).toBe("rgba(20, 20, 23, 0.94)");
});

test("the active section is marked in the navigation", async ({ page }) => {
  await page.goto("/fr/solutions/customer-service");
  const link = page
    .getByRole("banner")
    .getByRole("navigation", { name: "Navigation principale" })
    .getByRole("link", { name: "Solutions" });
  await expect(link).toHaveAttribute("aria-current", "page");
});

for (const path of ["/fr/connexion", "/fr/inscription", "/en/sign-in"]) {
  test(`${path}: the dark sign-in panel turns the site header graphite`, async ({
    page,
  }) => {
    await page.goto(path);
    await expect(page.locator("main [data-header-overlay]")).toHaveCount(1);
    const background = await page
      .getByRole("banner")
      .locator('[data-slot="header-bar"]')
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(background).toBe("rgba(20, 20, 23, 0.94)");
  });
}

test("a page ending with a call to action does not repeat the footer routes", async ({
  page,
}) => {
  await page.goto("/fr/solutions");
  await expect(page.locator("[data-contact-panel]")).toHaveCount(1);
  await expect(
    page
      .getByRole("contentinfo")
      .getByRole("heading", { name: "Un projet, une question ?" }),
  ).toBeHidden();
});

test("the homepage ends with its contact panel, not repeated in the footer", async ({
  page,
}) => {
  await page.goto("/fr");
  const panel = page.getByRole("region", { name: "Parlons de votre projet." });
  await expect(
    panel.getByRole("link", { name: "Parler de votre projet" }),
  ).toBeVisible();
  await expect(
    panel.getByRole("link", { name: "Demander un devis" }),
  ).toHaveAttribute("href", "/fr/devis");
  await expect(
    page
      .getByRole("contentinfo")
      .getByRole("heading", { name: "Un projet, une question ?" }),
  ).toBeHidden();
});

test("the footer recalls the contact and the diagnostic", async ({ page }) => {
  // The contact page has no closing call to action: the footer shows its routes.
  await page.goto("/en/contact");
  const footer = page.getByRole("contentinfo");
  await expect(
    footer.getByRole("heading", { level: 2, name: "A project, a question?" }),
  ).toBeVisible();
  await footer.getByRole("link", { name: "Start with the diagnostic" }).click();
  await expect(page).toHaveURL(/\/en\/ai-diagnostic$/);
});

test("keyboard focus is never hidden under the sticky header (WCAG 2.4.11)", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/fr");
  const header = await page.getByRole("banner").boundingBox();
  let checked = 0;
  for (let index = 0; index < 120; index++) {
    await page.keyboard.press("Tab");
    const box = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body || el.closest("header")) return null;
      // The skip link is fixed above the header (z-index), so it is never covered.
      if (getComputedStyle(el).position === "fixed") return null;
      const rect = el.getBoundingClientRect();
      return {
        top: rect.top,
        bottom: rect.bottom,
        label: el.textContent?.trim().slice(0, 40) ?? "",
      };
    });
    if (!box) continue;
    checked++;
    // Fully below the header, or at least partly visible (2.4.11 forbids entirely hidden).
    expect(box.bottom, box.label).toBeGreaterThan(header!.height);
  }
  expect(checked).toBeGreaterThan(20);
});

test("smooth scrolling: the header hides on the way down and comes back on the way up", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/fr/a-propos");
  await expect(page.locator("html")).toHaveClass(/\blenis\b/);
  const header = page.getByRole("banner");
  const html = page.locator("html");
  // Lenis eases towards its target: wait until the page stops moving before changing direction.
  const settle = async () => {
    let previous = -1;
    await expect
      .poll(
        async () => {
          const y = await page.evaluate(() => window.scrollY);
          const still = y === previous;
          previous = y;
          return still;
        },
        { intervals: [150] },
      )
      .toBe(true);
  };

  for (let i = 0; i < 6; i++) await page.mouse.wheel(0, 300);
  await settle();
  await expect(html).toHaveAttribute("data-header-hidden", "");
  await expect
    .poll(async () => (await header.boundingBox())!.y)
    .toBeLessThan(-10);

  await page.mouse.wheel(0, -300);
  await expect(html).not.toHaveAttribute("data-header-hidden", "");
  await settle();

  // Keyboard focus in the header always shows it.
  for (let i = 0; i < 6; i++) await page.mouse.wheel(0, 300);
  await settle();
  await expect(html).toHaveAttribute("data-header-hidden", "");
  await header.getByRole("link").first().focus();
  await expect
    .poll(async () => (await header.boundingBox())!.y)
    .toBeGreaterThanOrEqual(-1);
});

test("the footer offers round shortcuts, a back-to-top link and the colophon", async ({
  page,
}) => {
  await page.goto("/fr/contact");
  const footer = page.getByRole("contentinfo");
  const shortcuts = footer.getByRole("list", { name: "Accès rapides" });
  await expect(
    shortcuts.getByRole("link", { name: "Diagnostic IA" }),
  ).toHaveAttribute("href", "/fr/diagnostic-ia");
  await expect(
    shortcuts.getByRole("link", { name: "Demander un devis" }),
  ).toHaveAttribute("href", "/fr/devis");
  await expect(
    footer.getByRole("link", { name: "Démarrer un projet" }),
  ).toHaveAttribute("href", "/fr/contact");
  await expect(
    footer.getByRole("link", { name: "Revenir en haut de la page" }),
  ).toHaveAttribute("href", "#main-content");
  await expect(
    footer.getByText("Next.js, FastAPI et PostgreSQL"),
  ).toBeVisible();
});

test("the theme switch turns the public site dark and remembers it", async ({
  page,
}) => {
  await page.goto("/fr/solutions");
  const html = page.locator("html");
  await expect(html).not.toHaveAttribute("data-theme", "dark");
  const toggle = page
    .getByRole("banner")
    .getByRole("button", { name: "Thème sombre" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");

  await toggle.click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  const background = () =>
    page
      .locator('[data-slot="site-page"]')
      .evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(await background()).toBe("rgb(14, 14, 16)");

  // The choice survives a navigation, without a light flash (applied before paint).
  await page.goto("/fr/contact");
  await expect(html).toHaveAttribute("data-theme", "dark");

  await page
    .getByRole("banner")
    .getByRole("button", { name: "Thème sombre" })
    .click();
  await expect(html).not.toHaveAttribute("data-theme", "dark");
  expect(await background()).toBe("rgb(255, 255, 255)");
});

test("the client area keeps its light theme and has no theme switch", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("d4i-theme", "dark"));
  await page.goto("/fr/design-system");
  await expect(page.getByRole("button", { name: "Thème sombre" })).toBeHidden();
  const body = await page
    .locator("body")
    .evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(body).toBe("rgb(255, 255, 255)");
});
