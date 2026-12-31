import { expect, test } from "@playwright/test";

/* Homepage of the "night studio" art direction (doc 10): the three pillars, the 3D hero, the
 * motion-design scenes, the horizontal gallery and the performance budget (LCP ≤ 1 s, CLS ≤ 0.02
 * locally). */

const H1_FR = "Nous développons l'IA qui fait avancer votre entreprise.";
const SECTIONS_FR = [
  "Notre métier",
  "Trois expertises. Une seule équipe.",
  "Du code pensé pour durer.",
  "Construit par nos équipes.",
  "Une méthode itérative qui livre de la valeur rapidement",
  "Évaluez votre maturité IA en 5 minutes",
];

test("sections follow the reading order, under a single h1", async ({ page }) => {
  await page.goto("/fr");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(H1_FR);
  const headings = page.getByRole("main").getByRole("heading", { level: 2 });
  // Optional CMS sections (articles) may sit before the contact panel.
  for (const [index, title] of SECTIONS_FR.entries()) {
    await expect(headings.nth(index)).toHaveAccessibleName(title);
  }
  await expect(headings.last()).toHaveAccessibleName("Parlons de votre projet.");
});

test("the hero says what we do and leads to a project request and to the diagnostic", async ({ page }) => {
  await page.goto("/fr");
  const hero = page.getByRole("region", { name: H1_FR });
  await expect(hero.getByText(/intègre l'IA à vos processus, développe vos logiciels SaaS et forme vos équipes/)).toBeVisible();
  await expect(hero.getByRole("link", { name: "Démarrer un projet" })).toHaveAttribute("href", "/fr/contact");
  await expect(hero.getByRole("link", { name: "Faire le diagnostic IA" })).toHaveAttribute("href", "/fr/diagnostic-ia");
});

test("the hero indexes the three pillars and leads to each of them on the page", async ({ page }) => {
  await page.goto("/fr");
  const index = page.getByRole("list", { name: "Nos trois expertises" });
  const links = index.getByRole("link");
  await expect(links).toHaveCount(3);
  for (const [position, anchor] of ["#offer-ai-solutions", "#offer-saas", "#offer-academy"].entries()) {
    await expect(links.nth(position)).toHaveAttribute("href", anchor);
  }
  await links.nth(1).click();
  await expect(page.getByRole("heading", { level: 3, name: "Produits SaaS" })).toBeInViewport();
});

test("the three pillars list the seven offerings, each leading to its page", async ({ page }) => {
  await page.goto("/en");
  const pillars = page.getByRole("region", { name: "Three areas of expertise. One team." });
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

test("the offer stage plays the scene of the pillar being read", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "the sticky stage exists on large screens only");
  await page.goto("/fr");
  const stage = page.locator("[data-slot=pillar-stage]");
  const scenes = stage.locator("[data-stage-scene]");
  await page.locator("#offer-ai-solutions").scrollIntoViewIfNeeded();
  await expect(scenes.nth(0)).toHaveAttribute("data-current", "");
  await expect(scenes.nth(0).locator("[data-slot=scene-clock]")).toHaveAttribute("data-playing", "");
  await page.evaluate(() => {
    const step = document.querySelector("#offer-academy")!;
    window.scrollTo({ top: step.getBoundingClientRect().top + window.scrollY - 200, behavior: "instant" });
  });
  await expect(scenes.nth(2)).toHaveAttribute("data-current", "");
  await expect(scenes.nth(0)).not.toHaveAttribute("data-current", "");
});

test("the gallery shows the real product screenshots", async ({ page }) => {
  await page.goto("/fr");
  const gallery = page.getByRole("region", { name: "Nos produits" });
  const items = gallery.getByRole("article");
  await expect(items).toHaveCount(4);
  await expect(items.first().getByText("Interface réelle — données de démonstration")).toBeAttached();
  const image = items.first().getByRole("img");
  await expect(image).toHaveAttribute("alt", /.{20,}/);
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  await expect(items.first().getByRole("link", { name: "Découvrir : Diagnostic de maturité IA" })).toHaveAttribute(
    "href",
    "/fr/diagnostic-ia",
  );
});

test("the example radar is captioned as such, not as client data", async ({ page }) => {
  await page.goto("/fr");
  await expect(page.getByText("Exemple de résultat : valeurs d'illustration, pas une donnée client")).toBeAttached();
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("nothing is hidden and nothing moves", async ({ page }) => {
    await page.goto("/fr");
    await page.mouse.wheel(0, 4000);
    await expect(page.locator('[data-reveal="hidden"]')).toHaveCount(0);
    for (const selector of [".marquee-track", ".rise", ".split-load .split-word", ".scroll-cue"]) {
      expect(await page.locator(selector).first().evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
    }
    // No smooth scrolling, no header hiding, no scroll-linked effect, no scene timeline.
    expect(await page.evaluate(() => document.documentElement.classList.contains("lenis"))).toBe(false);
    expect(await page.evaluate(() => document.documentElement.hasAttribute("data-header-hidden"))).toBe(false);
    expect(await page.locator("[data-scrub]").first().evaluate((el) => el.style.getPropertyValue("--scrub"))).toBe("");
    await expect(page.locator("[data-clock]")).toHaveCount(0);
    await expect(page.locator("[data-slot=horizontal-gallery][data-pinned]")).toHaveCount(0);
  });
});

test("the headline rises word by word and keeps a plain accessible name", async ({ page }) => {
  await page.goto("/fr");
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveAccessibleName(H1_FR);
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
