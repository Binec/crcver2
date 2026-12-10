import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
});

test("retains every original section, program, clinician, and insurer", async ({
  page,
}) => {
  await expect(page).toHaveTitle(/Create Recovery Center/);
  await expect(page.locator("main section")).toHaveCount(13);
  await expect(page.locator(".program-column")).toHaveCount(3);
  await expect(page.locator(".service-list article")).toHaveCount(6);
  await expect(page.locator(".standout-list li")).toHaveCount(8);
  await expect(page.locator(".team-member")).toHaveCount(8);
  await expect(page.locator(".admission-step")).toHaveCount(4);
  await expect(page.locator(".insurance-logos img")).toHaveCount(8);
  await expect(page.locator(".faq-item")).toHaveCount(4);
  await expect(page.locator(".review-dots button")).toHaveCount(3);
  const missingAnchors = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) =>
      links
        .map((link) => link.getAttribute("href")!)
        .filter((href) => !document.getElementById(href.slice(1))),
    );
  expect(missingAnchors).toEqual([]);
});

test("navigation opens, closes, and reaches the requested section", async ({
  page,
}) => {
  if (page.viewportSize()!.width <= 1080) {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.locator(".main-nav")).toBeVisible();
    await page
      .getByRole("button", { name: "Toggle Our Programs submenu" })
      .click();
  } else {
    await page.locator(".nav-item").filter({ hasText: "Our Programs" }).hover();
  }
  await expect(page.locator("#nav-Our-Programs")).toBeVisible();
  await page.locator('#nav-Our-Programs a[href="#php"]').click();
  await expect(page).toHaveURL(/#php$/);
  await expect(page.locator("#php")).toBeInViewport();
  if (page.viewportSize()!.width <= 1080) {
    await expect(page.locator(".main-nav")).not.toBeVisible();
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.keyboard.press("Escape");
    await expect(page.locator(".main-nav")).not.toBeVisible();
  }
  await page.locator('.footer-column a[href="#verify"]').click();
  await expect(page).toHaveURL(/#verify$/);
  await expect(page.locator("#verify")).toBeInViewport();
});

test("hero video has no play or pause button and follows the motion preference", async ({
  page,
}) => {
  const isPaused = () =>
    page
      .locator(".hero video")
      .evaluate((video) => (video as HTMLVideoElement).paused);
  await expect(page.locator(".hero button")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /video/i })).toHaveCount(0);
  await expect.poll(isPaused).toBe(true);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.reload();
  await expect.poll(isPaused).toBe(false);
});

test("photos, cards, and the form are complete rectangles with no corner folds", async ({
  page,
}) => {
  await expect(page.locator(".image-fold, .photo-fold")).toHaveCount(0);
  for (const selector of [
    ".program-image",
    ".team-photo",
    ".life-visual > img",
    ".right-visual",
    ".facility-main",
    ".insurance-card",
  ]) {
    await expect(page.locator(selector).first()).toHaveCSS("clip-path", "none");
  }
  const corners = await page.evaluate(() =>
    [".insurance-card", ".facility-main"].map(
      (selector) =>
        getComputedStyle(document.querySelector(selector)!, "::after").content,
    ),
  );
  expect(corners).toEqual(["none", "none"]);
});

test("closing banner has no paper bird and the treatment section keeps its own", async ({
  page,
}) => {
  await expect(page.locator(".closing-cta .paper-crane")).toHaveCount(0);
  await expect(page.locator(".treatment-section .paper-crane")).toHaveCount(1);
});

test("live indicator pulses with a glowing core and two staggered rings", async ({
  page,
}) => {
  const animation = await page.locator(".live-dot").evaluate((dot) => ({
    core: getComputedStyle(dot).animationName,
    firstRing: getComputedStyle(dot, "::before").animationName,
    secondRing: getComputedStyle(dot, "::after").animationName,
    stagger: getComputedStyle(dot, "::after").animationDelay,
  }));
  expect(animation).toEqual({
    core: "live-glow",
    firstRing: "live-ring",
    secondRing: "live-ring",
    stagger: "1.2s",
  });
});

