import { expect, test } from "@playwright/test";

test("affiche l’accueil et ouvre le menu", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("header")).toBeVisible();
  await page.getByRole("button", { name: "Ouvrir le menu" }).click();
  await expect(page.getByRole("link", { name: "Tous les titres" })).toBeVisible();
});

test("garde le header visible et permet de revenir en haut", async ({ page }) => {
  await page.goto("/");
  await expect
    .poll(() =>
      page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight),
    )
    .toBeGreaterThan(800);
  await page.evaluate(() => window.scrollTo(0, 800));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);

  const scrollToTopButton = page.getByRole("button", { name: "Revenir en haut" });
  await expect(scrollToTopButton).toBeVisible();
  const buttonSize = await scrollToTopButton.evaluate((button) => {
    const { width, height } = button.getBoundingClientRect();
    return { width, height };
  });
  expect(buttonSize.width).toBe(buttonSize.height);
  await expect(page.locator("header")).toHaveCSS("position", "sticky");
  await expect
    .poll(() => page.locator("header").evaluate((header) => header.getBoundingClientRect().top))
    .toBe(0);

  await scrollToTopButton.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("navigue vers les titres et la page contact", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Ouvrir le menu" }).click();
  await page.getByRole("link", { name: "Tous les titres" }).click();

  await expect(page).toHaveURL(/\/all-songs$/);
  await expect(page.getByRole("button", { name: "Tout" })).toBeVisible();

  await page.getByRole("button", { name: "Ouvrir le menu" }).click();
  await page.getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(
    page.getByRole("heading", { name: "Professionnel / Production :" }),
  ).toBeVisible();
});

test("change et mémorise la langue", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Ouvrir le menu" }).click();

  const menu = page.locator("#sliding-menu");
  const frenchWidth = await menu.evaluate((element) =>
    element.getBoundingClientRect().width,
  );

  await page.getByRole("button", { name: "Passer en anglais" }).click();

  await expect(page.getByRole("link", { name: "Home" })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  const englishWidth = await menu.evaluate((element) =>
    element.getBoundingClientRect().width,
  );
  const englishOverflows = await menu.evaluate(
    (element) => element.scrollWidth > element.clientWidth,
  );
  expect(englishWidth).toBe(frenchWidth);
  expect(englishOverflows).toBe(false);

  await page.getByRole("button", { name: "Switch to French" }).click();
  const frenchOverflows = await menu.evaluate(
    (element) => element.scrollWidth > element.clientWidth,
  );
  expect(frenchOverflows).toBe(false);

  await page.getByRole("button", { name: "Passer en anglais" }).click();
  await page.reload();
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("link", { name: "All releases" })).toBeVisible();
});
