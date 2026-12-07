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

test("revient en haut en ouvrant un son depuis une page défilée", async ({ page }) => {
  await page.goto("/");
  await expect
    .poll(() =>
      page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight),
    )
    .toBeGreaterThan(800);
  await page.evaluate(() => window.scrollTo(0, 800));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);

  const songLinks = page.locator(".songs-list .song-link");
  const visibleLink = await songLinks.evaluateAll((links) => {
    const headerBottom =
      document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;

    for (let index = 0; index < links.length; index += 1) {
      const rect = links[index].getBoundingClientRect();
      const visibleTop = Math.max(rect.top, headerBottom);
      const visibleBottom = Math.min(rect.bottom, window.innerHeight);

      if (visibleBottom > visibleTop) {
        return {
          index,
          x: rect.width / 2,
          y: (visibleTop + visibleBottom) / 2 - rect.top,
        };
      }
    }

    return null;
  });

  if (!visibleLink) {
    throw new Error("No song link is visible after scrolling the home page");
  }

  await songLinks
    .nth(visibleLink.index)
    .click({ position: { x: visibleLink.x, y: visibleLink.y } });
  await expect(page).toHaveURL(/\/songs\//);
  await expect(page.locator("h1.song-title")).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("affiche la tracklist d'un album en cartes avec les durées", async ({ page }) => {
  await page.goto("/songs/album/seraphin");

  const tracks = page.locator(".track-card");
  await expect(tracks).toHaveCount(12);
  await expect(tracks.nth(0).locator(".track-number")).toHaveText("01");
  await expect(tracks.nth(0).locator(".track-title")).toHaveText("SERAPHIN");
  await expect(tracks.nth(0).locator(".track-duration")).toHaveText("4:00");
  await expect(tracks.nth(9).locator(".track-number")).toHaveText("10");
  await expect(tracks.nth(9).locator(".track-title")).toHaveText("BABEL");
  await expect(tracks.nth(9).locator(".track-duration")).toHaveText("3:40");
});

test("enchaîne la piste suivante d'un album quand la piste se termine", async ({
  page,
}) => {
  await page.goto("/songs/album/seraphin");

  const tracks = page.locator(".track-card");
  const firstTitle = await tracks.nth(0).locator(".track-title").innerText();
  const secondTitle = await tracks.nth(1).locator(".track-title").innerText();
  const thirdTitle = await tracks.nth(2).locator(".track-title").innerText();
  await tracks
    .nth(0)
    .getByRole("button", { name: `Lire ${firstTitle}` })
    .click();

  const player = page.getByRole("region", { name: "Lecteur audio" });
  await expect(player).toContainText(`En lecture : ${firstTitle}`);
  await expect(page.getByRole("button", { name: "Piste précédente" })).toBeDisabled();
  await page.locator(".audio-player audio").evaluate((audio) => {
    audio.dispatchEvent(new Event("ended"));
  });

  await expect(player).toContainText(`En lecture : ${secondTitle}`);
  await page.getByRole("button", { name: "Piste suivante" }).click();
  await expect(player).toContainText(`En lecture : ${thirdTitle}`);
  await page.getByRole("button", { name: "Piste précédente" }).click();
  await expect(player).toContainText(`En lecture : ${secondTitle}`);
  await expect(page.locator(".audio-player audio")).toHaveJSProperty(
    "paused",
    false,
  );
  await page.locator(".audio-player audio").evaluate((audio) => {
    audio.currentTime = 4;
    audio.dispatchEvent(new Event("timeupdate"));
  });
  await page.getByRole("button", { name: "Piste précédente" }).click();
  await expect(player).toContainText(`En lecture : ${secondTitle}`);
  await expect
    .poll(() =>
      page.locator(".audio-player audio").evaluate((audio) => audio.currentTime),
    )
    .toBeLessThan(3);
});

test("lit une piste et affiche le mini-lecteur persistant", async ({ page }) => {
  await page.goto("/songs/album/seraphin");
  await page.getByRole("button", { name: "Lire SERAPHIN" }).click();

  const player = page.getByRole("region", { name: "Lecteur audio" });
  await expect(player).toBeVisible();
  await expect(player).toContainText("En lecture : SERAPHIN");
  await expect(player.locator("audio")).toHaveJSProperty("paused", false);

  await page.getByRole("link", { name: "SERAPHIN", exact: true }).click();
  await expect(page).toHaveURL(/\/songs\/album\/seraphin\/single\/seraphin$/);
  await expect(page.locator(".cover-image")).toBeVisible();
  await expect(page.locator("h1.song-title")).toHaveText("SERAPHIN");
  await expect(page.locator(".platforms")).toBeVisible();
  await expect(page.locator(".single-track-section .track-card")).toHaveCount(1);
  await expect(page.locator(".single-lyrics-card")).toBeVisible();
  const cardPositions = await page.evaluate(() => {
    const songCard = document.querySelector(".single-track-section");
    const lyricsCard = document.querySelector(".single-lyrics-card");
    if (!songCard || !lyricsCard) {
      throw new Error("The single page cards are missing");
    }

    return {
      song: songCard.getBoundingClientRect().top,
      lyrics: lyricsCard.getBoundingClientRect().top,
    };
  });
  expect(cardPositions.song).toBeLessThan(cardPositions.lyrics);

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileCard = await page.locator(".single-track-section").evaluate((card) => ({
    overflows: card.scrollWidth > card.clientWidth,
  }));
  expect(mobileCard.overflows).toBe(false);
  await page.setViewportSize({ width: 1280, height: 720 });

  await expect(player).toBeVisible();
  await page.getByRole("button", { name: "Mettre en pause SERAPHIN" }).click();
  await expect(player.locator("audio")).toHaveJSProperty("paused", true);

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect
    .poll(() =>
      page.evaluate(() => {
        const footer = document.querySelector("footer")?.getBoundingClientRect();
        const player = document.querySelector(".audio-player")?.getBoundingClientRect();
        return Boolean(
          footer &&
            player &&
            footer.bottom <= window.innerHeight + 1 &&
            player.top >= footer.bottom - 1 &&
            player.top - footer.bottom <= 1,
        );
      }),
    )
    .toBe(true);

  await page.locator(".menu-toggle").click();
  await expect(page.locator(".side-menu")).toHaveClass(/open/);
  await expect(page.locator(".side-menu")).toHaveCSS("left", "0px");
  const menuIsAbovePlayer = await page.evaluate(() => {
    const player = document.querySelector(".audio-player");
    if (!player) {
      throw new Error("The audio player is missing");
    }

    const bounds = player.getBoundingClientRect();
    const topElement = document.elementFromPoint(
      bounds.left + 8,
      bounds.top + bounds.height / 2,
    );
    return Boolean(topElement?.closest(".side-menu"));
  });
  expect(menuIsAbovePlayer).toBe(true);
  await page.locator(".close-btn").click();

  await page.getByRole("button", { name: "Fermer le lecteur" }).click();
  await expect(player).toBeHidden();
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