test("personalized care accordion changes its answer and photograph", async ({
  page,
}) => {
  const items = page.locator(".right-item");
  await items.nth(1).getByRole("button").click();
  await expect(items.nth(1).getByRole("button")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(items.nth(0).getByRole("button")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await expect(page.locator(".right-visual img")).toHaveAttribute(
    "src",
    "/images/original-05.jpg",
  );
  await expect(items.nth(1).locator(".expanding-answer")).toHaveAttribute(
    "aria-hidden",
    "false",
  );
  await items.nth(2).getByRole("button").click();
  await expect(page.locator(".right-visual img")).toHaveAttribute(
    "src",
    "/images/original-06.jpg",
  );
});

test("reviews support next, previous, and direct selection", async ({
  page,
}) => {
  await expect(page.locator(".review-stage figcaption")).toContainText(
    "Jimmy LaFleur",
  );
  await page.getByRole("button", { name: "Next review", exact: true }).click();
  await expect(page.locator(".review-stage figcaption")).toContainText(
    "Jake Huebsch",
  );
  await page.getByRole("button", { name: "Next review", exact: true }).click();
  await expect(page.locator(".review-stage figcaption")).toContainText(
    "Mihiret",
  );
  await page.getByRole("button", { name: "Next review", exact: true }).click();
  await expect(page.locator(".review-stage figcaption")).toContainText(
    "Jimmy LaFleur",
  );
  await page
    .getByRole("button", { name: "Previous review", exact: true })
    .click();
  await expect(page.locator(".review-stage figcaption")).toContainText(
    "Mihiret",
  );
  await page
    .getByRole("button", { name: "Read review from Jake Huebsch" })
    .click();
  await expect(page.locator(".review-stage figcaption")).toContainText(
    "Jake Huebsch",
  );
});

test("facility gallery supports thumbnails, keyboard navigation, and Escape", async ({
  page,
}) => {
  await page
    .getByRole("button", { name: "Show Therapy Lounge", exact: true })
    .click();
  await expect(page.locator(".facility-caption h3")).toHaveText(
    "Therapy Lounge",
  );
  await page
    .getByRole("button", { name: "View photo: Therapy Lounge", exact: true })
    .click();
  const gallery = page.getByRole("dialog", { name: "Facility photo gallery" });
  await expect(gallery).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe("hidden");
  await page.keyboard.press("ArrowRight");
  await expect(gallery.locator("h2")).toHaveText("Mindfulness & Meditation");
  await gallery.getByRole("button", { name: "Next facility photo" }).click();
  await expect(gallery.locator("h2")).toHaveText("A calm place to reset");
  await gallery
    .getByRole("button", { name: "Previous facility photo" })
    .click();
  await expect(gallery.locator("h2")).toHaveText("Mindfulness & Meditation");
  await page.keyboard.press("Escape");
  await expect(gallery).not.toBeVisible();
  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe("");
});

test("FAQ answers expand and collapse accessibly", async ({ page }) => {
  const items = page.locator(".faq-item");
  await expect(items.nth(0).getByRole("button")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  for (let index = 1; index < 4; index++) {
    await items.nth(index).getByRole("button").click();
    await expect(items.nth(index).getByRole("button")).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await expect(items.nth(index).locator(".expanding-answer")).toHaveAttribute(
      "aria-hidden",
      "false",
    );
    await expect(items.nth(index - 1).getByRole("button")).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  }
  await items.nth(3).getByRole("button").click();
  await expect(items.nth(3).getByRole("button")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
});

test("insurance form validates and clearly prepares an unsent email request", async ({
  page,
}) => {
  const form = page.locator("#verify form");
  await form
    .getByRole("button", { name: "Prepare Verification Request" })
    .click();
  await expect(form.locator(".field-error")).toHaveCount(5);
  await expect(form.locator('input[name="firstName"]')).toBeFocused();
  await form.getByLabel("First name *", { exact: true }).fill("Test");
  await form.getByLabel("Last name *", { exact: true }).fill("Example");
  await form.getByLabel("Email *", { exact: true }).fill("invalid");
  await form.getByLabel("Phone number *", { exact: true }).fill("123");
  await form
    .getByLabel("Insurance provider *", { exact: true })
    .selectOption("Cigna");
  await form
    .getByRole("button", { name: "Prepare Verification Request" })
    .click();
  await expect(form.locator(".field-error")).toHaveCount(2);
  await form.getByLabel("Email *", { exact: true }).fill("test@example.com");
  await form
    .getByLabel("Phone number *", { exact: true })
    .fill("(202) 555-0108");
  await form.getByRole("radio", { name: "A loved one", exact: true }).check();
  await form
    .getByRole("button", { name: "Prepare Verification Request" })
    .click();
  await expect(form.locator(".field-error")).toHaveCount(0);
  await expect(form.getByRole("status")).toContainText(
    "Your request is ready.",
  );
  await expect(form.getByRole("status")).toContainText(
    "No information has been sent by this page.",
  );
  await expect(
    page.getByRole("link", { name: "Use the secure website form" }),
  ).toHaveAttribute(
    "href",
    "https://createrecoverycenter.com/accepted-insurance/",
  );
});

test("every section renders without overflow or broken images", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const section of await page.locator("main section").all()) {
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(80);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
  await expect
    .poll(() =>
      page
        .locator("img")
        .evaluateAll((images) =>
          images
            .filter((image) => !image.complete || image.naturalWidth === 0)
            .map((image) => image.src),
        ),
    )
    .toEqual([]);
  expect(errors).toEqual([]);
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(page).toHaveURL(/#top$/);
  await page.screenshot({
    path: `artifacts/verified-${testInfo.project.name}.png`,
  });
});

test("has no automated WCAG A or AA accessibility violations", async ({
  page,
}) => {
  await expect(page.locator("#hero-title")).toHaveCSS("opacity", "1");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
