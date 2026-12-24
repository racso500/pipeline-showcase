import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { questions } from "../public/configurator/options.js";

const policy = readFileSync("public/_headers", "utf8").match(/Content-Security-Policy: (.+)/)[1];
const preview = (page) => page.locator("#preview .s");
const choose = (page, id) => page.locator(`label[for="${id}"]`).click();

// The local server doesn't send the live site's security policy, so add it here.
test.beforeEach(async ({ page }) => {
  const blocked = [];
  page.on("console", (message) => message.type() === "error" && blocked.push(message.text()));
  page.on("pageerror", (error) => blocked.push(error.message));
  page.blocked = blocked;
  await page.route("**/*", async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), "content-security-policy": policy } });
  });
  await page.goto("/");
});
test.afterEach(({ page }) => expect(page.blocked).toEqual([]));

test("every option has a sample", async ({ page }) => {
  for (const [key, { options }] of Object.entries(questions)) {
    const cards = page.locator(`#${key} .card`);
    await expect(cards).toHaveCount(Object.keys(options).length);
    await expect(cards.locator(".s, .d")).toHaveCount(Object.keys(options).length);
  }
});

test("a style suggests the rest, and a choice overrules it", async ({ page }) => {
  await choose(page, "style-brutal");
  await expect(preview(page)).toHaveAttribute("data-depth", "hard");
  await expect(page.locator("#depth .badge:visible")).toHaveCount(1);

  await choose(page, "depth-outlined");
  await expect(preview(page)).toHaveAttribute("data-depth", "outlined");
  await expect(preview(page)).toHaveAttribute("data-type", "oversized");

  await page.getByRole("button", { name: "Undo choice: Shape and depth" }).click();
  await expect(preview(page)).toHaveAttribute("data-depth", "hard");
});

test("choices, tuning and the name are remembered, then cleared", async ({ page }) => {
  await choose(page, "tone-friendly");
  await choose(page, "technique-pulse");
  await choose(page, "technique-mask");
  await page.getByLabel("Corner roundness").fill("20");
  await page.getByLabel("Project name").fill("<b>Harbour</b>");
  await page.reload();

  await expect(page.locator("#tone-friendly")).toBeChecked();
  await expect(page.locator("#technique input:checked")).toHaveCount(2);
  await expect(page.getByLabel("Corner roundness")).toHaveValue("20");
  await expect(preview(page).locator("[data-name]")).toHaveText("<b>Harbour</b>");
  await expect(preview(page)).toContainText("Save my place");

  const open = page.getByRole("button", { name: "Open your design" });
  if (await open.isVisible()) await open.click();
  await page.getByRole("button", { name: "Clear everything" }).click();
  await expect(page.locator("#choices input:checked")).toHaveCount(0);
  await expect(page.getByLabel("Project name")).toHaveValue("");
});

test("damaged saved choices are ignored", async ({ page }) => {
  await page.evaluate(() => localStorage.setItem("configurator", '{"picks":{"style":"nope","mode":"dark"},"tuned":{"radius":9000},"techniques":7}'));
  await page.reload();
  await expect(page.locator("#mode-dark")).toBeChecked();
  await expect(page.locator("#style input:checked")).toHaveCount(0);
});

test("it works by keyboard", async ({ page }) => {
  await page.locator("#style-minimal").focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#style-layered")).toBeChecked();
  await page.locator("#technique-expand").focus();
  await page.keyboard.press("Space");
  await expect(page.locator("#technique-expand")).toBeChecked();
});

test("people who ask for less motion get a fade", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Play: Page transitions" }).click();
  const moved = await page.locator("#technique .d-is-page").evaluate((stage) =>
    stage.getAnimations({ subtree: true }).flatMap((a) => a.effect.getKeyframes()).some((frame) => "transform" in frame));
  expect(moved).toBe(false);
});

test("a filled-in page is still accessible and fits the screen", async ({ page }) => {
  for (const id of ["style-immersive", "motion-still", "technique-pulse", "image-none"]) await choose(page, id);
  const open = page.getByRole("button", { name: "Open your design" });
  if (await open.isVisible()) await open.click();
  await expect(page.locator("#clashes p")).toHaveCount(2);
  await page.waitForFunction(() => document.getAnimations().every((animation) => animation.playState === "finished"));
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, help, nodes }) => `${id}: ${help} ${nodes[0].html}`)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
});
