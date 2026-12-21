import { expect, test } from "@playwright/test";

/* Homepage and offer of the developer-studio redesign (three pillars, 20/12/2026):
 * structure, links, carousel, motion and performance budget (LCP ≤ 1 s, CLS ≤ 0.02 locally). */

const SECTIONS_FR = [
  "Un studio. Trois piliers.",
  "Évaluez votre maturité IA en 5 minutes",
  "Une méthode itérative qui livre de la valeur rapidement",
  "Nos engagements",
  "Faites monter vos équipes en compétences IA.",
];

test("sections follow the reading order, under a single h1", async ({ page }) => {
  await page.goto("/fr");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "L'intégrateur de solutions IA qui propulse votre croissance.",
  );
  const headings = page.getByRole("main").getByRole("heading", { level: 2 });
  // Optional CMS sections (articles) may sit before the contact panel.
  for (const [index, title] of SECTIONS_FR.entries()) {
    await expect(headings.nth(index)).toHaveAccessibleName(title);
  }
  await expect(headings.last()).toHaveAccessibleName("Un projet d'intelligence artificielle ?");
});

test("the hero leads to a project request and to the diagnostic", async ({ page }) => {
  await page.goto("/fr");
  const hero = page.getByRole("region", { name: /L'intégrateur de solutions IA/ });
  await expect(hero.getByRole("link", { name: "Démarrer un projet" })).toHaveAttribute("href", "/fr/contact");
  await expect(hero.getByRole("link", { name: "Faire le diagnostic IA" })).toHaveAttribute(
    "href",
    "/fr/diagnostic-ia",
  );
});

test("the three pillars list the seven offerings, each leading to its page", async ({ page }) => {
  await page.goto("/en");
  const pillars = page.getByRole("region", { name: "One studio. Three pillars." });
  await expect(pillars.getByRole("heading", { level: 3 })).toHaveText([
    "AI Solutions & Integration",
    "SaaS Products",
    "AI Academy & Training",
  ]);
  await expect(pillars.getByText("In development")).toBeVisible();
  const offerings = pillars.getByRole("link");
  await expect(offerings).toHaveCount(7);
  await offerings.first().click();
  await expect(page).toHaveURL(/\/en\/solutions\/business-process-automation$/);
});

test("the carousel shows the real product screenshots, one at a time", async ({ page }) => {
  await page.goto("/fr");
  const carousel = page.getByRole("region", { name: "Nos produits en démonstration" });
  await expect(carousel).toHaveAttribute("aria-roledescription", "carousel");
  const current = carousel.getByRole("group");
  await expect(current).toHaveCount(1);
  await expect(current).toHaveAccessibleName("Produit 1 sur 4");
  await expect(current.getByText(/Interface réelle — données de démonstration/)).toBeVisible();
  const image = current.getByRole("img");
  await expect(image).toHaveAttribute("alt", /.{20,}/);
  await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);

  await carousel.getByRole("button", { name: "Produit suivant" }).click();
  await expect(carousel.getByRole("group")).toHaveAccessibleName("Produit 2 sur 4");
});

test("the example radar is captioned as such, not as client data", async ({ page }) => {
  await page.goto("/fr");
  await expect(page.getByText("Exemple de résultat : valeurs d'illustration, pas une donnée client")).toBeVisible();
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("nothing is hidden and nothing moves", async ({ page }) => {
    await page.goto("/fr");
    await page.mouse.wheel(0, 4000);
    await expect(page.locator('[data-reveal="hidden"]')).toHaveCount(0);
    for (const selector of [".marquee-track", ".rise", ".split-load .split-word"]) {
      expect(await page.locator(selector).first().evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
    }
    // No smooth scrolling, no header hiding, no scroll-linked scale.
    expect(await page.evaluate(() => document.documentElement.classList.contains("lenis"))).toBe(false);
    expect(await page.evaluate(() => document.documentElement.hasAttribute("data-header-hidden"))).toBe(false);
    expect(await page.locator("[data-scrub]").first().evaluate((el) => el.style.getPropertyValue("--scrub"))).toBe("");
  });
});

test("the headline rises word by word and keeps a plain accessible name", async ({ page }) => {
  await page.goto("/fr");
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveAccessibleName("L'intégrateur de solutions IA qui propulse votre croissance.");
  expect(await h1.locator(".split-word").count()).toBeGreaterThan(5);
  expect(await h1.locator(".split-word").first().evaluate((el) => getComputedStyle(el).animationName)).toBe("word-rise");
});

test("stays within the performance budget (LCP and CLS)", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "measured once, on desktop");
  await page.goto("/fr", { waitUntil: "networkidle" });
  const { lcp, cls } = await page.evaluate(
    () =>
      new Promise<{ lcp: number; cls: number }>((resolve) => {
        let lcp = 0;
        let cls = 0;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) lcp = entry.startTime;
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as Array<PerformanceEntry & { value: number; hadRecentInput: boolean }>) {
            if (!entry.hadRecentInput) cls += entry.value;
          }
        }).observe({ type: "layout-shift", buffered: true });
        setTimeout(() => resolve({ lcp, cls }), 1500);
      }),
  );
  await testInfo.attach("web-vitals", { body: JSON.stringify({ lcp, cls }), contentType: "application/json" });
  expect(lcp).toBeLessThanOrEqual(1000);
  expect(cls).toBeLessThanOrEqual(0.02);
});

test("the offer page groups the offerings by pillar, with their illustrations", async ({ page }) => {
  await page.goto("/fr/solutions");
  const headings = page.getByRole("main").getByRole("heading", { level: 2 });
  for (const [index, title] of ["Solutions IA & Intégration", "Produits SaaS", "AI Academy & Formation"].entries()) {
    await expect(headings.nth(index)).toHaveText(title);
  }
  const cells = page.locator("[data-slot=bento-cell]");
  await expect(cells).toHaveCount(7);
  await expect(cells.locator("[data-slot=illustration]")).toHaveCount(7);
});

test("a SaaS product in development invites to request a demo", async ({ page }) => {
  await page.goto("/fr/solutions/retail-management");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Gestion commerciale (Retail Management)");
  await expect(page.getByText("En développement").first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Demander une démo/ })).toHaveAttribute("href", "/fr/contact");
});

test("the former solution pages redirect permanently to the new offerings", async ({ request }) => {
  for (const [from, to] of [
    ["/fr/solutions/ai-assistants", "/fr/solutions/customer-service"],
    ["/en/solutions/ai-integration", "/en/solutions/business-process-automation"],
  ]) {
    const response = await request.get(from!, { maxRedirects: 0 });
    expect(response.status(), from).toBe(308);
    expect(response.headers()["location"]).toBe(to);
  }
});
